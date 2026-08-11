import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/profile";

export default function Contact() {
  const { ref, visible } = useReveal(0.3);

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="// contato" title="Vamos conversar" id="contato" />

        <div
          ref={ref}
          className={`reveal rounded-2xl border border-line bg-panel p-8 md:p-12 ${
            visible ? "is-visible" : ""
          }`}
        >
          <p className="max-w-lg text-base text-muted md:text-lg">
            Aberta a oportunidades como desenvolvedora full stack. Se você tem
            uma vaga, um projeto ou só quer trocar uma ideia sobre código,
            manda mensagem.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-copper px-5 py-3 font-mono text-sm font-medium text-bg transition hover:bg-copperdim"
            >
              <Mail size={16} />
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-mono text-sm text-ink transition hover:border-teal hover:text-teal"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-mono text-sm text-ink transition hover:border-teal hover:text-teal"
            >
              <LinkedinIcon size={16} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
