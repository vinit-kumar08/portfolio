import Reveal from "./Reveal";

export default function SectionHeading({ label, children }) {
  return (
    <Reveal>
      <p className="text-xs font-medium tracking-[0.2em] text-cobalt">{label}</p>
      <h2 className="mt-4 max-w-3xl text-4xl font-extrabold leading-none tracking-tight sm:text-6xl">
        {children}
      </h2>
    </Reveal>
  );
}