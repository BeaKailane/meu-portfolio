import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import { timeline } from "../data/profile";

function TimelineItem({ item, isLast }) {
  const { ref, visible } = useReveal(0.3);

  return (
    <div ref={ref} className={`reveal relative pl-10 ${visible ? "is-visible" : ""}`}>
      {!isLast && (
        <span className="absolute left-[7px] top-4 h-full w-px bg-line" aria-hidden="true" />
      )}
      <span
        className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-copper bg-bg"
        aria-hidden="true"
      />
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">
        {item.period}
      </p>
      <h3 className="mt-1 font-display text-lg font-semibold text-ink">
        {item.title}
      </h3>
      <p className="font-mono text-sm text-copper">{item.place}</p>
      <p className="mt-2 max-w-lg text-sm text-muted">{item.description}</p>
    </div>
  );
}

export default function Timeline() {
  return (
    <section className="border-b border-line bg-panel2 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="// trajetória" title="Formação e caminho" id="trajetoria" />

        <div className="space-y-10">
          {timeline.map((item, i) => (
            <TimelineItem key={item.title} item={item} isLast={i === timeline.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
