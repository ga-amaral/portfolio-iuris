"use client";

import { ArrowRight } from "lucide-react";
import { site } from "@/data/site-content";
import { pushDataLayer } from "@/lib/analytics";
import { LightWaves } from "@/components/light-waves";

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-final-heading" className="relative isolate overflow-x-clip py-20 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[380px] w-[760px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1d4ed8]/25 blur-[110px]" aria-hidden="true" />
      <LightWaves className="-z-10 top-[20%] h-[320px] opacity-50" speed="46s" />
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
        <p className="eyebrow">Vamos começar</p>
        <h2 id="cta-final-heading" className="mt-3 font-serif text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
          Bora trazer mais <span className="accent-serif">clientes</span>?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          Me chama no WhatsApp e me conta do seu negócio. Quem responde sou eu, o Gabriel.
        </p>
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushDataLayer({ event: "whatsapp_click", link_location: "cta_final" })}
          className="btn-glow group mt-8 inline-flex h-14 items-center gap-2 rounded-xl px-8 text-base font-semibold text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6ea2ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040814]"
        >
          Falar no WhatsApp
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
