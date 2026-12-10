"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { hero, metricsStrip, site } from "@/data/site-content";
import { Button } from "@/components/ui/button";
import { GabrielPhoto } from "@/components/gabriel-photo";
import { pushDataLayer } from "@/lib/analytics";

export default function Hero() {
  const highlightIndex = hero.title.indexOf(hero.highlight);
  const titleBefore = highlightIndex !== -1 ? hero.title.slice(0, highlightIndex) : hero.title;
  const titleAfter = highlightIndex !== -1 ? hero.title.slice(highlightIndex + hero.highlight.length) : "";

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-purple-300 uppercase">
              {hero.label}
            </span>

            <h1
              id="hero-title"
              className="font-[Space_Grotesk] text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.2rem] xl:text-[3.5rem] leading-[1.12]"
            >
              {titleBefore}
              <span className="text-purple-400">{hero.highlight}</span>
              {titleAfter}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg lg:text-xl">
              {hero.subtitle}
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                size="lg"
                href={hero.ctas.primary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="h-auto min-h-12 w-full py-3 text-base sm:w-auto sm:text-lg"
                rightIcon={<ArrowUpRight size={18} />}
                onClick={() => pushDataLayer({ event: "whatsapp_click", link_location: "hero" })}
              >
                {hero.ctas.primary.label}
              </Button>
              <Button size="lg" variant="outline" href={hero.ctas.secondary.href} className="h-auto min-h-12 w-full py-3 text-base sm:w-auto sm:text-lg">
                {hero.ctas.secondary.label}
              </Button>
            </div>

            <ul className="mt-2 grid w-full gap-x-6 gap-y-2.5 text-sm text-zinc-300 sm:grid-cols-2">
              {metricsStrip.map((item) => (
                <li key={item.label} className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} aria-hidden="true" className="shrink-0 text-purple-400" />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto w-full max-w-sm lg:max-w-md">
              <GabrielPhoto sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 90vw" priority />
              <figcaption className="mt-3 text-sm text-zinc-400">
                <span className="font-semibold text-white">Gabriel Amaral</span> · gestor de tráfego da {site.name}
                              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
