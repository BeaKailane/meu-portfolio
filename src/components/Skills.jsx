import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/profile";

export default function Skills() {
  const { ref, visible } = useReveal(0.15);

  return (
    <section className="border-b border-line bg-panel2 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="// stack" title="Ferramentas de trabalho" id="stack" />

        <div
          ref={ref}
          className={`reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${
            visible ? "is-visible" : ""
          }`}
        >
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-line bg-panel p-5 transition hover:border-copper/60"
            >
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-teal">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
