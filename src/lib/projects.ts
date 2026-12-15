/**
 * PORTFÓLIO — fonte única de dados.
 *
 * Para adicionar um projeto novo basta acrescentar um objeto a `projects`.
 * A grelha, os filtros, as páginas individuais, o sitemap e as previews
 * animadas são gerados automaticamente a partir daqui.
 *
 * `kind`:
 *   - "concept": projeto conceptual criado pela DigitalBoost Studio (sem cliente real)
 *   - "demo":    demonstração técnica
 *   - "client":  projeto real de cliente (usar apenas com autorização do cliente)
 */

export type ProjectKind = "concept" | "demo" | "client";

export type MiniTheme = {
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  accent: string;
  accentFg: string;
  font: "serif" | "grotesk" | "display" | "mono";
  radius: number;
  layout: "split" | "center" | "editorial";
  pattern: "stripes" | "grain" | "grid" | "dots" | "waves" | "none";
};

export type MiniContent = {
  brand: string;
  nav: string[];
  kicker: string;
  title: string;
  sub: string;
  cta: string;
  ctaAlt: string;
  blockTitle: string;
  items: { label: string; meta: string }[];
  infoTitle: string;
  info: string[];
};

export type Project = {
  slug: string;
  kind: ProjectKind;
  name: string;
  sector: string;
  category: string;
  type: string;
  year: string;
  summary: string;
  challenge: string;
  approach: string;
  features: string[];
  stack: string[];
  typography: string;
  theme: MiniTheme;
  mini: MiniContent;
};

export const projects: Project[] = [
  {
    slug: "atelier-navalha",
    kind: "concept",
    name: "Atelier Navalha",
    sector: "Barbearia",
    category: "Beleza & Bem-estar",
    type: "Website para negócio local",
    year: "2026",
    summary: "Uma barbearia de bairro com alma clássica, apresentada como uma marca premium com marcação em dois toques.",
    challenge:
      "A maioria das barbearias vive do Instagram: preços em stories, marcações por DM e horários que mudam sem aviso. O cliente novo não sabe quanto custa, quando há vaga nem onde fica.",
    approach:
      "Um site escuro e editorial, com tipografia serifada e dourado discreto. Preços e serviços visíveis logo à entrada, botão de marcação fixo no telemóvel e um mapa que abre diretamente o percurso.",
    features: ["Lista de serviços com preços", "Botão de marcação sempre visível em mobile", "Horário com estado aberto/fechado", "Galeria de cortes", "Mapa e contacto em um toque"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    typography: "Serifada editorial + grotesca condensada",
    theme: { bg: "#0E0D0B", surface: "#191714", fg: "#F2EBDD", muted: "#8F877A", accent: "#D6B06A", accentFg: "#0E0D0B", font: "serif", radius: 2, layout: "editorial", pattern: "stripes" },
    mini: {
      brand: "ATELIER NAVALHA",
      nav: ["Serviços", "Galeria", "Marcar"],
      kicker: "Barbearia · Desde o primeiro corte",
      title: "Corte clássico. Atitude moderna.",
      sub: "Cortes, barba e cuidado masculino, sem pressa.",
      cta: "Marcar agora",
      ctaAlt: "Ver preços",
      blockTitle: "Serviços",
      items: [
        { label: "Corte clássico", meta: "15 €" },
        { label: "Barba & toalha quente", meta: "12 €" },
        { label: "Corte + barba", meta: "24 €" },
      ],
      infoTitle: "Horário",
      info: ["Ter–Sáb · 10h–20h", "Domingo e segunda · fechado"],
    },
  },
  {
    slug: "lumen-estetica",
    kind: "concept",
    name: "Lumen Estética",
    sector: "Estúdio de estética",
    category: "Beleza & Bem-estar",
    type: "Website para negócio local",
    year: "2026",
    summary: "Um estúdio de estética apresentado com calma, luz e clareza — onde marcar um tratamento parece já fazer parte do cuidado.",
    challenge:
      "Tratamentos de estética geram muitas dúvidas: duração, preço, preparação. Sem um site, cada dúvida é uma mensagem, e cada mensagem sem resposta é uma cliente perdida.",
    approach:
      "Uma paleta clara e quente, espaços generosos e uma estrutura por tratamentos com tudo o que a cliente precisa de saber antes de marcar: duração, preço e cuidados.",
    features: ["Fichas de tratamento com duração e preço", "Perguntas frequentes por tratamento", "Pedido de marcação com escolha de serviço", "Integração com WhatsApp"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    typography: "Serifada de alto contraste + sans humanista",
    theme: { bg: "#F4EEE7", surface: "#FFFFFF", fg: "#2B2420", muted: "#8B7D73", accent: "#C4826F", accentFg: "#FFFFFF", font: "serif", radius: 999, layout: "center", pattern: "waves" },
    mini: {
      brand: "lumen",
      nav: ["Tratamentos", "Estúdio", "Marcar"],
      kicker: "Estúdio de estética",
      title: "Cuidar de ti, com tempo.",
      sub: "Tratamentos de rosto e corpo num espaço pensado para abrandar.",
      cta: "Marcar tratamento",
      ctaAlt: "Tratamentos",
      blockTitle: "Tratamentos",
      items: [
        { label: "Limpeza de pele", meta: "60 min" },
        { label: "Massagem relaxante", meta: "50 min" },
        { label: "Design de sobrancelha", meta: "30 min" },
      ],
      infoTitle: "Marcações",
      info: ["Online ou por WhatsApp", "Confirmação no próprio dia"],
    },
  },
  {
    slug: "brasa-47",
    kind: "concept",
    name: "Brasa 47",
    sector: "Restaurante de grelhados",
    category: "Restauração",
    type: "Website para negócio local",
    year: "2026",
    summary: "Um restaurante de fogo e brasa com um website tão intenso como a cozinha: menu claro, reservas fáceis e muito apetite.",
    challenge:
      "Menus em PDF ilegíveis no telemóvel, reservas por telefone em horas de serviço e nenhuma forma de mostrar o ambiente a quem nunca lá foi.",
    approach:
      "Tipografia gigante, laranja de brasa sobre preto e um menu em HTML legível em qualquer ecrã. A reserva está sempre a um toque, e o horário de cozinha está em destaque.",
    features: ["Menu digital legível e fácil de atualizar", "Botão de reserva e chamada direta", "Destaque para pratos da semana", "Horário de cozinha visível"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    typography: "Display expandida + mono para preços",
    theme: { bg: "#140B07", surface: "#22120B", fg: "#FFF1E6", muted: "#A88B7A", accent: "#FF5B1F", accentFg: "#140B07", font: "display", radius: 0, layout: "editorial", pattern: "grain" },
    mini: {
      brand: "BRASA 47",
      nav: ["Menu", "Reservas", "Contacto"],
      kicker: "Grelhados · Fogo lento",
      title: "Fogo lento. Sabor inteiro.",
      sub: "Carnes maturadas, peixe do dia e vegetais na brasa.",
      cta: "Reservar mesa",
      ctaAlt: "Ver menu",
      blockTitle: "Da brasa",
      items: [
        { label: "Picanha maturada", meta: "19,50" },
        { label: "Polvo na brasa", meta: "21,00" },
        { label: "Legumes da época", meta: "8,50" },
      ],
      infoTitle: "Cozinha",
      info: ["Almoço 12h–15h", "Jantar 19h–23h"],
    },
  },
  {
    slug: "casa-do-vale",
    kind: "concept",
    name: "Casa do Vale",
    sector: "Alojamento local",
    category: "Alojamento",
    type: "Website para marca/empresa",
    year: "2026",
    summary: "Um alojamento rural com reservas diretas — menos dependência de plataformas, mais relação com o hóspede.",
    challenge:
      "Alojamentos locais dependem de plataformas com comissões altas e pouca personalidade. O hóspede que gostou da estadia não tem onde voltar diretamente.",
    approach:
      "Uma identidade natural em tons de verde e linho, fotografia em destaque e um percurso claro: conhecer a casa, ver disponibilidade e pedir reserva direta.",
    features: ["Apresentação dos quartos", "Pedido de reserva direta", "Guia da região", "Versões PT/EN preparadas"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    typography: "Serifada suave + sans geométrica",
    theme: { bg: "#ECEEE4", surface: "#F8F8F2", fg: "#1E281E", muted: "#6D7768", accent: "#4D6B3A", accentFg: "#F8F8F2", font: "serif", radius: 14, layout: "split", pattern: "dots" },
    mini: {
      brand: "Casa do Vale",
      nav: ["A casa", "Quartos", "Reservar"],
      kicker: "Alojamento local",
      title: "Acorda no meio do verde.",
      sub: "Quatro quartos, um jardim e o silêncio que procuravas.",
      cta: "Pedir reserva",
      ctaAlt: "Ver quartos",
      blockTitle: "Quartos",
      items: [
        { label: "Quarto Oliveira", meta: "2 pax" },
        { label: "Quarto Sobreiro", meta: "2 pax" },
        { label: "Suite Vale", meta: "4 pax" },
      ],
      infoTitle: "Reservas diretas",
      info: ["Sem comissões de plataforma", "Resposta personalizada"],
    },
  },
  {
    slug: "volt-eletrica",
    kind: "concept",
    name: "Volt Elétrica",
    sector: "Eletricista",
    category: "Serviços técnicos",
    type: "Landing page",
    year: "2026",
    summary: "Um eletricista independente apresentado com a confiança de uma empresa: serviços claros, zona de atuação e pedido de orçamento imediato.",
    challenge:
      "Quem procura um eletricista quer resolver um problema rapidamente — e confiar em quem vai entrar em casa. Um número de telefone solto não transmite essa confiança.",
    approach:
      "Uma landing page de alto contraste, com amarelo de sinalização, serviços organizados por urgência e um pedido de orçamento com fotografia do problema.",
    features: ["Serviços por tipo de intervenção", "Zona de atuação", "Pedido de orçamento com descrição do problema", "Chamada direta em mobile"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    typography: "Grotesca técnica + mono",
    theme: { bg: "#F3F2EC", surface: "#FFFFFF", fg: "#0E0E0E", muted: "#6B6B66", accent: "#FFD000", accentFg: "#0E0E0E", font: "grotesk", radius: 6, layout: "split", pattern: "grid" },
    mini: {
      brand: "VOLT/ELÉTRICA",
      nav: ["Serviços", "Zona", "Orçamento"],
      kicker: "Eletricista certificado",
      title: "Instalações elétricas sem surpresas.",
      sub: "Reparações, quadros elétricos e instalações novas.",
      cta: "Pedir orçamento",
      ctaAlt: "Ligar",
      blockTitle: "Intervenções",
      items: [
        { label: "Avarias e reparações", meta: "URG" },
        { label: "Quadros elétricos", meta: "PRO" },
        { label: "Instalações novas", meta: "OBR" },
      ],
      infoTitle: "Zona",
      info: ["Deslocação na região", "Orçamento sem compromisso"],
    },
  },
  {
    slug: "oficina-motriz",
    kind: "concept",
    name: "Oficina Motriz",
    sector: "Oficina automóvel",
    category: "Serviços técnicos",
    type: "Website para negócio local",
    year: "2026",
    summary: "Uma oficina automóvel com linguagem técnica e transparente — para que o cliente saiba exatamente o que vai ser feito ao seu carro.",
    challenge:
      "Oficinas sofrem com desconfiança: o cliente não sabe o que é feito nem quanto vai custar. A falta de presença digital reforça essa dúvida.",
    approach:
      "Um design escuro inspirado em painéis de diagnóstico, com verde de sinal, serviços explicados em linguagem simples e marcação de revisão em poucos passos.",
    features: ["Serviços explicados em linguagem simples", "Pedido de marcação de revisão", "Secção de dúvidas frequentes", "Horário e localização"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    typography: "Display técnica + mono",
    theme: { bg: "#0D1216", surface: "#151C22", fg: "#E6EDF1", muted: "#7A8892", accent: "#36E39A", accentFg: "#0D1216", font: "mono", radius: 4, layout: "split", pattern: "grid" },
    mini: {
      brand: "MOTRIZ_",
      nav: ["Serviços", "Marcação", "Contacto"],
      kicker: "Oficina · Diagnóstico · Revisão",
      title: "A tua viatura em boas mãos.",
      sub: "Diagnóstico claro antes de qualquer reparação.",
      cta: "Marcar revisão",
      ctaAlt: "Serviços",
      blockTitle: "Diagnóstico",
      items: [
        { label: "Revisão completa", meta: "OK" },
        { label: "Travões & suspensão", meta: "OK" },
        { label: "Diagnóstico eletrónico", meta: "OK" },
      ],
      infoTitle: "Oficina",
      info: ["Seg–Sex · 8h30–18h30", "Sábado · 9h–13h"],
    },
  },
];

export const kindLabel: Record<ProjectKind, string> = {
  concept: "Concept Project",
  demo: "Demo Project",
  client: "Client Project",
};

export const categories = ["Todos", ...Array.from(new Set(projects.map((p) => p.category)))];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
