import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Linkedin, Menu, X } from "lucide-react";
import { identity, navLinks } from "../data/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-ink/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="font-display text-sm font-semibold tracking-widest text-ivory">
          BM<span className="text-lime">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-xs uppercase tracking-[0.18em] text-mist transition-colors hover:text-lime"
            >
              {l.label}
            </a>
          ))}
          <a
            href={identity.cvPath}
            download="Bratati-Mukherjee-CV.pdf"
            className="flex items-center gap-2 border border-line px-4 py-2 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:border-lime hover:text-lime"
          >
            <Download size={13} /> CV
          </a>
        </div>

        <button
          className="text-ivory lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-line bg-ink/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="py-2.5 text-sm uppercase tracking-[0.18em] text-ivory-dim hover:text-lime"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-3 flex gap-3">
                <a
                  href={identity.cvPath}
                  download="Bratati-Mukherjee-CV.pdf"
                  className="flex items-center gap-2 border border-line px-4 py-2 text-xs uppercase tracking-widest text-ivory"
                >
                  <Download size={13} /> Download CV
                </a>
                <a
                  href={identity.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-line px-4 py-2 text-xs uppercase tracking-widest text-ivory"
                >
                  <Linkedin size={13} /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
