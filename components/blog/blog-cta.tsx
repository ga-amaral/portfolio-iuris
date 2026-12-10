import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site-content";
import { LightWaves } from "@/components/light-waves";
import { WhatsAppLink } from "@/components/whatsapp-link";

export function BlogCta({ showBack = false }: { showBack?: boolean }) {
  return (
    <section aria-labelledby="blog-cta" className="relative isolate overflow-x-clip py-20 md:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[380px] w-[760px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1d4ed8]/25 blur-[110px]"
        aria-hidden="true"
      />
      <LightWaves className="-z-10 top-[20%] h-[320px] opacity-50" speed="46s" idPrefix="blogcta-" />
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
        <p className="eyebrow">Vamos começar</p>
        <h2 id="blog-cta" className="mt-3 font-serif text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
          Bora trazer mais <span className="accent-serif">clientes</span>?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          Me chama no WhatsApp e me conta do seu negócio. Quem responde sou eu, o Gabriel.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <WhatsAppLink
            linkLocation="blog_cta"
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow group inline-flex h-14 items-center gap-2 rounded-xl px-8 text-base font-semibold text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6ea2ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040814]"
          >
            Falar no WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </WhatsAppLink>
          {showBack && (
            <Link
              href="/blog"
              className="inline-flex h-14 items-center rounded-xl border border-[#6ea2ff]/35 px-6 text-base font-medium text-white/85 transition-colors hover:border-[#6ea2ff]/70 hover:text-white"
            >
              Voltar ao blog
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
