"use client";

import * as React from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { GlowCard } from "@/components/ui/glow-card";
import { cases, type CaseStudy } from "@/data/site-content";
import { Building2, HeartPulse, Briefcase } from "lucide-react";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Escritório de advocacia": Building2,
  "Clínica": HeartPulse,
  "Empresa de serviços": Briefcase,
};

const numberFormat = new Intl.NumberFormat("pt-BR");

/** Funil neutro: barras proporcionais aos números do próprio case, sem dados extras. */
function CaseFunnel({ steps }: { steps: NonNullable<CaseStudy["funnel"]> }) {
  const max = Math.max(...steps.map((s) => s.value));
  return (
    <div className="rounded-xl border border-white/[0.06] bg-[#101014] p-4">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
        Do contato ao contrato
      </p>
      <ul className="space-y-2.5">
        {steps.map((step) => (
          <li key={step.label}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-zinc-300">{step.label}</span>
              <span className="font-semibold text-white">{numberFormat.format(step.value)}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-purple-500/70"
                style={{ width: `${Math.max(3, (step.value / max) * 100)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section
      id="resultados"
      className="relative border-t border-white/5 bg-[#0D0D11] py-12 md:py-20 lg:py-28"
      aria-labelledby="cases-heading"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="RESULTADOS"
            title="Resultados que falam mais alto."
            textAlign="center"
          />
        </Reveal>

        <Reveal direction="up" delay={0.1}>
          <div className="mt-8 md:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {cases.map((caseStudy, i) => {
              const CategoryIcon = categoryIcons[caseStudy.category] ?? Briefcase;
              return (
                <RevealItem key={caseStudy.title} index={i} direction="up" className="h-full">
                  <GlowCard variant="default" hover={false} className="h-full">
                    <div className="flex h-full flex-col">
                      <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-purple-300">
                        <CategoryIcon className="h-3.5 w-3.5 text-purple-400" />
                        {caseStudy.category}
                      </span>
                      <h3 className="font-[Space_Grotesk] text-xl font-bold leading-snug text-white">
                        {caseStudy.title}
                      </h3>

                      <div className="mt-4 space-y-3">
                        <div>
                          <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-purple-300">
                            Desafio
                          </p>
                          <p className="text-sm leading-relaxed text-zinc-300">{caseStudy.challenge}</p>
                        </div>
                        <div>
                          <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-purple-300">
                            Solução
                          </p>
                          <p className="text-sm leading-relaxed text-zinc-300">{caseStudy.solution}</p>
                        </div>
                      </div>

                      <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#101014] p-4">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                          Métrica principal
                        </p>
                        <p className="font-[Space_Grotesk] text-2xl font-extrabold text-white">
                          {caseStudy.mainMetric}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {caseStudy.secondaryMetrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-zinc-300"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>

                      {caseStudy.funnel && (
                        <div className="mt-4">
                          <CaseFunnel steps={caseStudy.funnel} />
                        </div>
                      )}
                    </div>
                  </GlowCard>
                </RevealItem>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
