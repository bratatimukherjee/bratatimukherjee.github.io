import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { caseStudies, type CaseStudy } from "../data/content";
import { accentBg, accentText, Reveal, SectionHeader } from "../lib";

const categories = ["All", ...Array.from(new Set(caseStudies.map((c) => c.category)))];

function CaseModal({ cs, onClose }: { cs: CaseStudy; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/85 px-4 py-10 backdrop-blur-sm md:py-16"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cs.title}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl border border-line bg-ink-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`h-1 w-full ${accentBg[cs.accent]}`} aria-hidden="true" />
        <button
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-5 border border-line p-2 text-mist transition-colors hover:border-lime hover:text-lime"
        >
          <X size={16} />
        </button>

        <div className="p-7 md:p-10">
          <div className={`text-[11px] uppercase tracking-[0.25em] ${accentText[cs.accent]}`}>{cs.category}</div>
          <h3 className="font-display mt-2 pr-10 text-3xl font-semibold text-ivory">{cs.title}</h3>
          <div className="mt-2 text-sm text-mist">
            {cs.org} · {cs.period}
          </div>

          <p className="editorial mt-6 border-l-2 border-line pl-4 text-lg text-ivory-dim">{cs.constraint}</p>

          <Block label="Context">{cs.context}</Block>
          <Block label="My role">{cs.role}</Block>

          <div className="mt-7">
            <Label>Objectives</Label>
            <ul className="mt-2 space-y-2">
              {cs.objectives.map((o) => (
                <li key={o} className="flex gap-2.5 text-sm leading-relaxed text-ivory-dim">
                  <span className={`mt-[7px] h-1 w-3 shrink-0 ${accentBg[cs.accent]}`} aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <Label>Approach</Label>
            <div className="mt-3 space-y-0">
              {cs.approach.map((a, i) => (
                <div key={a.step} className="relative flex gap-4 pb-5 pl-1">
                  {i < cs.approach.length - 1 && (
                    <span className="absolute left-[14px] top-7 h-full w-px bg-line" aria-hidden="true" />
                  )}
                  <span
                    className={`font-display z-10 flex h-7 w-7 shrink-0 items-center justify-center text-xs font-bold ${accentBg[cs.accent]} text-ink`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <div className="font-display text-sm font-semibold text-ivory">{a.step}</div>
                    <p className="mt-1 text-sm leading-relaxed text-mist">{a.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-3">
            {cs.outcomes.map((o) => (
              <div key={o.label} className="bg-ink p-5">
                <div className={`font-display text-2xl font-bold ${accentText[cs.accent]}`}>{o.value}</div>
                <div className="mt-1 text-xs leading-snug text-mist">{o.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {cs.tools.map((t) => (
              <span key={t} className="border border-line px-2.5 py-1 text-[11px] uppercase tracking-wider text-mist">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <Label>What it taught me</Label>
            <p className="editorial mt-2 text-base leading-relaxed text-ivory-dim">{cs.learnings}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] uppercase tracking-[0.25em] text-ivory">{children}</div>;
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-7">
      <Label>{label}</Label>
      <p className="mt-2 text-sm leading-relaxed text-mist">{children}</p>
    </div>
  );
}

export default function CaseStudies() {
  const [filter, setFilter] = useState("All");
  const [openCase, setOpenCase] = useState<CaseStudy | null>(null);

  const visible = filter === "All" ? caseStudies : caseStudies.filter((c) => c.category === filter);

  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeader
        index="03"
        kicker="Featured case studies"
        title="Work that changed how the work gets done."
        blurb="Not deliverables — systems. Each study follows the same honest arc: constraint, approach, measured outcome, and what it taught me."
      />

      <Reveal className="mb-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
              filter === c ? "bg-lime text-ink" : "border border-line text-mist hover:border-mist hover:text-ivory"
            }`}
          >
            {c}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((cs) => (
            <motion.button
              layout
              key={cs.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpenCase(cs)}
              className="group relative overflow-hidden border border-line bg-ink-2/50 p-7 text-left transition-colors hover:border-mist md:p-9"
            >
              <div className={`absolute left-0 top-0 h-full w-1 ${accentBg[cs.accent]} opacity-70`} aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div className={`text-[11px] uppercase tracking-[0.25em] ${accentText[cs.accent]}`}>{cs.category}</div>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-mist transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime"
                />
              </div>
              <h3 className="font-display mt-3 text-2xl font-semibold leading-snug text-ivory">{cs.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{cs.constraint}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {cs.outcomes.slice(0, 2).map((o) => (
                  <div key={o.label} className="flex items-baseline gap-2">
                    <span className={`font-display text-xl font-bold ${accentText[cs.accent]}`}>{o.value}</span>
                    <span className="text-xs text-mist">{o.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 text-[11px] uppercase tracking-[0.2em] text-ivory-dim underline decoration-line underline-offset-4 group-hover:decoration-lime">
                Open case study
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>{openCase && <CaseModal cs={openCase} onClose={() => setOpenCase(null)} />}</AnimatePresence>
    </section>
  );
}
