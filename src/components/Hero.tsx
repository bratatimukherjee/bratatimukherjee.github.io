import { motion } from "framer-motion";
import { ArrowDown, Download, Linkedin } from "lucide-react";
import { heroStats, identity } from "../data/content";

// Interconnected workflow network — nodes pulse, edges draw themselves.
function Network() {
  const nodes = [
    { x: 60, y: 70, r: 5, c: "#cdeb63" },
    { x: 180, y: 30, r: 4, c: "#9db49a" },
    { x: 300, y: 90, r: 6, c: "#7e93b8" },
    { x: 420, y: 40, r: 4, c: "#b3a3d6" },
    { x: 520, y: 110, r: 5, c: "#cdeb63" },
    { x: 140, y: 170, r: 4, c: "#7e93b8" },
    { x: 280, y: 210, r: 5, c: "#9db49a" },
    { x: 430, y: 180, r: 4, c: "#cdeb63" },
    { x: 540, y: 240, r: 5, c: "#b3a3d6" },
    { x: 80, y: 260, r: 4, c: "#9db49a" },
    { x: 350, y: 300, r: 5, c: "#7e93b8" },
    { x: 200, y: 320, r: 4, c: "#cdeb63" },
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 2], [6, 7],
    [7, 4], [7, 8], [5, 9], [9, 11], [11, 10], [10, 8], [6, 10], [2, 7],
  ];
  return (
    <svg viewBox="0 0 600 360" className="h-full w-full" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="#233044"
          strokeWidth="1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 + i * 0.08, ease: "easeOut" }}
        />
      ))}
      {edges.slice(0, 8).map(([a, b], i) => (
        <circle key={`p${i}`} r="2" fill="#cdeb63" opacity="0">
          <animateMotion
            dur="2.2s"
            begin={`${1.5 + i * 0.7}s`}
            repeatCount="indefinite"
            path={`M ${nodes[a].x} ${nodes[a].y} L ${nodes[b].x} ${nodes[b].y}`}
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.15;0.85;1"
            dur="2.2s"
            begin={`${1.5 + i * 0.7}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill={n.c}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.9 }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.07, type: "spring" }}
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="dotgrid relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-32 md:px-10 md:pt-40 lg:grid-cols-[7fr_5fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] text-mist"
          >
            {identity.name} — {identity.roleLine}
          </motion.p>

          <h1 className="font-display mt-6 text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            {identity.headline.map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {i === 1 ? (
                  <>
                    Making <span className="editorial font-medium text-lime">intelligence</span> work.
                  </>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-ivory-dim md:text-lg"
          >
            {identity.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group flex items-center gap-2 bg-lime px-6 py-3 font-display text-sm font-semibold uppercase tracking-widest text-ink transition-transform hover:-translate-y-0.5"
            >
              View my work
              <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={identity.cvPath}
              download="Bratati-Mukherjee-CV.pdf"
              className="flex items-center gap-2 border border-line px-6 py-3 text-sm uppercase tracking-widest text-ivory transition-colors hover:border-lime hover:text-lime"
            >
              <Download size={15} /> Download CV
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center border border-line text-ivory transition-colors hover:border-lime hover:text-lime"
            >
              <Linkedin size={17} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <Network />
          <div className="absolute bottom-2 right-2 text-[10px] uppercase tracking-[0.25em] text-mist">
            content · process · intelligence
          </div>
        </motion.div>
      </div>

      <div className="border-y border-line bg-ink-2/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-line md:grid-cols-4">
          {heroStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
              className="px-5 py-6 md:px-8"
            >
              <div className="font-display text-3xl font-bold text-lime md:text-4xl">{s.value}</div>
              <div className="mt-1 text-xs leading-snug text-mist">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
