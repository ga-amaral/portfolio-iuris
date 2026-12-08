import { GradientText } from "@/components/ui/gradient-text";
import { Reveal } from "@/components/ui/reveal";

export function BlogHero() {
  return (
    <section aria-labelledby="blog-title" className="relative py-12 md:py-20 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />
      <Reveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 motion-reduce:!opacity-100 motion-reduce:!transform-none">
        <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">Blog</p>
        <h1 id="blog-title" className="mt-4 max-w-4xl text-balance font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Estratégia, tracking e <GradientText>automação na prática</GradientText>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          Guias para conectar campanhas, dados e atendimento e transformar leads em clientes.
        </p>
      </Reveal>
    </section>
  );
}
