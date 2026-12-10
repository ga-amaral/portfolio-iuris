"use client";

import * as React from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { GabrielPhoto } from "@/components/gabriel-photo";
import { authority, testimonials } from "@/data/site-content";
import { Zap, MousePointer, FileText, Repeat, BarChart2 } from "lucide-react";

const indicatorIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Meta Ads e Google Ads": Zap,
  "Landing pages orientadas a conversão": MousePointer,
  "CRM Kanban personalizado": FileText,
  "Automações com n8n e APIs": Repeat,
  "Dashboards e leitura de dados": BarChart2,
};

export default function AuthoritySection() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section
      id="sobre"
      className="relative py-12 md:py-20 lg:py-28"
      aria-labelledby="authority-heading"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="up" className="lg:col-span-5">
            <div className="mx-auto w-full max-w-sm lg:max-w-none">
              <GabrielPhoto sizes="(min-width: 1024px) 480px, (min-width: 640px) 384px, 90vw" />
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.1} className="lg:col-span-7">
            <SectionHeading eyebrow="SOBRE" title="Por que trabalhar comigo?" />
            <RevealItem index={0} direction="up" baseDelay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-zinc-200">{authority.text}</p>
            </RevealItem>

            <RevealItem index={1} direction="up" baseDelay={0.2}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {authority.indicators.map((indicator) => {
                  const Icon = indicatorIcons[indicator] ?? Zap;
                  return (
                    <li
                      key={indicator}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#14141A] p-4"
                    >
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-purple-400" />
                      <span className="text-sm text-white">{indicator}</span>
                    </li>
                  );
                })}
              </ul>
            </RevealItem>
          </Reveal>
        </div>

        {/* Depoimentos: só aparece quando houver depoimentos reais em data/site-content.ts */}
        {hasTestimonials && (
          <div className="mt-14 lg:mt-20">
            <h3 className="mb-6 font-[Space_Grotesk] text-2xl font-bold text-white">
              O que dizem os clientes
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={`${t.name}-${t.role}`}
                  className="rounded-2xl border border-white/[0.08] bg-[#14141A] p-6"
                >
                  <blockquote className="text-sm leading-relaxed text-zinc-200">“{t.text}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold text-white">{t.name}</span>
                    <span className="text-zinc-400"> · {t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
