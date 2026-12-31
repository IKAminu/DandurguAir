import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";

const origin = "https://dandurgu.l.cd";
const routes = [
  { path: "/", canonical: "/", indexable: true },
  { path: "/umrah/", canonical: "/umrah/", indexable: true },
  { path: "/services/", canonical: "/services/", indexable: true },
  { path: "/about/", canonical: "/about/", indexable: true },
  { path: "/news/", canonical: "/news/", indexable: true },
  { path: "/news/nanta-leadership-award/", canonical: "/news/nanta-leadership-award/", indexable: true, heading: "A Lifetime of Service Recognised" },
  { path: "/news/saudia-abuja-jeddah-kano-history/", canonical: "/news/saudia-abuja-jeddah-kano-history/", indexable: true, heading: "From Kano to Abuja" },
  { path: "/news/four-decades-aviation-dandurgu/", canonical: "/news/four-decades-aviation-dandurgu/", indexable: true, heading: "Four Decades in Aviation" },
  { path: "/faq/", canonical: "/faq/", indexable: true },
  { path: "/contact/", canonical: "/contact/", indexable: true },
  { path: "/privacy/", canonical: "/privacy/", indexable: true },
  { path: "/terms/", canonical: "/terms/", indexable: true },
  { path: "/refund-policy/", canonical: "/refund-policy/", indexable: true },
  { path: "/apply/", canonical: "/apply/", indexable: false },
  { path: "/success/", canonical: "/success/", indexable: false },
  { path: "/form/", canonical: "/apply/", indexable: false },
  { path: "/application/", canonical: "/apply/", indexable: false },
  { path: "/home/", canonical: "/", indexable: false },
];

const sitemap = await readFile("dist/sitemap.xml", "utf8");
const robots = await readFile("dist/robots.txt", "utf8");
assert.match(robots, /User-agent:\s*\*\s*Allow:\s*\//);
assert.match(robots, /Sitemap:\s*https:\/\/dandurgu\.l\.cd\/sitemap\.xml/);

for (const route of routes) {
  const file = route.path === "/" ? "dist/index.html" : path.join("dist", route.path, "index.html");
  const html = await readFile(file, "utf8");
  const canonicalMatches = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"\s*\/?\s*>/gi) ?? [];
  assert.equal(canonicalMatches.length, 1, `${route.path}: expected exactly one canonical link`);
  assert.ok(canonicalMatches[0].includes(`href="${origin}${route.canonical}"`), `${route.path}: incorrect canonical`);
  assert.match(html, /<title>[^<]+<\/title>/i, `${route.path}: missing title`);
  assert.match(html, /<meta\s+name="description"\s+content="[^"]+"/i, `${route.path}: missing description`);
  assert.match(html, /<div id="root">\s*<[^>]+/i, `${route.path}: no prerendered root content`);
  if (route.heading) assert.ok(html.includes(route.heading), `${route.path}: missing article content`);
  if (route.indexable) {
    assert.match(html, /<meta\s+name="robots"\s+content="index, follow"/i, `${route.path}: should be indexable`);
    assert.ok(sitemap.includes(`<loc>${origin}${route.path}</loc>`), `${route.path}: missing from sitemap`);
  } else {
    assert.match(html, /<meta\s+name="robots"\s+content="noindex, follow"/i, `${route.path}: should be noindex`);
  }
}

const notFound = await readFile("dist/404.html", "utf8");
assert.match(notFound, /name="robots" content="noindex, follow"/i);
assert.match(notFound, /Page not found/i);
assert.doesNotMatch(notFound, /rel="canonical"/i);
assert.equal((sitemap.match(/<loc>/g) ?? []).length, 13, "Sitemap should contain only the thirteen indexable routes");
console.log(`SEO prerender verification passed for ${routes.length} generated routes.`);
