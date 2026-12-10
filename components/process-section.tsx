import { process } from "@/data/site-content";

export default function ProcessSection() {
  return (
    <section id="como-funciona" aria-labelledby="processo-heading" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Passo a passo</p>
          <h2 id="processo-heading" className="mt-3 font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Como <span className="accent-serif">funciona</span>
          </h2>
          <p className="mt-4 text-base text-white/65 sm:text-lg">Do primeiro papo até as campanhas rodando, você acompanha tudo comigo.</p>
        </div>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* linha do tempo */}
          <span
            className="pointer-events-none absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-[#3b7bff] via-[#3b7bff]/60 to-transparent md:left-[12%] md:right-[12%] md:top-[22px] md:bottom-auto md:h-px md:w-auto md:bg-gradient-to-r md:from-[#3b7bff]/20 md:via-[#6ea2ff] md:to-[#3b7bff]/20 md:shadow-[0_0_12px_#3b7bff]"
            aria-hidden="true"
          />
          {process.map((step) => (
            <li key={step.number} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#6ea2ff]/60 bg-[#081024] font-display text-sm font-semibold text-white shadow-[0_0_24px_-2px_rgba(59,123,255,0.8)]">
                {step.number}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white md:mt-5">{step.title}</h3>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-white/60 md:mx-auto">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
