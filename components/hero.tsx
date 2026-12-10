"use client";

import Image from "next/image";
import { ArrowRight, ChevronLeft, Search } from "lucide-react";
import { hero, GABRIEL_PHOTO_ALT } from "@/data/site-content";
import { pushDataLayer } from "@/lib/analytics";
import { LightWaves } from "@/components/light-waves";
import { MetaIcon } from "@/components/brand-icons";

/** Conversas fictícias, só para ilustrar o mockup do celular. */
const EXAMPLE_CHATS = [
  { name: "Mariana", msg: "Oi! Vi o anúncio, queria um orçamento", time: "09:12", unread: true },
  { name: "Ricardo", msg: "Vocês têm horário essa semana?", time: "09:40", unread: true },
  { name: "Camila", msg: "Quero agendar uma avaliação", time: "10:05", unread: false },
  { name: "Paulo", msg: "Como funciona o atendimento?", time: "10:31", unread: false },
];

const BARS = [28, 36, 32, 46, 42, 55, 50, 64, 60, 74, 70, 86];

function PhoneMockup() {
  return (
    <div className="relative w-full rounded-[2rem] border border-white/15 bg-[#050b1a] p-1.5 shadow-[0_0_0_1px_rgba(59,123,255,0.25),0_0_50px_-6px_rgba(47,107,255,0.6),0_30px_60px_-20px_rgba(0,0,0,0.9)]">
      <div className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-[#0c1733] to-[#060c1d]">
        <div className="mx-auto mt-1.5 h-4 w-16 rounded-full bg-black" />
        <div className="flex items-center gap-1.5 px-3 pt-2 pb-2 text-[10px] text-white/80">
          <ChevronLeft className="h-3 w-3" aria-hidden="true" />
          <span className="font-semibold text-white">Conversas</span>
          <span className="ml-auto rounded-full border border-white/15 px-1.5 py-[1px] text-[8px] uppercase tracking-wider text-white/60">
            exemplo
          </span>
        </div>
        <div className="mx-3 mb-2 flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-2 py-1 text-[9px] text-white/40">
          <Search className="h-2.5 w-2.5" aria-hidden="true" /> Pesquisar
        </div>
        <ul className="space-y-0.5 px-1.5 pb-3">
          {EXAMPLE_CHATS.map((c) => (
            <li key={c.name} className="flex items-center gap-2 rounded-xl px-1.5 py-1.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3b7bff] to-[#1d3f9e] text-[9px] font-semibold text-white">
                {c.name[0]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between text-[9.5px] font-semibold text-white">
                  {c.name}
                  <span className="text-[8px] font-normal text-white/40">{c.time}</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="truncate text-[8.5px] text-white/55">{c.msg}</span>
                  {c.unread && <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#25d366]" />}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AdsChartCard() {
  return (
    <div className="glass glass-glow w-full rounded-2xl p-3.5">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0866ff]/20">
          <MetaIcon className="h-4 w-4" />
        </span>
        <span className="text-xs font-semibold text-white">Meta Ads</span>
        <span className="ml-auto text-[8px] uppercase tracking-wider text-white/45">ilustrativo</span>
      </div>
      <p className="mt-1 text-[9px] text-white/50">Contatos no WhatsApp</p>
      <div className="mt-2.5 flex h-16 items-end gap-[5px]" aria-hidden="true">
        {BARS.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-[3px] bg-gradient-to-t from-[#1d4ed8] to-[#6ea2ff] shadow-[0_0_10px_rgba(59,123,255,0.5)]"
            style={{ height: `${h}%`, opacity: 0.55 + i * 0.035 }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const idx = hero.title.indexOf(hero.highlight);
  const before = idx >= 0 ? hero.title.slice(0, idx) : hero.title;
  const after = idx >= 0 ? hero.title.slice(idx + hero.highlight.length) : "";
  // quebra de linha no desktop antes de "quem" (como no mockup)
  const breakAt = after.indexOf(" quem");
  const afterHead = breakAt >= 0 ? after.slice(0, breakAt) : after;
  const afterTail = breakAt >= 0 ? after.slice(breakAt + 1) : "";

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-24 pb-10 sm:pt-28 lg:pt-24 lg:pb-0"
    >
      {/* fundo: brilhos + ondas */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#1d4ed8]/25 blur-[120px]" />
        <div className="absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-[#1d4ed8]/15 blur-[120px]" />
      </div>
      <LightWaves className="-z-10 top-[38%] h-[420px] opacity-70 lg:top-[30%] lg:h-[520px]" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-6">
          {/* texto */}
          <div className="relative z-10 flex flex-col items-start gap-5 lg:col-span-6 lg:pb-28">
            <span className="eyebrow">{hero.label}</span>
            <h1
              id="hero-title"
              className="font-display text-[2.55rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[3.5rem] xl:text-[3.85rem]"
            >
              {before}
              {idx >= 0 && <span className="accent-serif text-[1.12em] leading-none">{hero.highlight}</span>}
              {afterHead}
              {afterTail && <br className="hidden lg:block" />}
              {afterTail && <span className="lg:hidden"> </span>}
              {afterTail}
            </h1>
            <p className="max-w-md text-base leading-relaxed text-white/75 sm:text-lg">{hero.subtitle}</p>
            <a
              href={hero.ctas.primary.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pushDataLayer({ event: "whatsapp_click", link_location: "hero" })}
              className="btn-glow group mt-2 inline-flex h-13 items-center gap-2 rounded-xl px-6 text-base font-semibold text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6ea2ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040814]"
            >
              {hero.ctas.primary.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          {/* visual: foto recortada + celular + card */}
          <div className="relative mx-auto h-[440px] w-full max-w-[420px] sm:h-[540px] sm:max-w-[520px] lg:col-span-6 lg:h-[640px] lg:max-w-none">
            {/* rim light atrás do Gabriel */}
            <div className="pointer-events-none absolute left-1/2 top-[12%] h-[70%] w-[70%] -translate-x-1/2 rounded-full bg-[#2f6bff]/45 blur-[70px]" aria-hidden="true" />
            <div className="pointer-events-none absolute left-1/2 top-[6%] h-[80%] w-[62%] -translate-x-1/2 rounded-[45%] border-2 border-[#5b93ff]/40 blur-[6px]" aria-hidden="true" />

            <div className="absolute bottom-0 left-[-4%] h-[96%] w-[80%] sm:left-[6%] lg:left-[0%] lg:w-[72%]">
              <Image
                src="/gabriel-recorte.webp"
                alt={GABRIEL_PHOTO_ALT}
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 520px, 80vw"
                className="object-contain object-bottom drop-shadow-[0_0_24px_rgba(59,123,255,0.55)]"
              />
            </div>

            <div className="float-slow absolute right-0 top-[3%] w-[210px] lg:right-[-1%] lg:top-[6%] lg:w-[36%] lg:max-w-[230px]">
              <div className="origin-top-right scale-[0.68] sm:scale-90 lg:scale-100">
                <PhoneMockup />
              </div>
            </div>
            <div className="float-slower absolute bottom-[6%] right-0 w-[240px] sm:bottom-[12%] lg:bottom-[22%] lg:right-[-4%] lg:w-[46%] lg:max-w-[260px]">
              <div className="origin-bottom-right scale-[0.8] sm:scale-95 lg:scale-100">
                <AdsChartCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
