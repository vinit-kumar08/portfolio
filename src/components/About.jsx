import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { site } from "../config/siteconfig";

export default function About() {
  const { about } = site;
  return (
    <section id="about" className="bg-surface py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="01 / ABOUT">Curiosity drives engineering.</SectionHeading>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xl leading-relaxed sm:text-2xl">{about.intro}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-12 border-l-4 border-orange pl-6">
              <p className="text-xs font-medium tracking-[0.2em] text-muted">ENGINEERING PHILOSOPHY</p>
              <p className="mt-3 text-lg text-charcoal/80">{about.philosophy}</p>
            </Reveal>

            <Reveal delay={0.2} className="mt-12">
              <p className="text-xs font-medium tracking-[0.2em] text-muted">CURRENTLY LEARNING</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {about.learning.map((l) => (
                  <li key={l} className="border border-dashed border-orange px-4 py-2 text-sm">{l}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="space-y-8 lg:col-span-4 lg:col-start-9">
            <Reveal>
              <img
                src={site.photo}
                alt={`${site.name}`}
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="aspect-4/5 w-full bg-[#eef2fc] object-cover"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-xs font-medium tracking-[0.2em] text-muted">ACADEMIC BACKGROUND</p>
              <dl className="mt-4 divide-y divide-charcoal/10">
                {about.academic.map((a) => (
                  <div key={a.label} className="flex justify-between gap-4 py-3 text-sm">
                    <dt className="text-muted">{a.label}</dt>
                    <dd className="text-right font-medium">{a.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}