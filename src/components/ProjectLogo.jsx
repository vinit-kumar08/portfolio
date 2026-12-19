// Each mark is drawn on a 64 x 64 grid

function EchoMark() {
  const bars = [
    { x: 20, h: 6 }, { x: 26, h: 14 }, { x: 32, h: 22, hot: true }, { x: 38, h: 12 }, { x: 44, h: 8 },
  ];
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#2457E6" />
      <path d="M16 14h32a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H30l-9 8v-8h-5a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z" fill="#fff" />
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y={28 - b.h / 2} width="3" height={b.h} rx="1.5" fill={b.hot ? "#FF7138" : "#2457E6"} />
      ))}
    </svg>
  );
}

function SehatMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#FF7138" />
      <path d="M32 51C14 39 12 25 22 20c5-2 9 0 10 4 1-4 5-6 10-4 10 5 8 19-10 31z" fill="#fff" />
      <polyline points="13,34 24,34 28,27 33,41 37,32 51,32" fill="none" stroke="#2457E6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EduMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#202124" />
      <path d="M20 33v9c0 3 5 6 12 6s12-3 12-6v-9l-12 6z" fill="#fff" fillOpacity="0.85" />
      <polygon points="32,15 55,27 32,39 9,27" fill="#fff" />
      <line x1="55" y1="27" x2="55" y2="41" stroke="#FF7138" strokeWidth="3" strokeLinecap="round" />
      <circle cx="55" cy="43" r="3" fill="#FF7138" />
    </svg>
  );
}

const logos = {
  echotext: { Mark: EchoMark, tagline: "Accessibility AI" },
  sehat: { Mark: SehatMark, tagline: "Healthcare AI" },
  eduregistry: { Mark: EduMark, tagline: "Student Portal" },
};

export default function ProjectLogo({ type, title, src }) {
  const logo = logos[type];
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-5 bg-[#eef2fc]"
      style={{
        backgroundImage: "radial-gradient(rgba(36,87,230,0.18) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="h-28 w-28 shadow-xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 sm:h-36 sm:w-36">
        {src ? (
          <img src={src} alt={`${title} logo`} className="h-full w-full object-contain" />
        ) : (
          logo?.Mark && <logo.Mark />
        )}
      </div>
      <div className="text-center">
        <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</p>
        {logo && <p className="mt-1 text-xs tracking-[0.25em] text-muted">{logo.tagline.toUpperCase()}</p>}
      </div>
    </div>
  );
}