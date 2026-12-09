import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { expertise } from "../data/content";
import { accentBg, accentText, SectionHeader } from "../lib";

export default function Expertise() {
  const [active, setActive] = useState(expertise[2].id); // AI ops default

  const current = expertise.find((e) => e.id === active)!;

  return (
    <section id="expertise" className="border-y border-line bg-ink-2/40">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <SectionHeader
          index="02"
          kicker="Core expertise"
          title="Four disciplines. One operating system."
          blurb="Pick a discipline — each one reinforces the others."
        />

        <div className="grid gap-10 lg:grid-cols-[4fr_8fr]">
          <div className="flex flex-col">
            {expertise.map((e) => (
              <button
                key={e.id}
                onClick={() => setActive(e.id)}
                aria-pressed={active === e.id}
                className={`group border-l-2 px-5 py-4 text-left transition-all ${
                  active === e.id
                    ? `${e.accent === "lime" ? "border-lime" : e.accent === "sage" ? "border-sage" : e.accent === "violet" ? "border-violet" : "border-slate"} bg-ink-3`
                    : "border-line hover:border-mist"
                }`}
              >
                <span
                  className={`font-display text-lg font-semibold ${
                    active === e.id ? "text-ivory" : "text-mist group-hover:text-ivory-dim"
                  }`}
                >
                  {e.title}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3 }}
              className="border border-line bg-ink p-7 md:p-10"
            >
              <p className={`editorial text-2xl leading-snug md:text-3xl ${accentText[current.accent]}`}>
                “{current.stance}”
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {current.skills.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                    className="border border-line bg-ink-2 px-3.5 py-2 text-sm text-ivory"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
              <div className="mt-8 flex items-start gap-3 border-t border-line pt-5">
                <span className={`mt-1.5 h-1.5 w-6 shrink-0 ${accentBg[current.accent]}`} aria-hidden="true" />
                <p className="text-sm leading-relaxed text-mist">
                  <span className="uppercase tracking-widest text-ivory-dim">In evidence · </span>
                  {current.proof}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
