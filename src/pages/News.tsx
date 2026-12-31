import type { Page } from "../App";

interface NewsProps {
  navigate: (page: Page) => void;
}

const stories = [
  {
    category: "Company News",
    date: "December 2026",
    title: "A Lifetime of Service Recognised: Alhaji Aliyu Aminu Dandurgu Receives NANTA Leadership Award",
    excerpt: "A recognition of loyalty, dedicated service and nine years of contribution to the leadership of Nigeria's travel trade association.",
    path: "/news/nanta-leadership-award/",
    image: "/images/news/nanta-leadership-award-aliyu-aminu-dandurgu.jpeg",
    imageAlt: "Alhaji Aliyu Aminu Dandurgu with his NANTA Leadership Award",
  },
  {
    category: "Aviation & Industry",
    date: "December 2026",
    title: "From Kano to Abuja: The History Behind Saudia's New Nigeria–Jeddah Route",
    excerpt: "The arrival of a direct Abuja service is the latest chapter in a much longer history of Nigerian air travel to Saudi Arabia.",
    path: "/news/saudia-abuja-jeddah-kano-history/",
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Commercial passenger aircraft in flight",
  },
  {
    category: "Our Story",
    date: "December 2026",
    title: "Four Decades in Aviation: The Experience and Principles Behind Dandurgu",
    excerpt: "The professional journey that began in Nigerian Airways and helped shape an independent travel company founded in Kano in 2008.",
    path: "/news/four-decades-aviation-dandurgu/",
    image: "/images/news/nanta-leadership-award-aliyu-aminu-dandurgu.jpeg",
    imageAlt: "Alhaji Aliyu Aminu Dandurgu, founder of Dandurgu Air Travel & Tours",
  },
];

export default function News({ navigate }: NewsProps) {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[var(--color-brand-blue-deeper)] text-white">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[var(--color-brand-blue)]/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60" style={{ fontFamily: "var(--font-display)" }}>THE DANDURGU JOURNAL</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>News &amp; Insights</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">Company milestones, travel guidance and perspectives from an industry shaped by experience.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-brand-blue)]" style={{ fontFamily: "var(--font-display)" }}>From Dandurgu</p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-dark)] md:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Stories, experience and perspective.</h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">Read company announcements, explore the history of travel in Nigeria and follow developments shaping the journeys our customers take.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, index) => (
            <article key={story.path} className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-white transition-shadow hover:shadow-lg">
              <a href={story.path} onClick={(event) => { event.preventDefault(); window.history.pushState({}, "", story.path); window.dispatchEvent(new PopStateEvent("popstate")); window.scrollTo(0, 0); }} className="block aspect-[16/10] overflow-hidden bg-[var(--color-off-white)]">
                <img src={story.image} alt={story.imageAlt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading={index === 0 ? "eager" : "lazy"} />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.14em]">
                  <span className="text-[var(--color-brand-orange)]">{story.category}</span>
                  <span className="text-[var(--color-muted)]">{story.date}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug text-[var(--color-dark)]" style={{ fontFamily: "var(--font-display)" }}>{story.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">{story.excerpt}</p>
                <a href={story.path} onClick={(event) => { event.preventDefault(); window.history.pushState({}, "", story.path); window.dispatchEvent(new PopStateEvent("popstate")); window.scrollTo(0, 0); }} className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--color-brand-blue)] hover:text-[var(--color-brand-orange)]">
                  READ ARTICLE <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-off-white)] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-brand-blue)]" style={{ fontFamily: "var(--font-display)" }}>Planning a journey?</p>
            <h2 className="text-2xl font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-display)" }}>Speak with the Dandurgu team.</h2>
          </div>
          <button onClick={() => navigate("contact")} className="rounded bg-[var(--color-brand-orange)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-orange-hover)]">CONTACT US</button>
        </div>
      </section>
    </div>
  );
}
