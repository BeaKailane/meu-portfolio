import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import { profile, specs, stats } from "../data/profile";

function ProfileCard() {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-panel2 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-copperdim" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/30" />
        <span className="ml-2 font-mono text-xs text-muted">whoami</span>
      </div>

      <div className="p-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-copper/40 bg-bg font-mono text-2xl text-copper">
            {initials}
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              {profile.name}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse2" />
              disponível para oportunidades
            </p>
          </div>
        </div>

        <dl className="space-y-3 border-t border-line pt-5">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-baseline justify-between gap-4 font-mono text-sm"
            >
              <dt className="shrink-0 uppercase tracking-[0.15em] text-muted">
                {spec.label}
              </dt>
              <dd className="text-right text-ink">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function About() {
  const { ref, visible } = useReveal(0.2);

  return (
    <section className="border-b border-line px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="// sobre" title="Sobre" id="sobre" />

        <div
          ref={ref}
          className={`reveal grid gap-10 md:grid-cols-[360px_1fr] md:items-start ${
            visible ? "is-visible" : ""
          }`}
        >
          <ProfileCard />

          <div className="flex flex-col gap-8">
            <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
              <p>
                Sou desenvolvedora full stack, com experiência prática em
                Java, Spring Boot, React e SQL construindo sistemas que
                resolvem problemas reais, do backend à interface.
              </p>
              <p>
                Meu trabalho passa por depurar integrações de pagamento,
                configurar segurança de API, estruturar contextos de estado
                no frontend e manter sistemas já em uso por pessoas reais,
                como um plugin de gestão de empréstimos que foi desenvolvido para 
                automatizar e gerenciar com mais facilidade os empréstimos de equipamentos audio visuais da empresa.
                Hoje atuo como auxiliar de TI enquanto sigo construindo e
                mantendo os meus próprios sistemas.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-line bg-panel px-4 py-5 text-center transition hover:border-copper/60"
                >
                  <p className="font-display text-3xl font-semibold text-copper md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase leading-tight tracking-[0.1em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
