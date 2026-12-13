const SAMPLES = [
  {
    title: "Football stats from the match recording",
    description:
      "I explained what players can learn from a phone recording, what still needs human review, and how to join early access.",
    href: "https://www.pitchside.ai/football-stats-app",
  },
  {
    title: "A phone-first Veo alternative",
    description:
      "I showed when a phone is enough for highlights and when a coach still needs a dedicated camera for tactical review.",
    href: "https://www.pitchside.ai/best-veo-alternative-football",
  },
];

export function Writing() {
  return (
    <section id="writing" className="bg-paper px-6 py-24 text-ink md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.2em] text-flame">Selected writing</p>
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.05] tracking-tight">
          Product stories that answer the real question.
        </h2>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/65 md:text-base">
          Two bylined Pitchside pages about what phone footage can do, where its limits are, and
          what players should do next.
        </p>

        <div className="mt-14 grid gap-px bg-ink/15 md:grid-cols-2">
          {SAMPLES.map((sample) => (
            <a
              key={sample.href}
              href={sample.href}
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-72 flex-col justify-between bg-paper p-8 transition-colors hover:bg-flame focus-visible:bg-flame md:p-10"
            >
              <span className="text-xs uppercase tracking-[0.18em] text-flame transition-colors group-hover:text-ink/70 group-focus-visible:text-ink/70">
                Pitchside AI · Writing sample
              </span>
              <div>
                <h3 className="font-display text-3xl leading-tight md:text-4xl">{sample.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65 group-hover:text-ink/80 group-focus-visible:text-ink/80">
                  {sample.description}
                </p>
                <span className="mt-6 inline-block text-xs uppercase tracking-[0.18em]">
                  Read the page ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
