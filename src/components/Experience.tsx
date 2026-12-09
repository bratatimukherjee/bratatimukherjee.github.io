import { education, experience } from "../data/content";
import { Reveal, SectionHeader } from "../lib";

export default function Experience() {
  return (
    <section id="experience" className="border-y border-line bg-ink-2/40">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <SectionHeader
          index="09"
          kicker="Experience"
          title="The record, in brief."
          blurb="The case studies above tell the full stories — this is the structured version."
        />
        <div className="divide-y divide-line border-y border-line">
          {experience.map((e, i) => (
            <Reveal key={e.role + e.period} delay={i * 0.04}>
              <div className="grid gap-2 py-6 transition-colors hover:bg-ink-3/50 md:grid-cols-[2fr_2fr_5fr] md:gap-6 md:px-4">
                <div className="text-xs uppercase tracking-[0.2em] text-lime">{e.period}</div>
                <div>
                  <div className="font-display text-lg font-semibold text-ivory">{e.role}</div>
                  <div className="text-sm text-mist">{e.org}</div>
                </div>
                <p className="text-sm leading-relaxed text-ivory-dim">{e.summary}</p>
              </div>
            </Reveal>
          ))}
          <Reveal>
            <div className="grid gap-2 py-6 md:grid-cols-[2fr_2fr_5fr] md:gap-6 md:px-4">
              <div className="text-xs uppercase tracking-[0.2em] text-violet">{education.period}</div>
              <div>
                <div className="font-display text-lg font-semibold text-ivory">Education</div>
              </div>
              <p className="text-sm leading-relaxed text-ivory-dim">{education.degree}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
