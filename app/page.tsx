import type { Metadata } from "next";
import Header from "@/components/header";
import Hero from "@/components/hero";
import ProblemSection from "@/components/problem-section";
import Services from "@/components/services";
import CaseStudies from "@/components/case-studies";
import AuthoritySection from "@/components/authority-section";
import ProcessSection from "@/components/process-section";
import FaqSection from "@/components/faq-section";
import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const metadata: Metadata = {
  title: "Iuris Mídia — Tráfego pago para negócios de serviço",
  description:
    "Anúncios no Meta e no Google para trazer contatos no WhatsApp de clínicas, escolas, estética e prestadores de serviço. Você fala direto com o Gabriel.",
  alternates: { canonical: "https://iurismidia.com.br/" },
  openGraph: {
    title: "Iuris Mídia — Tráfego pago para negócios de serviço",
    description:
      "Mais clientes pra quem vende serviço, com anúncios no Meta e no Google. Fale direto com o Gabriel no WhatsApp.",
    url: "https://iurismidia.com.br/",
    siteName: "Iuris Mídia",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og-iuris.png", width: 1200, height: 630, alt: "Iuris Mídia — tráfego pago para negócios de serviço" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Iuris Mídia — Tráfego pago para negócios de serviço",
    description: "Mais clientes pra quem vende serviço, com anúncios no Meta e no Google.",
    images: ["/og-iuris.png"],
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090C] text-white antialiased">
      <Header />
      <main id="main-content" className="pt-16">
        <Hero />
        <ProblemSection />
        <Services />
        <CaseStudies />
        <AuthoritySection />
        <ProcessSection />
        <FaqSection />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}