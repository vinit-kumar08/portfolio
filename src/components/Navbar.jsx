import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "../config/siteconfig.js";
import ThemeToggle from "./ThemeToggle"

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ivory/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-lg font-extrabold tracking-tight">
          {site.name}<span className="text-orange">.</span>
        </a>
        <ul className="hidden gap-8 text-sm md:flex">
          {site.nav.map((n) => (
            <li key={n}>
              <a href={`#${n.toLowerCase()}`} className="text-muted transition-colors hover:text-cobalt">{n}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="flex flex-col gap-4 px-6 pb-6 md:hidden">
          {site.nav.map((n) => (
            <li key={n}><a onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`}>{n}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}