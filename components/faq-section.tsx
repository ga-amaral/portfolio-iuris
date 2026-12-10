import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { faq } from "@/data/site-content";
import { ChevronDown } from "lucide-react";

export default function FaqSection() {
  return (
    <section
      id="duvidas"
      className="relative py-12 md:py-20 lg:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading eyebrow="DÚVIDAS" title="Perguntas frequentes" textAlign="center" />
        </Reveal>
        <Reveal direction="up" delay={0.1}>
          <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/[0.08] bg-[#14141A] md:mt-12">
            {faq.map((item) => (
              <details key={item.question} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-white [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-purple-400 transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
