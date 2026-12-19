import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { site } from "../config/siteconfig";

const styles = {
  experienced: "bg-cobalt text-white",
  learning: "border border-dashed border-orange text-charcoal",
};

export default function Skills() {
  return (
    <section id="skills" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="02 / TECHNICAL ARSENAL">
          Tools I explore. Systems I build.
        </SectionHeading>

        {/* Legend */}
        <Reveal className="mt-8 flex gap-6 text-sm text-muted">
          <span className="flex items-center gap-2"><i className="h-3 w-3 bg-cobalt" /> Experienced</span>
          <span className="flex items-center gap-2"><i className="h-3 w-3 border border-dashed border-orange" /> Currently learning</span>
        </Reveal>

        <div className="mt-12 grid gap-px bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
          {site.skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.05} className="bg-ivory p-8">
              <p className="text-xs font-medium tracking-[0.2em] text-muted">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-xl font-bold">{group.category}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <li key={s.name} className={`px-3 py-1.5 text-sm ${styles[s.level]}`}>
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}