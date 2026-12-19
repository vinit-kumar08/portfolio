import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { site } from "../config/siteconfig";

const node = {
  done: "bg-cobalt",
  current: "bg-orange",
  upcoming: "border-2 border-dashed border-muted bg-ivory",
};
const label = { done: "Completed", current: "In progress", upcoming: "Up next" };

export default function Journey() {
  // open the first "current" stage by default
  const [open, setOpen] = useState(site.journey.findIndex((j) => j.status === "current"));

  return (
    <section id="journey" className="bg-surface py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading label="05 / MY JOURNEY">Still compiling. Always learning.</SectionHeading>

        <ol className="mt-16 border-l border-charcoal/15">
          {site.journey.map((j, i) => (
            <Reveal key={j.title} delay={i * 0.05}>
              <li className="relative pb-10 pl-10">
                <span className={`absolute -left-[9px] top-2 h-[17px] w-[17px] rounded-full ${node[j.status]}`}>
                  {j.status === "current" && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-orange opacity-50" />
                  )}
                </span>

                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-start justify-between gap-4 text-left"
                >
                  <div>
                    <p className="text-xs tracking-[0.2em] text-muted">
                      {j.period.toUpperCase()} · {label[j.status].toUpperCase()}
                    </p>
                    <h3 className="mt-1 text-xl font-bold sm:text-2xl">{j.title}</h3>
                  </div>
                  {open === i ? <Minus size={20} /> : <Plus size={20} />}
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pt-3 text-muted"
                    >
                      {j.text}
                    </motion.p>
                  )}
                </AnimatePresence>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}