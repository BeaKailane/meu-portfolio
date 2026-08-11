import { ArrowUpRight } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/profile";

const statusStyle = {
  "em produção": "text-teal border-teal/40 bg-teal/10",
  "em desenvolvimento": "text-copper border-copper/40 bg-copper/10",
  concluído: "text-muted border-line bg-panel",
};

function ProjectCard({ project }) {
  const { ref, visible } = useReveal(0.1);

  return (
    <a
      ref={ref}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={`reveal group flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition hover:-translate-y-1 hover:border-copper/60 ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-copperdim/70" />
        <span className="h-2 w-2 rounded-full bg-teal/60" />
        <span className="h-2 w-2 rounded-full bg-ink/25" />
        <span
          className={`ml-auto rounded-full border px-2 py-0.5 font-mono text-[11px] ${
            statusStyle[project.status] ?? statusStyle["concluído"]
          }`}
        >
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-ink">
            {project.name}
          </h3>
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-muted transition group-hover:text-copper"
          />
        </div>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-bg px-2 py-1 font-mono text-[11px] text-ink"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <section className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="// projetos" title="O que venho construindo" id="projetos" />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
