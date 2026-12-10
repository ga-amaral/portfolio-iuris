import Image from "next/image";
import { authority, GABRIEL_PHOTO_ALT } from "@/data/site-content";

const BAND = "#eef2f9";

/** Mancha de tinta azul atrás da foto circular (SVG estático). */
function InkSplash() {
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-[-22%] h-[144%] w-[144%]" aria-hidden="true" focusable="false">
      <defs>
        <filter id="ink-rough" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="46" />
        </filter>
        <radialGradient id="ink-fill" cx="50%" cy="50%" r="50%">
          <stop offset="0.55" stopColor="#1d4ed8" />
          <stop offset="0.85" stopColor="#3b7bff" />
          <stop offset="1" stopColor="#8db4ff" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      <g filter="url(#ink-rough)">
        <circle cx="200" cy="200" r="150" fill="url(#ink-fill)" />
        <ellipse cx="70" cy="250" rx="58" ry="26" fill="#2f6bff" opacity="0.85" transform="rotate(-25 70 250)" />
        <ellipse cx="320" cy="300" rx="50" ry="22" fill="#3b7bff" opacity="0.8" transform="rotate(30 320 300)" />
        <ellipse cx="300" cy="90" rx="40" ry="18" fill="#1d4ed8" opacity="0.8" transform="rotate(-35 300 90)" />
      </g>
      <g fill="#2f6bff">
        <circle cx="40" cy="170" r="7" opacity="0.8" />
        <circle cx="26" cy="300" r="5" opacity="0.7" />
        <circle cx="360" cy="190" r="8" opacity="0.8" />
        <circle cx="372" cy="340" r="5" opacity="0.6" />
        <circle cx="110" cy="40" r="5" opacity="0.6" />
        <circle cx="250" cy="372" r="6" opacity="0.7" />
      </g>
    </svg>
  );
}

function Wave({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block h-[60px] w-full sm:h-[90px] lg:h-[120px] ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 120 L0 70 C 260 10, 520 0, 760 40 S 1220 120, 1440 30 L1440 120 Z" fill={BAND} />
    </svg>
  );
}

export default function AuthoritySection() {
  return (
    <section id="sobre" aria-labelledby="sobre-heading" className="relative -mt-[60px] sm:-mt-[90px] lg:-mt-[120px]">
      <Wave />
      <div style={{ background: BAND }} className="text-[#0b1530]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-10 sm:px-6 md:py-14 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-3">
            <p className="eyebrow !text-[#2459f0]">Quem cuida das suas campanhas</p>
            <h2 id="sobre-heading" className="mt-3 font-serif text-5xl leading-none text-[#0b1530] sm:text-6xl">
              Sou o Gabriel
            </h2>
            <ul className="mt-5 space-y-2 text-[15px] text-[#3a4765]">
              {authority.indicators.slice(0, 3).map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f6bff]" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:col-span-4">
            <div className="relative h-56 w-56 sm:h-72 sm:w-72">
              <InkSplash />
              <div className="absolute inset-0 overflow-hidden rounded-full bg-gradient-to-b from-[#16244a] to-[#060c1d] ring-4 ring-white/70 shadow-[0_20px_50px_-15px_rgba(29,78,216,0.6)]">
                <Image
                  src="/gabriel-avatar-recorte.webp"
                  alt={GABRIEL_PHOTO_ALT}
                  fill
                  sizes="(min-width: 640px) 288px, 224px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="order-3 lg:col-span-5">
            <p className="eyebrow !text-[#2459f0]">Atendimento direto</p>
            <p className="mt-3 font-serif text-[2.1rem] leading-[1.08] text-[#0b1530] sm:text-5xl">
              Anúncio é meu ofício. Cliente no seu WhatsApp é meu{" "}
              <em className="text-[#2459f0]">objetivo.</em>
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#3a4765]">{authority.text}</p>
          </div>
        </div>
      </div>
      <Wave flip />
    </section>
  );
}
