import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ChevronRight, Target, Wrench } from "lucide-react";
import { workflowStages } from "../data/content";
import { Reveal, SectionHeader } from "../lib";

export default function WorkflowExplorer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stage = workflowStages[activeIdx];

  return (
    <section className="border-y border-line bg-ink-2/40">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <SectionHeader
          index="04"
          kicker="Workflow explorer"
          title="Anatomy of a quality-managed workflow."
          blurb="Every process I've run — scripts, datasets, training programs — reduces to this lifecycle. Click a stage to see what it's for, how I run it, and how it fails."
        />

        {/* pipeline */}
        <Reveal>
          <div className="scroller -mx-5 overflow-x-auto px-5 pb-4 md:mx-0 md:px-0">
            <div className="flex min-w-max items-center gap-0">
              {workflowStages.map((s, i) => (
                <div key={s.id} className="flex items-center">
                  <button
                    onClick={() => setActiveIdx(i)}
                    aria-pressed={activeIdx === i}
                    className={`relative px-5 py-3.5 font-display text-sm font-semibold transition-colors ${
                      activeIdx === i
                        ? "bg-lime text-ink"
                        : "border border-line bg-ink text-mist hover:border-mist hover:text-ivory"
                    }`}
                  >
                    <span className="mr-2 text-[10px] opacity-60">{String(i + 1).padStart(2, "0")}</span>
                    {s.name}
                  </button>
                  {i < workflowStages.length - 1 && (
                    <ChevronRight size={16} className="mx-1 shrink-0 text-line" aria-hidden="true" />
                  )}
                </div>
              ))}
              {/* feedback loop arrow back */}
              <div className="ml-3 text-[10px] uppercase tracking-[0.2em] text-mist">↺ loops back to input</div>
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28 }}
            className="mt-8 grid gap-px border border-line bg-line lg:grid-cols-3"
          >
            <div className="bg-ink p-7">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-lime">
                <Target size={14} /> Purpose
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ivory-dim">{stage.purpose}</p>
            </div>
            <div className="bg-ink p-7">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-sage">
                <Wrench size={14} /> How I run it
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ivory-dim">{stage.whatIDo}</p>
            </div>
            <div className="bg-ink p-7">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-violet">
                <AlertTriangle size={14} /> How it fails
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ivory-dim">{stage.failureMode}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
