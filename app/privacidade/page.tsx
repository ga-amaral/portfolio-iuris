import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Política de Privacidade | Iuris Mídia",
  description:
    "Como a Iuris Mídia coleta, usa e protege os dados pessoais de quem visita o site e entra em contato, conforme a LGPD.",
  alternates: { canonical: "https://iurismidia.com.br/privacidade" },
};

const sections: LegalSection[] = [
  {
    title: "Quem somos",
    paragraphs: [
      "Este site é operado pela Iuris Mídia, que presta serviços de tráfego pago, páginas de captação, CRM e automação para negócios. A Iuris Mídia é a controladora dos dados pessoais tratados neste site.",
      "Para qualquer assunto sobre privacidade, fale conosco pelo formulário do site, pelo WhatsApp https://wa.me/5514991314552 ou pelo e-mail iurismidia@gmail.com.",
    ],
  },
  {
    title: "Dados que coletamos",
    items: [
      "Dados do formulário de contato: nome, WhatsApp, e-mail, faixa de faturamento e a mensagem que você escrever.",
      "Dados da página no envio do formulário: endereço da página, página de origem (referrer) e parâmetros de campanha (UTM), como origem, mídia e campanha do anúncio em que você clicou.",
      "Dados do WhatsApp: ao clicar para conversar, o contato acontece no aplicativo, e passamos a tratar o seu número e o conteúdo da conversa.",
      "Dados de navegação coletados por cookies e tecnologias semelhantes: páginas visitadas, tipo de dispositivo e navegador, endereço IP aproximado e interações como cliques em links.",
    ],
  },
  {
    title: "Para que usamos os dados",
    items: [
      "Responder o seu contato e enviar a proposta ou as informações que você pediu.",
      "Dar andamento a uma possível contratação dos nossos serviços.",
      "Medir o desempenho do site e das campanhas de anúncios, e entender quais campanhas geram contatos.",
      "Mostrar anúncios da Iuris Mídia para quem já visitou o site (remarketing).",
      "Cumprir obrigações legais e proteger o site contra fraudes e abusos.",
    ],
  },
  {
    title: "Bases legais",
    paragraphs: [
      "Tratamos os dados com base na LGPD (Lei nº 13.709/2018): execução de procedimentos preliminares a um contrato, a seu pedido; legítimo interesse, para medir e melhorar o site e as campanhas; consentimento, quando for necessário, como no uso de cookies de publicidade; e cumprimento de obrigação legal.",
    ],
  },
  {
    title: "Cookies, medição e anúncios",
    paragraphs: [
      "O site usa o Google Tag Manager para carregar ferramentas de medição e publicidade. Elas podem gravar cookies no seu navegador e recebem informações sobre a sua navegação, como as páginas que você viu e se enviou o formulário ou clicou no WhatsApp.",
    ],
    items: [
      "Google Analytics: estatísticas de acesso e comportamento no site.",
      "Google Ads: medição de conversões e remarketing.",
      "Meta Pixel (Facebook e Instagram): medição de conversões e remarketing.",
    ],
  },
  {
    title: "Como controlar os cookies",
    paragraphs: [
      "Você pode apagar ou bloquear cookies nas configurações do seu navegador. Também pode ajustar suas preferências de anúncios na conta do Google e nas configurações de anúncios do Facebook e do Instagram. Bloquear cookies pode afetar o funcionamento de partes do site.",
    ],
  },
  {
    title: "Com quem compartilhamos",
    paragraphs: [
      "Não vendemos dados pessoais. Compartilhamos dados apenas quando necessário para operar o serviço, com:",
    ],
    items: [
      "Google (Tag Manager, Analytics e Ads) e Meta (Pixel), para medição e publicidade, conforme a seção 5.",
      "Ferramentas de automação e atendimento que usamos para receber e organizar os contatos do formulário e do WhatsApp.",
      "Provedores de hospedagem e infraestrutura do site, como a Vercel.",
      "Autoridades, quando houver ordem legal.",
    ],
  },
  {
    title: "Transferência internacional",
    paragraphs: [
      "Alguns dos provedores acima armazenam dados em servidores fora do Brasil. Nesses casos, a transferência segue as garantias previstas na LGPD.",
    ],
  },
  {
    title: "Por quanto tempo guardamos",
    paragraphs: [
      "Guardamos os dados de contato pelo tempo necessário para atender o seu pedido e manter o relacionamento comercial, e depois pelo prazo exigido por lei ou para a defesa em eventuais disputas. Os dados de medição seguem os prazos de retenção de cada ferramenta. Quando não forem mais necessários, os dados são apagados ou anonimizados.",
    ],
  },
  {
    title: "Seus direitos",
    paragraphs: ["Pela LGPD, você pode pedir a qualquer momento:"],
    items: [
      "confirmação de que tratamos seus dados e acesso a eles;",
      "correção de dados incompletos, inexatos ou desatualizados;",
      "anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;",
      "portabilidade dos dados;",
      "informação sobre com quem compartilhamos os dados;",
      "revogação do consentimento, quando essa for a base do tratamento;",
      "oposição a um tratamento feito com base em legítimo interesse.",
    ],
  },
  {
    title: "Como exercer seus direitos",
    paragraphs: [
      "Envie o pedido pelo formulário do site, pelo WhatsApp https://wa.me/5514991314552 ou pelo e-mail iurismidia@gmail.com. Podemos pedir informações para confirmar a sua identidade. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
    ],
  },
  {
    title: "Segurança",
    paragraphs: [
      "Usamos conexão segura (HTTPS) e limitamos o acesso aos dados a quem precisa deles para atender você. Nenhum sistema é totalmente imune a falhas, e por isso você não deve enviar senhas ou dados sensíveis pelo formulário ou pelo WhatsApp.",
    ],
  },
  {
    title: "Alterações desta política",
    paragraphs: [
      "Podemos atualizar esta política para refletir mudanças no site ou na lei. A data da última atualização fica no topo desta página.",
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <LegalPage
      title="Política de"
      highlight="Privacidade"
      intro="Esta página explica quais dados pessoais a Iuris Mídia coleta no site iurismidia.com.br, para que usamos e quais são os seus direitos."
      updatedAt="08/12/2026"
      sections={sections}
    />
  );
}
