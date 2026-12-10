import { Reveal } from "@/components/ui/reveal";

export function BlogHero() {
  return (
    <section aria-labelledby="blog-title" className="relative pt-28 pb-10 md:pt-36 md:pb-14">
      <Reveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 motion-reduce:!opacity-100 motion-reduce:!transform-none">
        <p className="eyebrow">Blog</p>
        <h1 id="blog-title" className="mt-4 max-w-4xl text-balance font-serif text-[2.6rem] leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          Estratégia, tracking e <span className="accent-serif">automação</span> na prática
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
          Guias para conectar campanhas, dados e atendimento e transformar leads em clientes.
        </p>
      </Reveal>
    </section>
  );
}
