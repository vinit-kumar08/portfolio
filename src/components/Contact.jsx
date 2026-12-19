import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { site } from "../config/siteconfig";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
const input = "w-full border-b border-charcoal/30 bg-transparent py-3 outline-none transition focus:border-cobalt";
const empty = { name: "", email: "", message: "", website: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const send = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setForm(empty);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const links = [
    { name: "GitHub", href: site.github },
    { name: "LinkedIn", href: site.linkedin },
    { name: "Email", href: `mailto:${site.email}` },
  ];

  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="06 / CONTACT">
          Have an interesting problem? Let's build something.
        </SectionHeading>

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
              {links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} target={l.name === "Email" ? undefined : "_blank"} rel="noreferrer"
                     className="group flex items-center justify-between py-5 text-2xl font-bold transition-colors hover:text-cobalt">
                    {l.name}
                    <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={send} className="space-y-8">
              {/* Honeypot: hidden from people, bots fill it in */}
              <input
                type="text" name="website" value={form.website} onChange={update}
                tabIndex={-1} autoComplete="off" aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />
              <div>
                <label htmlFor="name" className="text-xs tracking-[0.2em] text-muted">NAME</label>
                <input id="name" name="name" required maxLength={100} value={form.name} onChange={update} className={input} />
              </div>
              <div>
                <label htmlFor="email" className="text-xs tracking-[0.2em] text-muted">YOUR EMAIL</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={update} className={input} />
              </div>
              <div>
                <label htmlFor="message" className="text-xs tracking-[0.2em] text-muted">MESSAGE</label>
                <textarea id="message" name="message" rows={4} required minLength={5} maxLength={2000}
                  value={form.message} onChange={update} className={input} />
              </div>

              <button type="submit" disabled={status === "sending"}
                className="inline-flex items-center gap-2 bg-cobalt px-6 py-3 text-sm font-bold tracking-wider text-white transition hover:bg-charcoal disabled:opacity-60">
                {status === "sending" ? "SENDING…" : "SEND MESSAGE"} <ArrowUpRight size={16} />
              </button>

              <p aria-live="polite" className="text-sm">
                {status === "success" && <span className="text-cobalt">Thanks! Your message was sent.</span>}
                {status === "error" && (
                  <span className="text-orange">
                    Something went wrong. Please try again or email me directly at {site.email}.
                  </span>
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}