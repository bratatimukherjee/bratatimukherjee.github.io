import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileText, GraduationCap, Mic2, PenLine, PlayCircle } from "lucide-react";
import { creativeWriting, scripts, trainingPrograms, videos, workshops } from "../data/content";
import { SectionHeader } from "../lib";

const tabs = [
  { id: "scripts", label: "Scripts", icon: FileText },
  { id: "videos", label: "Published Videos", icon: PlayCircle },
  { id: "training", label: "Training Strategies", icon: GraduationCap },
  { id: "workshops", label: "Workshops", icon: Mic2 },
  { id: "creative", label: "Creative Writing", icon: PenLine },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function Archive() {
  const [tab, setTab] = useState<TabId>("scripts");

  return (
    <section id="archive" className="bg-ivory text-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <SectionHeader
          light
          index="07"
          kicker="Content portfolio"
          title="The archive: where the craft comes from."
          blurb="The operational work stands on eight years of making things — scripts, stories, published videos and the programs that taught other people to make them."
        />

        <div className="scroller -mx-5 mb-10 overflow-x-auto px-5 md:mx-0 md:px-0">
          <div className="flex min-w-max gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                aria-pressed={tab === t.id}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                  tab === t.id ? "bg-ink text-ivory" : "border border-ink/25 text-ink/70 hover:border-ink hover:text-ink"
                }`}
              >
                <t.icon size={14} /> {t.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28 }}
          >
            {tab === "scripts" && (
              <div className="grid gap-5 md:grid-cols-3">
                {scripts.map((s) => (
                  <a
                    key={s.title}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group border border-ink/20 bg-white/60 p-7 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-[6px_6px_0_rgba(11,16,23,0.9)]"
                  >
                    <FileText size={22} className="text-ink/60" />
                    <h3 className="font-display mt-4 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.desc}</p>
                    <div className="mt-5 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ink/60 group-hover:text-ink">
                      Read the script <ExternalLink size={12} />
                    </div>
                  </a>
                ))}
              </div>
            )}

            {tab === "videos" && (
              <div className="grid gap-5 md:grid-cols-3">
                {videos.map((v) => {
                  const Card = (
                    <>
                      <div className="relative overflow-hidden">
                        <img
                          src={v.thumb}
                          alt={`Thumbnail: ${v.title}`}
                          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        {v.href && (
                          <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors group-hover:bg-ink/30">
                            <PlayCircle
                              size={44}
                              className="text-ivory opacity-0 transition-opacity group-hover:opacity-100"
                            />
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{v.note}</div>
                        <h3 className="font-display mt-1.5 text-base font-semibold leading-snug">{v.title}</h3>
                      </div>
                    </>
                  );
                  return v.href ? (
                    <a
                      key={v.title}
                      href={v.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group border border-ink/20 bg-white/60 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-[6px_6px_0_rgba(11,16,23,0.9)]"
                    >
                      {Card}
                    </a>
                  ) : (
                    <div key={v.title} className="group border border-ink/20 bg-white/60">
                      {Card}
                    </div>
                  );
                })}
              </div>
            )}

            {tab === "training" && (
              <div className="grid gap-5 md:grid-cols-3">
                {trainingPrograms.map((t) => (
                  <a
                    key={t.title}
                    href={t.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col border border-ink/20 bg-white/60 p-7 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-[6px_6px_0_rgba(11,16,23,0.9)]"
                  >
                    <GraduationCap size={22} className="text-ink/60" />
                    <h3 className="font-display mt-4 text-xl font-semibold">{t.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{t.desc}</p>
                    <div className="mt-5 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ink/60 group-hover:text-ink">
                      View the program <ExternalLink size={12} />
                    </div>
                  </a>
                ))}
              </div>
            )}

            {tab === "workshops" && (
              <div className="grid gap-5 md:grid-cols-3">
                {workshops.map((w) => (
                  <div key={w.title} className="flex flex-col border border-ink/20 bg-white/60 p-7">
                    <Mic2 size={22} className="text-ink/60" />
                    <h3 className="font-display mt-4 text-xl font-semibold">{w.title}</h3>
                    <ul className="mt-3 flex-1 space-y-2">
                      {w.impact.map((i) => (
                        <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink/70">
                          <span className="mt-[8px] h-1 w-3 shrink-0 bg-ink/60" aria-hidden="true" />
                          {i}
                        </li>
                      ))}
                    </ul>
                    {w.href && (
                      <a
                        href={w.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ink/60 hover:text-ink"
                      >
                        View materials <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}

            {tab === "creative" && (
              <div className="grid gap-5 md:grid-cols-3">
                {creativeWriting.map((c) => (
                  <div key={c.title} className="border border-ink/20 bg-white/60 p-7">
                    <PenLine size={22} className="text-ink/60" />
                    <h3 className="font-display mt-4 text-xl font-semibold">{c.title}</h3>
                    <p className="editorial mt-3 text-[15px] leading-relaxed text-ink/75">{c.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
