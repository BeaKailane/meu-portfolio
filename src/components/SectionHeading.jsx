import { useReveal } from "../hooks/useReveal";

// Elemento de assinatura visual: um "trilho de circuito" que se desenha
// antes de cada título de seção, remetendo a uma trilha de placa (PCB).
export default function SectionHeading({ eyebrow, title, id }) {
  const { ref, visible } = useReveal(0.4);

  return (
    <div ref={ref} id={id} className="mb-10 scroll-mt-24 md:mb-14">
      <div className="flex items-center gap-3">
        <svg
          width="56"
          height="24"
          viewBox="0 0 56 24"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <path
            d="M0 12 H18 L26 4 H56"
            stroke="#E8935B"
            strokeWidth="2"
            className={`trace-path ${visible ? "is-drawn" : ""}`}
          />
          <circle cx="26" cy="4" r="3" fill="#0B1220" stroke="#E8935B" strokeWidth="2" />
        </svg>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-copper">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
        {title}
      </h2>
    </div>
  );
}
