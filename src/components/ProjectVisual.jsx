import { Mic, Bell, Send, HeartPulse, Search } from "lucide-react";

// Shared browser-window frame
function Frame({ title, children }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#eef2fc] p-6 sm:p-10">
      <div className="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-xl ring-1 ring-charcoal/10">
        <div className="flex items-center gap-1.5 border-b border-charcoal/10 px-3 py-2">
          <i className="h-2 w-2 rounded-full bg-orange" />
          <i className="h-2 w-2 rounded-full bg-charcoal/20" />
          <i className="h-2 w-2 rounded-full bg-charcoal/20" />
          <span className="ml-3 text-[10px] tracking-wide text-muted">{title}</span>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

// 01: live captions with speaker labels and sound events
function EchoText() {
  const bars = [8, 18, 12, 26, 16, 30, 14, 22, 10, 24, 12, 18, 8, 14];
  return (
    <Frame title="echotext.ai / live">
      <div className="mb-4 flex items-end gap-1 text-cobalt" aria-hidden="true">
        <Mic size={16} className="mr-2 mb-1 text-orange" />
        {bars.map((h, i) => (
          <span key={i} className="w-1 rounded-full bg-cobalt/70" style={{ height: h }} />
        ))}
      </div>
      <div className="space-y-3 text-sm">
        <div>
          <span className="bg-cobalt px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">SPEAKER 1</span>
          <p className="mt-1">Good morning, shall we begin?</p>
        </div>
        <div className="inline-flex items-center gap-2 border border-dashed border-orange px-3 py-1 text-xs text-orange">
          <Bell size={12} /> Sound event: doorbell
        </div>
        <div>
          <span className="bg-orange px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">SPEAKER 2</span>
          <p className="mt-1">Yes, let me open the door first.</p>
        </div>
      </div>
    </Frame>
  );
}

// 02: healthcare chat assistant
function Sehat() {
  return (
    <Frame title="sehat-mitra.ai / chat">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold">
        <HeartPulse size={16} className="text-orange" /> Sehat Mitra
      </div>
      <div className="space-y-2 text-sm">
        <p className="ml-auto w-fit max-w-[80%] bg-cobalt px-3 py-2 text-white">
          I have a mild headache. What can I do?
        </p>
        <p className="w-fit max-w-[85%] bg-[#eef2fc] px-3 py-2">
          I can share general guidance on rest, hydration, and when to see a doctor.
        </p>
        <p className="w-fit text-[10px] text-muted">General information only. Not a substitute for a doctor.</p>
      </div>
      <div className="mt-4 flex items-center justify-between border border-charcoal/15 px-3 py-2 text-xs text-muted">
        Describe your symptoms…
        <Send size={14} className="text-cobalt" />
      </div>
    </Frame>
  );
}

// 03: student records table (skeleton rows, no fake data)
function EduRegistry() {
  const widths = ["w-16", "w-24", "w-20", "w-14"];
  return (
    <Frame title="eduregistry / students">
      <div className="mb-3 flex items-center gap-2 border border-charcoal/15 px-3 py-2 text-xs text-muted">
        <Search size={14} /> Search students
      </div>
      <div className="grid grid-cols-4 gap-3 border-b border-charcoal/15 pb-2 text-[10px] font-bold tracking-wider text-muted">
        <span>ID</span><span>NAME</span><span>COURSE</span><span>STATUS</span>
      </div>
      {[0, 1, 2, 3].map((r) => (
        <div key={r} className="grid grid-cols-4 items-center gap-3 border-b border-charcoal/10 py-2.5">
          {widths.map((w, c) => (
            <span
              key={c}
              className={`h-2 rounded-full ${w} ${c === 3 ? (r % 2 ? "bg-orange/60" : "bg-cobalt/60") : "bg-charcoal/15"}`}
            />
          ))}
        </div>
      ))}
    </Frame>
  );
}

const visuals = { echotext: EchoText, sehat: Sehat, eduregistry: EduRegistry };

export default function ProjectVisual({ type }) {
  const Visual = visuals[type];
  return Visual ? <Visual /> : null;
}