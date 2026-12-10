export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  /** Link do WhatsApp já com a mensagem pré-preenchida. */
  whatsappHref: string;
}

/** Foto do Gabriel. Para trocar, substitua o arquivo public/gabriel.jpg (ou mude este caminho). */
export const GABRIEL_PHOTO = "/gabriel.jpg";
export const GABRIEL_PHOTO_ALT = "Gabriel Amaral, gestor de tráfego da Iuris Mídia";
export const GABRIEL_PHOTO_SIZE = { width: 832, height: 1160 };

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroContent {
  label: string;
  title: string;
  highlight: string;
  subtitle: string;
  ctas: {
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
}

export interface MetricsStripItem {
  label: string;
}

export interface Problem {
  icon: string;
  title: string;
  description: string;
}

export interface SectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  category: string;
  title: string;
  challenge: string;
  solution: string;
  mainMetric: string;
  secondaryMetrics: string[];
  tags: string[];
  /** Funil opcional, só com números já exibidos no próprio case. */
  funnel?: { label: string; value: number }[];
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
}

export interface AuthorityContent {
  text: string;
  indicators: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface BillingOption {
  value: string;
  label: string;
}

export interface ContactForm {
  title: string;
  description: string;
  buttonLabel: string;
  fields: {
    name: { label: string; placeholder: string; required: boolean };
    whatsapp: { label: string; placeholder: string; required: boolean };
    email: { label: string; placeholder: string; required: boolean };
    billing: { label: string; required: boolean; options: BillingOption[] };
    message: { label: string; placeholder: string; required: boolean };
  };
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
  webhookUrl: string;
}

export interface FooterContent {
  copyright: string;
  links: { label: string; href: string }[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

const WHATSAPP_URL = "https://wa.me/5514991314552";

export const site: SiteConfig = {
  name: "Iuris Mídia",
  tagline: "Tráfego pago para negócios de serviço",
  description: "Anúncios no Meta e no Google para trazer contatos no WhatsApp de clínicas, escolas, estética e prestadores de serviço. Atendimento direto com o Gabriel.",
  email: "iurismidia@gmail.com",
  whatsappDisplay: "(14) 99131-4552",
  whatsappUrl: WHATSAPP_URL,
  whatsappHref: `${WHATSAPP_URL}?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Iuris%20M%C3%ADdia%20e%20quero%20gerar%20mais%20clientes.`,
};

export const nav: NavItem[] = [
  { label: "Serviços", href: "#servicos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#duvidas" },
];

/** Links extras que aparecem só no rodapé. */
export const footerNav: NavItem[] = [
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "#contato" },
];

export const hero: HeroContent = {
  label: "TRÁFEGO PAGO PARA NEGÓCIOS DE SERVIÇO",
  title: "Mais clientes pra quem vende serviço",
  highlight: "clientes",
  subtitle: "Anúncios no Meta e no Google que trazem contatos direto pro seu WhatsApp. Você fala direto comigo, o Gabriel.",
  ctas: {
    primary: { label: "Falar com o Gabriel no WhatsApp", href: site.whatsappHref },
    secondary: { label: "Ver resultados", href: "#resultados" },
  },
};

export const metricsStrip: MetricsStripItem[] = [
  { label: "Anúncios no Meta e no Google" },
  { label: "Contatos direto no seu WhatsApp" },
  { label: "Acompanhamento diário das campanhas" },
  { label: "Reunião semanal de resultados" },
];

export const problems: Problem[] = [
  {
    icon: "Zap",
    title: "Leads sem resposta rápida",
    description: "Leads esfriam enquanto a equipe não consegue atender no tempo ideal.",
  },
  {
    icon: "FileText",
    title: "Falta de organização comercial",
    description: "Sem CRM estruturado, o funil de vendas vira caos e oportunidades se perdem.",
  },
  {
    icon: "BarChart2",
    title: "Campanhas sem tracking confiável",
    description: "Decisões baseadas em achismo porque os dados não estão conectados.",
  },
  {
    icon: "MousePointer",
    title: "Landing pages que não convertem",
    description: "Páginas genéricas que não comunicam valor e não guiam para a ação.",
  },
  {
    icon: "Target",
    title: "Dificuldade para medir vendas",
    description: "Não saber de onde vieram os clientes impede escalar o que funciona.",
  },
  {
    icon: "MessageSquare",
    title: "Dependência de WhatsApp sem processo",
    description: "Atendimento manual, sem automação, não escala e gera gargalo.",
  },
];

export const problemSection: SectionContent = {
  eyebrow: "O PROBLEMA",
  title: "Anúncios sozinhos não resolvem seu problema de vendas.",
  subtitle:
    "O clique é apenas o começo. Sem estrutura, o investimento em tráfego vira lead perdido, atendimento lento e falta de previsibilidade.",
};

export const services: Service[] = [
  {
    icon: "Zap",
    title: "Meta Ads",
    description: "Campanhas no Facebook e Instagram com criativos testados, segmentação avançada e otimização contínua de custo por lead.",
  },
  {
    icon: "Search",
    title: "Google Ads",
    description: "Rede de Pesquisa, Display e YouTube para capturar demanda ativa e remarketing inteligente.",
  },
  {
    icon: "MousePointer",
    title: "Landing pages",
    description: "Páginas de alta conversão, copy persuasiva, design orientado a ação e testes A/B contínuos.",
  },
  {
    icon: "FileText",
    title: "CRM personalizado",
    description: "Kanban adaptado ao seu funil: etapas, automações de tarefas, distribuição de leads e visão de pipeline.",
  },
  {
    icon: "Repeat",
    title: "Automação de atendimento",
    description: "Fluxos no n8n e APIs: respostas instantâneas, qualificação, agendamento e reengajamento no WhatsApp e e-mail.",
  },
  {
    icon: "BarChart2",
    title: "Tracking e dashboards",
    description: "GA4, GTM, CAPI, UTM padronizado. Dashboards com receita, leads, CPL, reuniões, taxa de contato e ROAS.",
  },
];

export const servicesSection: SectionContent = {
  eyebrow: "SERVIÇOS",
  title: "O que eu faço pelo seu negócio",
  subtitle:
    "Anúncios que trazem contatos e a estrutura pra você atender e acompanhar cada um deles.",
};

export const cases: CaseStudy[] = [
  {
    category: "Escritório de advocacia",
    title: "Leads qualificados e CRM organizado",
    challenge: "Recebia leads desqualificados do tráfego e não tinha processo comercial estruturado.",
    solution: "Estrutura completa: Meta Ads + landing page + CRM Kanban + automação de qualificação e agendamento.",
    mainMetric: "200 contratos fechados",
    secondaryMetrics: ["1.762 leads", "1.300 leads qualificados", "924 reuniões", "Ticket médio de R$ 6 mil"],
    tags: ["Meta Ads", "CRM", "Automação", "Qualificação"],
    funnel: [
      { label: "Leads", value: 1762 },
      { label: "Qualificados", value: 1300 },
      { label: "Reuniões", value: 924 },
      { label: "Contratos fechados", value: 200 },
    ],
  },
  {
    category: "Clínica",
    title: "Captação e agendamento automatizado",
    challenge: "Dependia de indicação e WhatsApp manual; agenda ociosa e leads perdidos.",
    solution: "Google Ads + Meta Ads para captação, landing page de agendamento, CRM com etapas de funil, automação de confirmação e lembrete.",
    mainMetric: "+86 agendamentos/mês",
    secondaryMetrics: ["CPL de R$ 32,90", "Taxa de comparecimento 78%", "ROAS de 5,1x"],
    tags: ["Google Ads", "Meta Ads", "Agendamento", "Automação"],
  },
  {
    category: "Empresa de serviços",
    title: "Landing page, tráfego e automação integrados",
    challenge: "Site institucional não convertia; tráfego direcionado para página genérica.",
    solution: "Landing page de conversão + Meta Ads + Google Ads + CRM + automação de follow-up via WhatsApp e e-mail + dashboard unificado.",
    mainMetric: "2 contratos fechados",
    secondaryMetrics: ["1.457 cliques", "13.573 impressões", "CPC médio de R$ 0,47", "Custo de R$ 683,62", "Ticket médio de R$ 2 mil"],
    tags: ["Landing Page", "Meta Ads", "Google Ads", "CRM", "Automação"],
  },
];

export const authority: AuthorityContent = {
  text: "Sou o Gabriel, gestor de tráfego da Iuris Mídia. Cuido das campanhas pessoalmente, do anúncio ao contato no WhatsApp.",
  indicators: [
    "Meta Ads e Google Ads",
    "Landing pages orientadas a conversão",
    "CRM Kanban personalizado",
    "Automações com n8n e APIs",
    "Dashboards e leitura de dados",
  ],
};

/**
 * Depoimentos reais de clientes. Enquanto esta lista estiver vazia, a seção
 * não aparece no site. Adicione só depoimentos autorizados pelo cliente.
 */
export const testimonials: Testimonial[] = [];

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnóstico",
    description: "Entendo sua oferta, seu público e de onde vêm seus clientes hoje.",
    icon: "Search",
  },
  {
    number: "02",
    title: "Estratégia",
    description: "Defino canais, público, verba e a página que vai receber o contato.",
    icon: "Target",
  },
  {
    number: "03",
    title: "Campanhas no ar",
    description: "Subo os anúncios no Meta e no Google com o rastreamento configurado.",
    icon: "Zap",
  },
  {
    number: "04",
    title: "Otimização",
    description: "Acompanho as campanhas todo dia e reviso os resultados com você toda semana.",
    icon: "TrendingUp",
  },
];

export interface ServiceTile {
  key: "meta" | "google" | "pagina" | "whatsapp" | "relatorio";
  title: string;
  description: string;
}

/** Os 5 blocos da seção "O que eu faço pelo seu negócio". */
export const serviceTiles: ServiceTile[] = [
  {
    key: "meta",
    title: "Meta Ads",
    description: "Anúncios no Instagram e no Facebook que levam o cliente direto pro seu WhatsApp.",
  },
  {
    key: "google",
    title: "Google Ads",
    description: "Seu serviço aparecendo na pesquisa do Google pra quem já está procurando.",
  },
  {
    key: "pagina",
    title: "Página de captura",
    description: "Uma página rápida no celular, feita pra transformar visita em contato.",
  },
  {
    key: "whatsapp",
    title: "WhatsApp e CRM",
    description: "Cada contato organizado num funil, pra nenhum cliente ficar sem resposta.",
  },
  {
    key: "relatorio",
    title: "Relatório semanal",
    description: "Toda semana você vê quantos contatos entraram, quanto custou e o próximo passo.",
  },
];

export const contact: ContactForm = {
  title: "Vamos conversar sobre o seu negócio?",
  description: "O caminho mais rápido é o WhatsApp. Se preferir, deixe seu nome e WhatsApp abaixo que eu analiso seu cenário e retorno.",
  buttonLabel: "Falar com o Gabriel no WhatsApp",
  fields: {
    name: {
      label: "Nome",
      placeholder: "Seu nome completo",
      required: true,
    },
    whatsapp: {
      label: "WhatsApp",
      placeholder: "(11) 99999-9999",
      required: true,
    },
    email: {
      label: "E-mail (opcional)",
      placeholder: "seu@email.com",
      required: false,
    },
    billing: {
      label: "Faturamento mensal aproximado (opcional)",
      required: false,
      options: [
        { value: "ate-10k", label: "Até R$ 10 mil" },
        { value: "10k-50k", label: "R$ 10 mil a R$ 50 mil" },
        { value: "50k-100k", label: "R$ 50 mil a R$ 100 mil" },
        { value: "100k-500k", label: "R$ 100 mil a R$ 500 mil" },
        { value: "acima-500k", label: "Acima de R$ 500 mil" },
      ],
    },
    message: {
      label: "Mensagem (opcional)",
      placeholder: "Conte brevemente sobre seu negócio e desafio atual...",
      required: false,
    },
  },
  submitLabel: "Quero uma análise gratuita",
  successMessage: "Recebi sua solicitação. Entrarei em contato em até 1 dia útil.",
  errorMessage: "Ocorreu um erro ao enviar. Tente novamente ou me chame direto no WhatsApp: (14) 99131-4552",
  webhookUrl: "https://n8n.globalportfolio.com.br/webhook/portfolio",
};

export const footer: FooterContent = {
  copyright: "© 2026 Iuris Mídia. Todos os direitos reservados.",
  links: [
    { label: "Política de Privacidade", href: "/privacidade" },
    { label: "Termos de Uso", href: "/termos" },
  ],
};

export const faq: FAQItem[] = [
  {
    question: "Qual o investimento mínimo para começar?",
    answer: "Recomendo a partir de R$ 1.000/mês em mídia para ter volume suficiente de dados e otimizar. O valor ideal depende do seu ticket médio e margem.",
  },
  {
    question: "Em quanto tempo vejo resultados?",
    answer: "Primeiros leads costumam aparecer na primeira semana. Resultados consistentes e previsíveis (CPL estável, reuniões agendadas) em 30 a 60 dias.",
  },
  {
    question: "Preciso ter CRM ou vocês implementam?",
    answer: "Implemento do zero: CRM (Kanban no Notion, Kommo, HubSpot ou outro), automações, integrações e dashboards. Você não precisa ter nada pronto.",
  },
  {
    question: "Como funciona o acompanhamento?",
    answer: "Reunião semanal de 30 min (ou quinzenal) para revisar métricas, testar hipóteses e alinhar próximos passos. Dashboards acessíveis 24/7.",
  },
  {
    question: "Que tipo de negócio você atende?",
    answer: "Atendo negócios que vendem serviço: clínicas, escolas, estética, escritórios e prestadores de serviço em geral. Não atendo infoprodutos de baixo ticket ou afiliados.",
  },
  {
    question: "E se eu já tenho equipe de vendas?",
    answer: "Perfeito. Integro o funil ao processo comercial existente: distribuição automática de leads, etapas de pipeline alinhadas, relatórios de conversão por vendedor.",
  },
];
