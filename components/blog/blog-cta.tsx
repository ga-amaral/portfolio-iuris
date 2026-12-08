import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function BlogCta({ showBack = false }: { showBack?: boolean }) {
  return (
    <section aria-labelledby="blog-cta" className="py-12 md:py-20 lg:py-28">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 motion-reduce:!opacity-100 motion-reduce:!transform-none">
        <GlowCard variant="elevated" hover={false}>
          <div id="blog-cta">
            <SectionHeading
              eyebrow="Performance e automação"
              title="Pronto para transformar tráfego em clientes?"
              highlight="tráfego em clientes"
              textAlign="center"
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/#contato" className="motion-reduce:hover:scale-100">Quero gerar mais clientes</Button>
            {showBack && <Button href="/blog" variant="outline">Voltar ao blog</Button>}
          </div>
        </GlowCard>
      </Reveal>
    </section>
  );
}
