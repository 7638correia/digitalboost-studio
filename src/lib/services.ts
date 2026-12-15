export type IconName =
  | "globe"
  | "target"
  | "pin"
  | "layers"
  | "pen"
  | "refresh"
  | "gauge"
  | "plug";

export type Service = {
  slug: string;
  index: string;
  title: string;
  short: string;
  icon: IconName;
  description: string;
  forWho: string;
  includes: string[];
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: "websites-profissionais",
    index: "01",
    title: "Websites profissionais",
    short: "Um website completo, desenhado à medida da tua marca e do teu cliente.",
    icon: "globe",
    description:
      "Desenhamos e desenvolvemos websites de raiz — sem templates genéricos. Estrutura, conteúdo e design pensados para que quem chega perceba em segundos o que fazes e como te contactar.",
    forWho: "Empresas e profissionais que precisam de uma presença digital séria, completa e fácil de gerir.",
    includes: [
      "Design exclusivo e responsivo (mobile, tablet e desktop)",
      "Estrutura de páginas e textos orientados para o cliente",
      "SEO técnico de base: metadados, sitemap e performance",
      "Formulário de contacto ligado a uma integração real",
      "Publicação e configuração de domínio",
    ],
    benefits: ["Mais credibilidade à primeira impressão", "Contactos mais qualificados", "Uma base sólida para crescer"],
  },
  {
    slug: "landing-pages",
    index: "02",
    title: "Landing Pages",
    short: "Uma página, um objetivo: transformar visitas em pedidos.",
    icon: "target",
    description:
      "Páginas focadas numa única ação — marcar, pedir orçamento, inscrever-se. Ideais para campanhas, lançamentos ou serviços específicos, com uma narrativa direta e CTAs bem posicionados.",
    forWho: "Campanhas pagas, lançamentos de produtos ou serviços e negócios que querem começar rápido.",
    includes: [
      "Copywriting estruturado para conversão",
      "Hierarquia visual pensada para scroll em mobile",
      "Formulário ou ligação direta a WhatsApp",
      "Preparada para métricas e pixels de campanha",
    ],
    benefits: ["Lançamento rápido", "Mensagem clara e sem distrações", "Mais retorno das campanhas"],
  },
  {
    slug: "negocios-locais",
    index: "03",
    title: "Websites para negócios locais",
    short: "Barbearias, restaurantes, oficinas, estética: ser encontrado e escolhido.",
    icon: "pin",
    description:
      "Para negócios que vivem da sua zona. Horários, serviços, preços, localização e contacto num só lugar — com destaque para o que faz o cliente decidir: marcar, ligar ou aparecer.",
    forWho: "Barbearias, cabeleireiros, estúdios de estética, restaurantes, oficinas, eletricistas e alojamentos locais.",
    includes: [
      "Informação essencial sempre visível: horário, morada, contactos",
      "Mapa, botão de chamada e WhatsApp em um toque",
      "Lista de serviços ou menu fácil de atualizar",
      "Otimização para pesquisas locais (SEO local de base)",
    ],
    benefits: ["Menos perguntas repetidas em DMs", "Mais confiança do que só uma página de Instagram", "Clientes novos a partir de pesquisas no Google"],
  },
  {
    slug: "marcas-e-empresas",
    index: "04",
    title: "Websites para marcas e empresas",
    short: "Presença institucional com personalidade e estrutura para crescer.",
    icon: "layers",
    description:
      "Websites multi-página para marcas que precisam de comunicar serviços, valores e diferenciação — com um sistema visual consistente que pode crescer contigo.",
    forWho: "PMEs, marcas em crescimento e empresas que querem modernizar a sua imagem digital.",
    includes: [
      "Arquitetura de informação e mapa do site",
      "Sistema de design reutilizável (cores, tipografia, componentes)",
      "Páginas de serviços, sobre, portfólio e contacto",
      "Animações e microinterações com propósito",
    ],
    benefits: ["Imagem coerente e premium", "Fácil de expandir", "Diferenciação face à concorrência"],
  },
  {
    slug: "design-ui-ux",
    index: "05",
    title: "Design UI/UX",
    short: "Interfaces claras, bonitas e fáceis de usar.",
    icon: "pen",
    description:
      "Desenho de interfaces e experiências: da estrutura (wireframes) ao detalhe visual. Cada ecrã é pensado para que o utilizador chegue onde precisa com o mínimo de esforço.",
    forWho: "Quem precisa de desenhar ou repensar um website, uma landing page ou uma interface digital.",
    includes: [
      "Wireframes e fluxos de navegação",
      "Design visual de alta fidelidade",
      "Protótipo navegável para validação",
      "Especificações prontas para desenvolvimento",
    ],
    benefits: ["Decisões validadas antes de programar", "Menos fricção para o utilizador", "Design consistente"],
  },
  {
    slug: "redesign",
    index: "06",
    title: "Redesign de websites",
    short: "O teu site atual, reconstruído para os dias de hoje.",
    icon: "refresh",
    description:
      "Analisamos o website existente — o que funciona, o que afasta clientes, o que está lento — e reconstruímo-lo com design atual, melhor estrutura e melhor performance.",
    forWho: "Negócios com um website antigo, lento, difícil de usar no telemóvel ou que já não representa a marca.",
    includes: [
      "Análise do website atual (estrutura, conteúdo, velocidade)",
      "Novo design e nova estrutura de conteúdos",
      "Migração dos conteúdos relevantes",
      "Redirecionamentos para preservar o SEO existente",
    ],
    benefits: ["Imagem renovada", "Melhor experiência em mobile", "Aproveitas o que já tinhas de bom"],
  },
  {
    slug: "otimizacao-manutencao",
    index: "07",
    title: "Otimização e manutenção",
    short: "Um site rápido, seguro e atualizado — sem preocupações.",
    icon: "gauge",
    description:
      "Acompanhamento contínuo: atualizações de conteúdo, melhorias de performance, correções e pequenas evoluções para o website continuar a trabalhar por ti.",
    forWho: "Quem já tem website e quer mantê-lo rápido, atualizado e a funcionar sem ter de pensar nisso.",
    includes: [
      "Atualizações de conteúdo (textos, imagens, preços, horários)",
      "Melhorias de velocidade e boas práticas de SEO",
      "Verificação de erros e de funcionamento",
      "Pequenas evoluções e novas secções",
    ],
    benefits: ["Tranquilidade", "Site sempre atual", "Um parceiro técnico de confiança"],
  },
  {
    slug: "integracoes",
    index: "08",
    title: "Integrações e funcionalidades",
    short: "Formulários, marcações, mapas, WhatsApp e ferramentas à medida.",
    icon: "plug",
    description:
      "Ligamos o teu website às ferramentas que já usas ou desenvolvemos funcionalidades específicas — sempre avaliadas caso a caso, antes de qualquer compromisso.",
    forWho: "Negócios que precisam de algo além de páginas: pedidos, marcações, catálogos ou automações.",
    includes: [
      "Formulários com armazenamento de pedidos",
      "Ligação a WhatsApp, Google Maps e redes sociais",
      "Integração com ferramentas de marcação ou reservas existentes",
      "Funcionalidades à medida, após análise de viabilidade",
    ],
    benefits: ["Menos trabalho manual", "Processos mais simples para o cliente", "Um website que trabalha por ti"],
  },
];

export const websiteTypes = [
  "Website profissional",
  "Landing page",
  "Website para negócio local",
  "Website para marca/empresa",
  "Redesign de website existente",
  "Design UI/UX",
  "Manutenção / otimização",
  "Integração / funcionalidade à medida",
  "Ainda não sei",
] as const;

export const budgets = ["Até 500 €", "500 € – 1.000 €", "1.000 € – 2.500 €", "Mais de 2.500 €", "Ainda não sei"] as const;
