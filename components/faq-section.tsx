import { faq } from "@/data/site-content";
import { ChevronDown } from "lucide-react";

export default function FaqSection() {
  return (
    <section id="duvidas" className="relative py-16 md:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="eyebrow">Dúvidas</p>
          <h2 id="faq-heading" className="mt-3 font-serif text-4xl leading-tight text-white sm:text-5xl">
            Perguntas <span className="accent-serif">frequentes</span>
          </h2>
        </div>
        <div className="mt-10 space-y-3">
          {faq.map((item) => (
            <details key={item.question} className="glass group rounded-2xl px-5 py-4 open:border-[#6ea2ff]/35 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-white [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#6ea2ff] transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
