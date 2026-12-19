import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { site } from "../config/siteconfig";

const N = 12;       // grid is 12 x 12 dots
const c = 5.5;      // center of the grid

// Each pattern returns: 0 = dim dot, 1 = blue dot, 2 = orange dot
const patterns = {
  rings: (x, y) => { const d = Math.hypot(x - c, y - c); return d < 1.5 ? 2 : d % 3.2 < 1 ? 1 : 0; },
  trend: (x, y) => (Math.abs(y - (N - 1 - x)) <= 1 ? 2 : (x * 7 + y * 13) % 9 === 0 ? 1 : 0),
  layers: (x, y) => (x % 4 === 1 ? (y % 3 === 0 ? 2 : 1) : 0),
  nested: (x, y) => { const m = Math.max(Math.abs(x - c), Math.abs(y - c)); return m < 1 ? 2 : Math.floor(m) % 2 === 0 ? 1 : 0; },
  blocks: (x, y) => (x % 4 === 0 && y % 4 === 0 ? 2 : x % 4 === 0 || y % 4 === 0 ? 1 : 0),
  path: (x, y) => ((x === 0 && y === 0) || (x === N - 1 && y === N - 1) ? 2 : y === x || y === x + 1 ? 1 : 0),
  wave: (x, y) => { const v = Math.sin(x * 0.8) + Math.cos(y * 0.8); return v > 1 ? 2 : v > 0 ? 1 : 0; },
};

const colors = ["#d5dbe8", "#2457E6", "#FF7138"];
const cells = Array.from({ length: N * N }, (_, i) => ({ x: i % N, y: Math.floor(i / N) }));

export default function Mindset() {
  const [active, setActive] = useState(0);
  const current = site.mindset[active];
  const pattern = patterns[current.pattern];

  return (
    <section id="mindset" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="04 / ENGINEERING MINDSET">More than writing code.</SectionHeading>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* Topic list */}
          <ul className="lg:col-span-6">
            {site.mindset.map((m, i) => (
              <li key={m.title}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`flex w-full items-baseline gap-4 border-b border-charcoal/10 py-4 text-left transition-colors ${
                    active === i ? "text-cobalt" : "text-charcoal/40 hover:text-charcoal"
                  }`}
                >
                  <span className="text-xs tracking-widest">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-2xl font-bold tracking-tight sm:text-4xl">{m.title}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Visual + description */}
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <div className="grid grid-cols-12 gap-2 bg-surface p-6" aria-hidden="true">
              {cells.map(({ x, y }) => {
                const v = pattern(x, y);
                return (
                  <motion.span
                    key={`${x}-${y}`}
                    className="aspect-square rounded-full"
                    animate={{ backgroundColor: colors[v], scale: v === 0 ? 0.45 : v === 1 ? 0.8 : 1 }}
                    transition={{ duration: 0.4, delay: (x + y) * 0.012 }}
                  />
                );
              })}
            </div>
            <p className="mt-6 text-lg text-charcoal/80" aria-live="polite">{current.text}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}