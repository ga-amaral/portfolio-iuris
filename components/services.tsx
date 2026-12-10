import { ChartColumn, PanelsTopLeft } from "lucide-react";
import { serviceTiles, servicesSection, type ServiceTile } from "@/data/site-content";
import { GoogleIcon, MetaIcon, WhatsAppIcon } from "@/components/brand-icons";
import { LightWaves } from "@/components/light-waves";

function TileIcon({ k }: { k: ServiceTile["key"] }) {
  switch (k) {
    case "meta":
      return <MetaIcon className="h-7 w-7" />;
    case "google":
      return <GoogleIcon className="h-7 w-7" />;
    case "pagina":
      return <PanelsTopLeft className="h-7 w-7 text-[#6ea2ff]" aria-hidden="true" />;
    case "whatsapp":
      return <WhatsAppIcon className="h-7 w-7" />;
    case "relatorio":
      return <ChartColumn className="h-7 w-7 text-[#6ea2ff]" aria-hidden="true" />;
  }
}

export default function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-heading" className="relative isolate overflow-hidden py-16 md:py-24">
      <LightWaves className="-z-10 top-[30%] h-[360px] opacity-40" speed="55s" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{servicesSection.eyebrow}</p>
          <h2 id="servicos-heading" className="mt-3 font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            O que eu faço pelo seu <span className="accent-serif">negócio</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">{servicesSection.subtitle}</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {serviceTiles.map((t) => (
            <li
              key={t.key}
              className="glass group relative grid grid-cols-[auto_1fr] items-start gap-x-4 rounded-2xl px-5 py-5 text-left sm:flex sm:flex-col sm:items-center sm:py-7 sm:text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#6ea2ff]/45 hover:shadow-[0_0_44px_-10px_rgba(59,123,255,0.65)] sm:last:col-span-2 lg:last:col-span-1"
            >
              <span className="row-span-2 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#0b1530] shadow-[0_0_30px_-6px_rgba(59,123,255,0.6)]">
                <TileIcon k={t.key} />
              </span>
              <h3 className="text-lg font-semibold text-white sm:mt-5">{t.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/65 sm:mt-2">{t.description}</p>
              <span className="mt-5 hidden gap-1.5 sm:flex" aria-hidden="true">
                {[0, 1, 2, 3].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 rounded-full bg-[#3b7bff] shadow-[0_0_8px_#3b7bff]" style={{ opacity: 0.4 + d * 0.2 }} />
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
