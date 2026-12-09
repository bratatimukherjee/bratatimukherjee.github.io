import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { journey } from "../data/content";
import { accentBg, accentText, Reveal, SectionHeader } from "../lib";

export default function Journey() {
  const [openId, setOpenId] = useState<string | null>("07");

  return (
    <section id="journey" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeader
        index="01"
        kicker="My professional journey"
        title="Seven phases, one through-line: structure."
        blurb="From journalism to AI data operations — each phase added a layer: craft, then precision, then pedagogy, then volume, then leadership, then systems. The skills compound; none were left behind."
      />

      <div className="relative">
        {/* spine */}
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-1/2" aria-hidden="true" />

        <div className="space-y-4">
          {journey.map((p, i) => {
            const open = openId === p.n;
            const left = i % 2 === 0;
            return (
              <Reveal key={p.n} delay={0.05}>
                <div className={`relative md:flex ${left ? "md:justify-start" : "md:justify-end"}`}>
                  {/* node */}
                  <span
                    className={`absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-2 border-ink ${accentBg[p.accent]} md:left-1/2 md:-translate-x-1/2`}
                    aria-hidden="true"
                  />
                  <button
                    onClick={() => setOpenId(open ? null : p.n)}
                    aria-expanded={open}
                    className={`group ml-8 w-full border text-left transition-colors md:ml-0 md:w-[46%] ${
                      open ? "border-line bg-ink-2" : "border-transparent bg-ink-2/40 hover:bg-ink-2"
                    } px-6 py-5`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className={`text-[11px] uppercase tracking-[0.22em] ${accentText[p.accent]}`}>
                          {p.years} · {p.n}
                        </div>
                        <h3 className="font-display mt-1.5 text-xl font-semibold text-ivory">{p.title}</h3>
                        <div className="mt-0.5 text-sm text-mist">{p.org}</div>
                      </div>
                      <Plus
                        size={18}
                        className={`shrink-0 text-mist transition-transform duration-300 ${open ? "rotate-45" : "group-hover:rotate-90"}`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="editorial mt-4 text-base text-ivory-dim">“{p.theme}”</p>
                          <ul className="mt-3 space-y-2">
                            {p.points.map((pt) => (
                              <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-ivory-dim">
                                <span className={`mt-[7px] h-1 w-3 shrink-0 ${accentBg[p.accent]}`} aria-hidden="true" />
                                {pt}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {p.skills.map((s) => (
                              <span
                                key={s}
                                className="border border-line px-2.5 py-1 text-[11px] uppercase tracking-wider text-mist"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
