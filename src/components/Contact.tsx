import { Download, Linkedin, Mail, Phone } from "lucide-react";
import { identity } from "../data/content";
import { Reveal } from "../lib";

export default function Contact() {
  return (
    <section id="contact" className="dotgrid border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-sm tracking-widest text-mist">[11]</span>
            <span className="text-xs uppercase tracking-[0.25em] text-mist">Contact</span>
          </div>
          <h2 className="font-display mt-6 max-w-3xl text-4xl font-semibold leading-tight text-ivory md:text-6xl">
            Let's build something that <span className="editorial text-lime">works</span> — and keeps working.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-dim">{identity.closing}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`mailto:${identity.email}`}
              className="group flex items-center gap-4 bg-ink p-6 transition-colors hover:bg-ink-3"
            >
              <Mail size={18} className="shrink-0 text-lime" />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-[0.25em] text-mist">Email</div>
                <div className="truncate text-sm text-ivory group-hover:text-lime">{identity.email}</div>
              </div>
            </a>
            <a
              href={identity.phoneHref}
              className="group flex items-center gap-4 bg-ink p-6 transition-colors hover:bg-ink-3"
            >
              <Phone size={18} className="shrink-0 text-sage" />
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-mist">Phone</div>
                <div className="text-sm text-ivory group-hover:text-sage">{identity.phone}</div>
              </div>
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 bg-ink p-6 transition-colors hover:bg-ink-3"
            >
              <Linkedin size={18} className="shrink-0 text-slate" />
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-mist">LinkedIn</div>
                <div className="text-sm text-ivory group-hover:text-slate">bratati-mukherjee</div>
              </div>
            </a>
            <a
              href={identity.cvPath}
              download="Bratati-Mukherjee-CV.pdf"
              className="group flex items-center gap-4 bg-ink p-6 transition-colors hover:bg-ink-3"
            >
              <Download size={18} className="shrink-0 text-violet" />
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-mist">CV</div>
                <div className="text-sm text-ivory group-hover:text-violet">Download PDF</div>
              </div>
            </a>
          </div>
        </Reveal>

        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-mist md:flex-row md:items-center">
          <div>
            © {new Date().getFullYear()} {identity.name}. Built with intention — structured, reviewed, improved.
          </div>
          <div className="uppercase tracking-[0.25em]">content · process · intelligence</div>
        </footer>
      </div>
    </section>
  );
}
