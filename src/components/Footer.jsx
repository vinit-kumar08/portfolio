import { site } from "../config/siteconfig";

export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-surface py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-3xl font-extrabold tracking-tight">{site.name}<span className="text-orange">.</span></p>
          <p className="mt-2 text-sm text-muted">Designed with curiosity. Built with intelligence.</p>
        </div>
        <div className="text-sm">
          <ul className="flex gap-6">
            <li><a className="hover:text-cobalt" href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a className="hover:text-cobalt" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="hover:text-cobalt" href={`mailto:${site.email}`}>Email</a></li>
          </ul>
          <p className="mt-4 text-muted">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}