import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Expertise from "./components/Expertise";
import CaseStudies from "./components/CaseStudies";
import WorkflowExplorer from "./components/WorkflowExplorer";
import HowIThink from "./components/HowIThink";
import Dashboard from "./components/Dashboard";
import Archive from "./components/Archive";
import Tools from "./components/Tools";
import Experience from "./components/Experience";
import Recognitions from "./components/Recognitions";
import Contact from "./components/Contact";
import { identity } from "./data/content";
import { Reveal } from "./lib";

function AboutStrip() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 pt-20 md:px-10">
      <Reveal>
        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          <img
            src={identity.photo}
            alt={`Portrait of ${identity.name}`}
            className="h-28 w-28 shrink-0 rounded-full border-2 border-line object-cover md:h-32 md:w-32"
          />
          <p className="editorial max-w-3xl text-xl leading-relaxed text-ivory-dim md:text-2xl">
            I've worn a few hats — sometimes all at once. From writing true crime scripts that keep viewers hooked, to
            guiding new writers through their first cliffhanger, to quietly obsessing over trackers, timelines and
            learning systems. <span className="text-lime">Structured yet flexible, creative yet grounded.</span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <AboutStrip />
        <Journey />
        <Expertise />
        <CaseStudies />
        <WorkflowExplorer />
        <HowIThink />
        <Dashboard />
        <Archive />
        <Tools />
        <Experience />
        <Recognitions />
        <Contact />
      </main>
    </div>
  );
}
