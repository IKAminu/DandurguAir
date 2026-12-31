import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const origin = "https://dandurgu.l.cd";
const routes = [
  { path: "/", page: "home", title: "Dandurgu Air Travel & Tours | Hajj, Umrah & Travel Services", description: "Arrange Hajj, Umrah, flights and travel services in Nigeria with Dandurgu Air Travel & Tours, serving travellers since 2008." },
  { path: "/umrah/", page: "umrah", title: "Umrah Packages from Nigeria | Dandurgu Air Travel & Tours", description: "Plan your Umrah journey from Nigeria with Dandurgu. Explore flight, hotel, visa documentation and transport arrangements." },
  { path: "/services/", page: "services", title: "Travel Services in Nigeria | Hajj, Umrah & Flights | Dandurgu", description: "Explore Dandurgu travel services, including Hajj and Umrah arrangements, domestic and international flights, tours and travel support." },
  { path: "/about/", page: "about", title: "About Dandurgu Air Travel & Tours | Established 2008", description: "Learn about Dandurgu Air Travel & Tours Ltd, a Nigerian travel company arranging Hajj, Umrah, flights and travel services since 2008." },
  { path: "/news/", page: "news", title: "News & Travel Insights | Dandurgu Air Travel & Tours", description: "Read company news, travel updates and practical insights from Dandurgu Air Travel & Tours, a Nigerian travel company serving travellers since 2008." },
  { path: "/news/nanta-leadership-award/", page: "news", article: "award", title: "A Lifetime of Service Recognised: Alhaji Aliyu Aminu Dandurgu Receives NANTA Leadership Award | Dandurgu", description: "Dandurgu celebrates founder Alhaji Aliyu Aminu Dandurgu following the NANTA Leadership Award at the Northern Zones End-of-Year Dinner and Awards Night.", image: "/images/news/nanta-leadership-award-aliyu-aminu-dandurgu.jpeg" },
  { path: "/news/saudia-abuja-jeddah-kano-history/", page: "news", article: "saudia", title: "From Kano to Abuja: The History Behind Saudia's New Nigeria–Jeddah Route | Dandurgu", description: "Saudia's planned Abuja–Jeddah service is the latest chapter in Nigeria's long aviation and pilgrimage connection with Saudi Arabia.", image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1800&q=85" },
  { path: "/news/four-decades-aviation-dandurgu/", page: "news", article: "legacy", title: "Four Decades in Aviation: The Experience and Principles Behind Dandurgu | Dandurgu", description: "The professional journey of Alhaji Aliyu Aminu Dandurgu, from Nigerian Airways and Kabo Air to the founding of Dandurgu in Kano in 2008.", image: "/images/news/nanta-leadership-award-aliyu-aminu-dandurgu.jpeg" },
  { path: "/faq/", page: "faq", title: "Frequently Asked Questions | Dandurgu Air Travel & Tours", description: "Find answers about Dandurgu's Hajj, Umrah, flight booking, travel arrangements, applications and payment process." },
  { path: "/contact/", page: "contact", title: "Contact Dandurgu Air Travel & Tours | Kano, Nigeria", description: "Contact Dandurgu Air Travel & Tours in Kano, Nigeria, for Hajj, Umrah, flight bookings and travel arrangements." },
  { path: "/privacy/", page: "privacy", title: "Privacy Policy | Dandurgu Air Travel & Tours", description: "Read how Dandurgu Air Travel & Tours handles personal information submitted through its website and travel services." },
  { path: "/terms/", page: "terms", title: "Terms and Conditions | Dandurgu Air Travel & Tours", description: "Read the terms and conditions governing use of the Dandurgu Air Travel & Tours website and services." },
  { path: "/refund-policy/", page: "refund", title: "Refund, Cancellation & Amendment Policy | Dandurgu", description: "Read Dandurgu Air Travel & Tours' refund, cancellation and amendment policy for travel arrangements." },
  { path: "/apply/", page: "apply", title: "Start Your Travel Application | Dandurgu Air Travel & Tours", description: "Submit a travel enquiry to Dandurgu Air Travel & Tours." , noindex: true },
  { path: "/success/", page: "success", title: "Application Received | Dandurgu Air Travel & Tours", description: "Your Dandurgu travel application has been received.", noindex: true },
  { path: "/form/", page: "apply", title: "Start Your Travel Application | Dandurgu Air Travel & Tours", description: "Submit a travel enquiry to Dandurgu Air Travel & Tours.", noindex: true, canonicalPath: "/apply/" },
  { path: "/application/", page: "apply", title: "Start Your Travel Application | Dandurgu Air Travel & Tours", description: "Submit a travel enquiry to Dandurgu Air Travel & Tours.", noindex: true, canonicalPath: "/apply/" },
  { path: "/home/", page: "home", title: "Dandurgu Air Travel & Tours | Hajj, Umrah & Travel Services", description: "Arrange Hajj, Umrah, flights and travel services in Nigeria with Dandurgu Air Travel & Tours, serving travellers since 2008.", noindex: true, canonicalPath: "/" },
];

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function setMeta(html, attribute, key, value) {
  const escaped = escapeAttribute(value);
  const expression = new RegExp(`<meta\\s+${attribute}=["']${key}["'][^>]*>`, "i");
  const tag = `<meta ${attribute}="${key}" content="${escaped}" />`;
  return expression.test(html) ? html.replace(expression, tag) : html.replace("</head>", `  ${tag}\n</head>`);
}

function pageHtml(template, route, markup) {
  let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(route.title)}</title>`);
  const canonicalUrl = `${origin}${route.canonicalPath ?? route.path}`;
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
  html = setMeta(html, "name", "description", route.description);
  html = setMeta(html, "name", "robots", route.noindex ? "noindex, follow" : "index, follow");
  html = setMeta(html, "property", "og:title", route.title);
  html = setMeta(html, "property", "og:description", route.description);
  html = setMeta(html, "property", "og:url", canonicalUrl);
  if (route.image) html = setMeta(html, "property", "og:image", route.image.startsWith("http") ? route.image : `${origin}${route.image}`);
  html = setMeta(html, "name", "twitter:title", route.title);
  html = setMeta(html, "name", "twitter:description", route.description);

  const pageSchema = route.article ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,
    "mainEntityOfPage": { "@type": "WebPage", "@id": `${canonicalUrl}#webpage` },
    "headline": route.title,
    "description": route.description,
    "image": route.image ? (route.image.startsWith("http") ? route.image : `${origin}${route.image}`) : undefined,
    "publisher": { "@id": `${origin}/#organization` },
    "author": { "@type": "Organization", "name": "Dandurgu Air Travel & Tours Ltd" },
    "datePublished": "2026-12-31",
    "dateModified": "2026-12-31"
  } : {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    "url": canonicalUrl,
    "name": route.title,
    "description": route.description,
    "isPartOf": { "@id": `${origin}/#website` },
    "about": { "@id": `${origin}/#organization` }
  };
  html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(pageSchema).replaceAll("<", "\\u003c")}</script>\n</head>`);
  return html.replace(/<div id="root">\s*<\/div>/, `<div id="root">${markup}</div>`);
}

const vite = await createServer({
  configFile: path.resolve("vite.config.ts"),
  mode: "production",
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const template = await readFile("dist/index.html", "utf8");

  for (const route of routes) {
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        location: { pathname: route.path },
        history: { pushState() {} },
        scrollTo() {},
      },
    });

    const markup = renderToString(createElement(StrictMode, null, createElement(App)));
    const html = pageHtml(template, route, markup);
    const outputDir = route.path === "/" ? "dist" : path.join("dist", route.path);
    await mkdir(outputDir, { recursive: true });
    await writeFile(path.join(outputDir, "index.html"), html);
    console.log(`Prerendered ${route.path}`);
  }

  const notFound = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, follow" />
  <title>Page Not Found | Dandurgu Air Travel & Tours</title>
  <meta name="description" content="The page you requested could not be found." />
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;box-sizing:border-box;background:#f7f8fa;color:#172033;font-family:Inter,Arial,sans-serif}
    main{max-width:560px;text-align:center;background:#fff;padding:48px 32px;border-radius:18px;box-shadow:0 12px 48px rgba(15,23,42,.08)}
    h1{font-size:32px;margin:0 0 12px}p{color:#64748b;line-height:1.7}
    a{display:inline-block;margin-top:16px;padding:13px 22px;background:#ed7d24;color:#fff;text-decoration:none;border-radius:6px;font-weight:600}
  </style>
</head>
<body><main><h1>Page not found</h1><p>The page you're looking for may have moved or no longer exists.</p><a href="/">Return to Dandurgu</a></main></body>
</html>`;
  await writeFile("dist/404.html", notFound);

  const indexableRoutes = routes.filter((route) => !route.noindex && !route.canonicalPath);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexableRoutes.map((route) => `  <url><loc>${origin}${route.path}</loc></url>`).join("\n")}\n</urlset>\n`;
  await writeFile("dist/sitemap.xml", sitemap);
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
} finally {
  await vite.close();
  delete globalThis.window;
}
