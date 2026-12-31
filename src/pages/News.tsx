type Page = "home" | "umrah" | "services" | "about" | "faq" | "contact" | "apply" | "success" | "privacy" | "terms" | "refund" | "news";

interface NewsProps {
  navigate: (page: Page) => void;
}

const themes = [
  {
    number: "01",
    title: "Company News",
    description: "Milestones, recognitions, announcements and the people behind Dandurgu.",
  },
  {
    number: "02",
    title: "Travel Guidance",
    description: "Useful information to help travellers plan with greater clarity and confidence.",
  },
  {
    number: "03",
    title: "Industry Insights",
    description: "Developments across aviation, tourism and the wider travel industry.",
  },
];

export default function News({ navigate }: NewsProps) {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[var(--color-brand-blue-deeper)] text-white">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[var(--color-brand-blue)]/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60" style={{ fontFamily: "var(--font-display)" }}>
            THE DANDURGU JOURNAL
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
            News &amp; Insights
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Company milestones, travel guidance and perspectives from an industry shaped by experience.
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--color-border)] bg-[var(--color-off-white)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-3 md:px-8 md:py-16">
          {themes.map((theme) => (
            <article key={theme.number} className="border-l-2 border-[var(--color-brand-orange)] pl-5">
              <p className="mb-4 text-xs font-semibold tracking-widest text-[var(--color-brand-orange)]">{theme.number}</p>
              <h2 className="mb-3 text-lg font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-display)" }}>{theme.title}</h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">{theme.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-brand-blue)]" style={{ fontFamily: "var(--font-display)" }}>From Dandurgu</p>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--color-dark)] md:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Latest stories</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
            Updates and useful reading from our team. New stories will appear here as they are published.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-off-white)] px-6 py-16 text-center md:px-12">
          <div className="mx-auto mb-6 h-1 w-12 bg-[var(--color-brand-orange)]" />
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-blue)]" style={{ fontFamily: "var(--font-display)" }}>Coming soon</p>
          <h3 className="mx-auto max-w-xl text-2xl font-bold leading-snug text-[var(--color-dark)] md:text-3xl" style={{ fontFamily: "var(--font-display)" }}>
            Stories worth sharing. Insights worth keeping.
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[var(--color-muted)]">
            We are preparing our first collection of updates and articles. Please check back soon.
          </p>
        </div>
      </section>

      <section className="bg-[var(--color-off-white)] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-brand-blue)]" style={{ fontFamily: "var(--font-display)" }}>Planning a journey?</p>
            <h2 className="text-2xl font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-display)" }}>Speak with the Dandurgu team.</h2>
          </div>
          <button onClick={() => navigate("contact")} className="rounded bg-[var(--color-brand-orange)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-orange-hover)]">
            CONTACT US
          </button>
        </div>
      </section>
    </div>
  );
}
