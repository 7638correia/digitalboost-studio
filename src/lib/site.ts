export const site = {
  name: "DigitalBoost Studio",
  shortName: "DigitalBoost",
  tagline: "We build what's next.",
  description:
    "A DigitalBoost Studio cria websites profissionais, landing pages e experiências digitais que ajudam negócios a crescer: rápidos, bonitos e pensados para converter visitantes em clientes.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_PT",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
};

export function whatsappLink(message = "Olá DigitalBoost Studio! Gostava de pedir um orçamento para um website.") {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/servicos", label: "Serviços" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contacto", label: "Contacto" },
];
