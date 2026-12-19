import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import NeuralNetwork from "./NeuralNetwork";
import { site } from "../config/siteconfig.js";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
});

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-28">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-12">
        {/* Left: text */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <motion.p {...fade(0)} className="text-xs font-medium tracking-[0.2em] text-cobalt">
            COMPUTER SCIENCE ENGINEERING STUDENT / AI ENGINEER IN PROGRESS
          </motion.p>
          <motion.h1 {...fade(0.1)} className="mt-6 text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            I build <span className="text-cobalt">intelligence</span> into <span className="text-orange">ideas.</span>
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-8 max-w-xl text-lg text-muted">
            Exploring Artificial Intelligence, engineering intelligent systems, and creating
            technology that solves meaningful real-world problems.
          </motion.p>
          <motion.div {...fade(0.3)} className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 bg-cobalt px-6 py-3 text-sm font-bold tracking-wider text-white transition hover:bg-charcoal">
              EXPLORE MY WORK <ArrowUpRight size={16} />
            </a>
            <a href="#contact" className="border border-charcoal px-6 py-3 text-sm font-bold tracking-wider transition hover:bg-charcoal hover:text-ivory">
              LET'S CONNECT
            </a>
          </motion.div>
          {site.available && (
            <motion.p {...fade(0.4)} className="mt-8 flex items-center gap-2 text-sm text-muted">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange" />
              </span>
              Open to internships &amp; collaborations
            </motion.p>
          )}
        </div>

        {/* Right: 3D + photo */}
        <motion.div {...fade(0.2)} className="relative h-[420px] lg:col-span-5 lg:h-[620px]">
          <div className="absolute inset-0 bg-[#eef2fc]" />
          <div className="absolute inset-0"><NeuralNetwork /></div>
          <img
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="absolute bottom-0 right-4 h-40 w-32 object-cover shadow-xl ring-4 ring-ivory sm:h-52 sm:w-40"
          />
        </motion.div>
      </div>

      {/* Ticker */}
      <div className="mt-12 overflow-hidden border-y border-charcoal/10 py-4">
        <div className="flex w-max gap-12 text-xs font-medium tracking-[0.25em] text-muted" style={{ animation: "ticker 25s linear infinite" }}>
          {[...site.ticker, ...site.ticker, ...site.ticker, ...site.ticker].map((t, i) => (
            <span key={i}>{t.toUpperCase()} <span className="text-orange">/</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}