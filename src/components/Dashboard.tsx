import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { dashboard } from "../data/content";
import { Reveal, SectionHeader } from "../lib";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const dur = 1100;
    const t0 = performance.now();
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-lime md:text-5xl">
      {n}
      {suffix}
    </span>
  );
}

export default function Dashboard() {
  return (
    <section className="border-y border-line bg-ink-2/40">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <SectionHeader
          index="06"
          kicker="Operational intelligence"
          title="Impact, with its context attached."
          blurb="Numbers only mean something next to the system that produced them. Each metric below keeps its origin."
        />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {dashboard.map((d, i) => (
            <Reveal key={d.label} delay={i * 0.06}>
              <div className="group h-full bg-ink p-7 transition-colors hover:bg-ink-3 md:p-8">
                <Counter value={d.value} suffix={d.suffix} />
                <div className="mt-2 text-sm leading-snug text-ivory-dim">{d.label}</div>
                <div className="mt-4 text-[11px] uppercase tracking-[0.2em] text-mist">{d.context}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
