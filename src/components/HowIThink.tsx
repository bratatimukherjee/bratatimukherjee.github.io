import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { thinkSteps } from "../data/content";
import { Reveal, SectionHeader } from "../lib";

export default function HowIThink() {
  const [idx, setIdx] = useState(0);
  const step = thinkSteps[idx];

  return (
    <section id="thinking" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeader
        index="05"
        kicker="Process intelligence"
        title="How I think."
        blurb="Ambiguous brief, quality gap, workflow inconsistency, knowledge gap — the shape of the problem changes, the method doesn't. Walk through the loop. Concepts borrowed from DMAIC, root cause analysis and continuous improvement practice."
      />

      <div className="grid gap-10 lg:grid-cols-[5fr_7fr]">
        {/* step rail */}
        <Reveal>
          <ol className="relative space-y-0">
            {thinkSteps.map((s, i) => (
              <li key={s.name} className="relative">
                {i < thinkSteps.length - 1 && (
                  <span
                    className={`absolute left-[15px] top-9 h-[calc(100%-18px)] w-px ${i < idx ? "bg-lime" : "bg-line"}`}
                    aria-hidden="true"
                  />
                )}
                <button
                  onClick={() => setIdx(i)}
                  aria-pressed={idx === i}
                  className="group flex w-full items-center gap-4 py-2.5 text-left"
                >
                  <span
                    className={`font-display z-10 flex h-8 w-8 shrink-0 items-center justify-center text-xs font-bold transition-colors ${
                      i === idx
                        ? "bg-lime text-ink"
                        : i < idx
                          ? "border border-lime/60 bg-ink text-lime"
                          : "border border-line bg-ink text-mist group-hover:border-mist"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={`font-display text-lg font-semibold transition-colors ${
                      i === idx ? "text-ivory" : "text-mist group-hover:text-ivory-dim"
                    }`}
                  >
                    {s.name}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step.name}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.3 }}
            className="dotgrid flex flex-col justify-center border border-line bg-ink-2/60 p-8 md:p-12"
          >
            <div className="text-[11px] uppercase tracking-[0.3em] text-lime">
              Step {idx + 1} of {thinkSteps.length}
            </div>
            <p className="editorial mt-5 text-2xl leading-snug text-ivory md:text-3xl">{step.question}</p>
            <div className="mt-8 border-l-2 border-lime/50 pl-5">
              <div className="text-[11px] uppercase tracking-[0.25em] text-mist">In practice</div>
              <p className="mt-2 text-sm leading-relaxed text-ivory-dim md:text-base">{step.inPractice}</p>
            </div>
            <div className="mt-10 flex gap-3">
              <button
                onClick={() => setIdx((idx - 1 + thinkSteps.length) % thinkSteps.length)}
                className="border border-line px-4 py-2 text-xs uppercase tracking-widest text-mist transition-colors hover:border-lime hover:text-lime"
              >
                ← Prev
              </button>
              <button
                onClick={() => setIdx((idx + 1) % thinkSteps.length)}
                className="border border-line px-4 py-2 text-xs uppercase tracking-widest text-mist transition-colors hover:border-lime hover:text-lime"
              >
                {idx === thinkSteps.length - 1 ? "Loop again ↺" : "Next →"}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
