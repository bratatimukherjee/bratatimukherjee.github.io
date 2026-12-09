import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { recognitions } from "../data/content";
import { Reveal, SectionHeader } from "../lib";

export default function Recognitions() {
  const [zoom, setZoom] = useState<(typeof recognitions)[number] | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeader
        index="10"
        kicker="Certifications, awards & recognition"
        title="Verified on paper."
        blurb="Formal certifications and the awards that came with the work. Click any to enlarge."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recognitions.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.05}>
            <button
              onClick={() => setZoom(r)}
              className="group w-full border border-line bg-ink-2/50 p-4 text-left transition-colors hover:border-mist"
              aria-label={`Enlarge: ${r.title}`}
            >
              <div className="relative overflow-hidden bg-ink-3">
                <img
                  src={r.img}
                  alt={r.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute right-3 top-3 border border-line bg-ink/70 p-1.5 text-mist opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn size={14} />
                </div>
              </div>
              <div className="px-1 pb-1 pt-4">
                <div className="text-[10px] uppercase tracking-[0.25em] text-lime">
                  {r.type} · {r.year}
                </div>
                <h3 className="font-display mt-1.5 text-base font-semibold leading-snug text-ivory">{r.title}</h3>
                <div className="mt-1 text-xs text-mist">{r.issuer}</div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-6 backdrop-blur-sm"
            onClick={() => setZoom(null)}
            role="dialog"
            aria-modal="true"
            aria-label={zoom.title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setZoom(null)}
                aria-label="Close preview"
                className="absolute -right-3 -top-3 z-10 border border-line bg-ink p-2 text-ivory hover:text-lime"
              >
                <X size={16} />
              </button>
              <img src={zoom.img} alt={zoom.title} className="max-h-[80vh] w-auto border border-line" />
              <div className="mt-3 text-center text-sm text-ivory-dim">
                {zoom.title} — {zoom.issuer}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
