import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProjectLogo from "./ProjectLogo";
import { site } from "../config/siteconfig";
import ProjectVisual from "./ProjectVisual";

function ProjectImage({ p }) {
  return (
    <div className="aspect-16/10 w-full overflow-hidden">
      <ProjectLogo type={p.visual} title={p.title} src={p.logo} />
    </div>
  );
}

function ProjectCard({ p, flip }) {
  return (
    <Reveal className="grid items-center gap-10 lg:grid-cols-12">
      <div className={`group relative overflow-hidden bg-[#eef2fc] lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ProjectImage p={p} />
        <span className="absolute left-4 top-4 bg-charcoal px-2 py-1 text-xs font-bold tracking-widest text-white">
          {p.number}
        </span>
      </div>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="text-xs font-medium tracking-[0.2em] text-orange">PROJECT {p.number}</p>
        <h3 className="mt-3 text-4xl font-extrabold tracking-tight">{p.title}</h3>
        <p className="mt-5 text-muted">{p.description}</p>

        {p.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 text-sm">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3">
                <span className="h-px w-6 bg-cobalt" /> {h}
              </li>
            ))}
          </ul>
        )}

        {p.stack.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <li key={t} className="bg-white px-3 py-1 text-xs font-medium ring-1 ring-charcoal/10">{t}</li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 bg-charcoal px-5 py-2.5 text-xs font-bold tracking-wider text-white transition hover:bg-cobalt">
              GITHUB <ArrowUpRight size={14} />
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 border border-charcoal px-5 py-2.5 text-xs font-bold tracking-wider transition hover:bg-charcoal hover:text-ivory">
              LIVE DEMO <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="03 / SELECTED PROJECTS">From problems to possibilities.</SectionHeading>
        <div className="mt-20 space-y-28">
          {site.projects.map((p, i) => (
            <ProjectCard key={p.number} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}