import { toolGroups } from "../data/content";
import { accentText, Reveal, SectionHeader } from "../lib";

export default function Tools() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeader
        index="08"
        kicker="Tools & technologies"
        title="The toolkit, organised by what it's for."
        blurb="Tools from actual day-to-day work — grouped by professional application, not by logo wall."
      />
      <div className="grid gap-px border border-line bg-line md:grid-cols-2">
        {toolGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <div className="h-full bg-ink p-7 md:p-9">
              <h3 className={`font-display text-sm font-semibold uppercase tracking-[0.2em] ${accentText[g.accent]}`}>
                {g.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {g.tools.map((t) => (
                  <span
                    key={t}
                    className="border border-line bg-ink-2 px-3.5 py-2 text-sm text-ivory transition-colors hover:border-mist"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
