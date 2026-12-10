"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site-content";
import { pushDataLayer } from "@/lib/analytics";

/**
 * Botão flutuante do WhatsApp. Só aparece depois que o visitante passa da primeira
 * tela, para não cobrir o conteúdo do topo (principalmente no celular).
 */
export function WhatsAppButton() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => pushDataLayer({ event: "whatsapp_click", link_location: "floating" })}
      aria-label={`Abrir WhatsApp: ${site.whatsappDisplay}`}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-purple-600 text-white shadow-lg shadow-black/40 transition-all duration-200 hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
