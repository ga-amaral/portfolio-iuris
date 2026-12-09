import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Termos de Uso | Iuris Mídia",
  description: "Condições para usar o site da Iuris Mídia, incluindo conteúdo, formulário de contato e links externos.",
  alternates: { canonical: "https://iurismidia.com.br/termos" },
};

const sections: LegalSection[] = [
  {
    title: "Aceitação",
    paragraphs: [
      "Ao acessar e usar o site iurismidia.com.br, você concorda com estes termos. Se não concordar, não use o site.",
    ],
  },
  {
    title: "O que é o site",
    paragraphs: [
      "O site apresenta os serviços da Iuris Mídia (tráfego pago, páginas de captação, CRM e automação) e publica artigos no blog. Ele serve para informar e para você entrar em contato conosco.",
    ],
  },
  {
    title: "Conteúdo informativo",
    paragraphs: [
      "Os artigos e textos do site têm caráter informativo e não substituem consultoria profissional para o seu caso. Plataformas como Google, Meta e outras mudam regras e recursos com frequência, e por isso o conteúdo pode ficar desatualizado. Resultados de campanhas dependem de vários fatores e não são garantidos.",
    ],
  },
  {
    title: "Uso permitido",
    items: [
      "Usar o site apenas para fins legítimos.",
      "Informar dados verdadeiros no formulário de contato.",
      "Não tentar acessar áreas restritas, derrubar ou sobrecarregar o site, nem enviar mensagens automáticas ou spam pelo formulário.",
    ],
  },
  {
    title: "Propriedade intelectual",
    paragraphs: [
      "Textos, imagens, marca, logotipo e layout do site pertencem à Iuris Mídia ou são usados com autorização. Você pode compartilhar links dos artigos e citar trechos curtos com a indicação da fonte. Não é permitido copiar ou reproduzir o conteúdo para fins comerciais sem autorização por escrito.",
    ],
  },
  {
    title: "Contato e contratação",
    paragraphs: [
      "Enviar o formulário ou chamar no WhatsApp não gera contrato nem obriga nenhuma das partes. Os serviços são contratados em separado, com escopo, valores e prazos combinados por escrito.",
    ],
  },
  {
    title: "Links de terceiros",
    paragraphs: [
      "O site pode ter links para outros sites e para o WhatsApp. Não controlamos esses serviços e não respondemos pelo conteúdo ou pelas políticas deles.",
    ],
  },
  {
    title: "Limitação de responsabilidade",
    paragraphs: [
      "Fazemos o possível para manter o site no ar e correto, mas não garantimos que ele funcione sem interrupções ou erros. Na extensão permitida pela lei, a Iuris Mídia não responde por danos decorrentes do uso do site ou da confiança no seu conteúdo informativo.",
    ],
  },
  {
    title: "Privacidade",
    paragraphs: [
      "O tratamento de dados pessoais segue a Política de Privacidade, disponível em https://iurismidia.com.br/privacidade.",
    ],
  },
  {
    title: "Alterações",
    paragraphs: [
      "Podemos alterar estes termos a qualquer momento. A versão em vigor é a publicada nesta página, com a data da última atualização no topo.",
    ],
  },
  {
    title: "Lei aplicável e contato",
    paragraphs: [
      "Estes termos seguem as leis do Brasil. Dúvidas podem ser enviadas pelo formulário do site, pelo WhatsApp https://wa.me/5514991314552 ou pelo e-mail iurismidia@gmail.com.",
    ],
  },
];

export default function TermosPage() {
  return (
    <LegalPage
      title="Termos de"
      highlight="Uso"
      intro="Estas são as condições para usar o site da Iuris Mídia. Leia com atenção antes de navegar ou entrar em contato."
      updatedAt="08/12/2026"
      sections={sections}
    />
  );
}
