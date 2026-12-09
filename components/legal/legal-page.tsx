import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { GradientText } from "@/components/ui/gradient-text";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

type LegalPageProps = {
  title: string;
  highlight: string;
  intro: string;
  updatedAt: string;
  sections: LegalSection[];
};

export function LegalPage({ title, highlight, intro, updatedAt, sections }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-[#05050A] text-white antialiased">
      <Header />
      <main id="main-content" className="pt-16">
        <section aria-labelledby="legal-title" className="relative py-12 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Caminho da página" className="mb-8">
              <ol className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-muted">
                <li><Link href="/" className="hover:text-white">Início</Link></li>
                <li aria-current="page"><span aria-hidden="true" className="mr-3">›</span>{highlight}</li>
              </ol>
            </nav>
            <h1 id="legal-title" className="text-balance font-display text-4xl font-bold tracking-tight md:text-5xl">
              {title} <GradientText>{highlight}</GradientText>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{intro}</p>
            <p className="mt-4 text-sm text-muted">Última atualização: {updatedAt}</p>

            <div className="mt-10 space-y-10">
              {sections.map((section, i) => (
                <section key={section.title} aria-labelledby={`secao-${i + 1}`}>
                  <h2 id={`secao-${i + 1}`} className="font-display text-2xl font-bold">
                    {i + 1}. {section.title}
                  </h2>
                  {section.paragraphs?.map((p) => (
                    <p key={p} className="mt-3 leading-relaxed text-muted">{p}</p>
                  ))}
                  {section.items && (
                    <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-muted marker:text-purple-400">
                      {section.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
