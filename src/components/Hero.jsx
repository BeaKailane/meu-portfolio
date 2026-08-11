import { ArrowDown } from "lucide-react";
import { profile } from "../data/profile";
import TerminalBoot from "./TerminalBoot";

export default function Hero() {
  return (
    <section
      id="topo"
      className="grid-bg relative flex min-h-screen items-center overflow-hidden border-b border-line pt-24"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse2" />
            disponível para novas oportunidades
          </p>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] text-ink text-glow md:text-7xl">
            {profile.name.split(" ")[0]}
          </h1>
          <p className="mt-3 font-display text-2xl text-muted md:text-3xl">
            {profile.role}
          </p>

          <p className="mt-6 max-w-md text-base text-muted md:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="rounded-lg bg-copper px-6 py-3 font-mono text-sm font-medium text-bg transition hover:bg-copperdim"
            >
              Ver projetos
            </a>
            <a
              href="#contato"
              className="rounded-lg border border-line px-6 py-3 font-mono text-sm text-ink transition hover:border-teal hover:text-teal"
            >
              Falar comigo
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <TerminalBoot />
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para a seção Sobre"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-copper md:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
