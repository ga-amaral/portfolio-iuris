import { Briefcase, Building2, HeartPulse } from "lucide-react";
import { cases, type CaseStudy } from "@/data/site-content";

const numberFormat = new Intl.NumberFormat("pt-BR");

/** Funil com os números do próprio case (nenhum dado extra). */
function CaseFunnel({ steps }: { steps: NonNullable<CaseStudy["funnel"]> }) {
  const max = Math.max(...steps.map((s) => s.value));
  return (
    <ul className="mt-6 space-y-2.5" aria-label="Do contato ao contrato">
      {steps.map((step) => (
        <li key={step.label}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-white/60">{step.label}</span>
            <span className="font-semibold text-white">{numberFormat.format(step.value)}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#6ea2ff] shadow-[0_0_10px_rgba(59,123,255,0.6)]"
              style={{ width: `${Math.max(4, (step.value / max) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function splitMetric(m: string) {
  const match = m.match(/^([+]?[\d.,]+)\s*(.*)$/);
  return match ? { big: match[1], rest: match[2].replace("/mês", " por mês") } : { big: m, rest: "" };
}

const ICONS = [Building2, HeartPulse, Briefcase];

export default function CaseStudies() {
  const [law, clinic, services] = cases;
  const featured = [law, clinic].filter(Boolean);

  return (
    <section id="resultados" aria-labelledby="resultados-heading" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4 lg:pt-6">
            <p className="eyebrow">Casos reais</p>
            <h2 id="resultados-heading" className="mt-3 font-serif text-5xl leading-none text-white sm:text-6xl">
              Resultados
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-white/65">
              Números de clientes que atendi com anúncios no Meta e no Google, do primeiro contato ao contrato fechado.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {featured.map((c, i) => {
              const Icon = ICONS[i];
              const m = splitMetric(c.mainMetric);
              return (
                <article key={c.category} className="glass glass-glow relative flex flex-col rounded-3xl p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f6bff]/15 text-[#6ea2ff]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-white">{c.category}</h3>
                  </div>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                    <span className="font-display text-5xl font-bold tracking-tight text-white drop-shadow-[0_0_18px_rgba(59,123,255,0.55)]">
                      {m.big}
                    </span>
                    <span className="text-lg text-white/85">{m.rest}</span>
                  </p>
                  {c.funnel ? (
                    <CaseFunnel steps={c.funnel} />
                  ) : (
                    <ul className="mt-6 space-y-2 text-sm text-white/70">
                      {c.secondaryMetrics.map((s) => (
                        <li key={s} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#3b7bff]" aria-hidden="true" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/55">{c.solution}</p>
                </article>
              );
            })}

            {services && (
              <article className="glass relative flex flex-col gap-4 rounded-3xl p-6 sm:col-span-2 sm:flex-row sm:items-center sm:gap-8 sm:p-7">
                <div className="flex items-center gap-3 sm:w-56 sm:shrink-0">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f6bff]/15 text-[#6ea2ff]">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{services.category}</h3>
                    <p className="font-display text-2xl font-bold text-white">{services.mainMetric}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {services.secondaryMetrics.map((s) => (
                    <li key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75">
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
