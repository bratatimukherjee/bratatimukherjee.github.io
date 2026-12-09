import { motion } from "framer-motion";
import type { ReactNode } from "react";

export type Accent = "sage" | "slate" | "violet" | "lime";

export const accentText: Record<Accent, string> = {
  sage: "text-sage",
  slate: "text-slate",
  violet: "text-violet",
  lime: "text-lime",
};

export const accentBg: Record<Accent, string> = {
  sage: "bg-sage",
  slate: "bg-slate",
  violet: "bg-violet",
  lime: "bg-lime",
};

export const accentBorder: Record<Accent, string> = {
  sage: "border-sage/40",
  slate: "border-slate/40",
  violet: "border-violet/40",
  lime: "border-lime/40",
};

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  index,
  kicker,
  title,
  blurb,
  light = false,
}: {
  index: string;
  kicker: string;
  title: string;
  blurb?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-baseline gap-4">
        <span className={`font-display text-sm tracking-widest ${light ? "text-ink/50" : "text-mist"}`}>
          [{index}]
        </span>
        <span className={`text-xs uppercase tracking-[0.25em] ${light ? "text-ink/60" : "text-mist"}`}>
          {kicker}
        </span>
      </div>
      <h2
        className={`font-display mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl ${
          light ? "text-ink" : "text-ivory"
        }`}
      >
        {title}
      </h2>
      {blurb && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed ${light ? "text-ink/70" : "text-ivory-dim"}`}>
          {blurb}
        </p>
      )}
    </Reveal>
  );
}
