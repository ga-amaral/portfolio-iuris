import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://iurismidia.com.br"),
  title: "Iuris Mídia — Tráfego pago para negócios de serviço",
  description:
    "Anúncios no Meta e no Google para trazer contatos no WhatsApp de clínicas, escolas, estética e prestadores de serviço.",
  openGraph: {
    title: "Iuris Mídia — Tráfego pago para negócios de serviço",
    description:
      "Mais clientes pra quem vende serviço, com anúncios no Meta e no Google.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#040814",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}`}>
      <GoogleTagManager gtmId="GTM-NF2BD99J" />
      <body className="min-h-screen bg-bg text-fg antialiased">
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <div id="conteudo" className="contents">
          {children}
        </div>
      </body>
    </html>
  );
}
