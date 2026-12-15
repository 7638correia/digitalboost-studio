import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PortfolioGrid } from "@/components/projects/PortfolioGrid";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Portfólio",
  description:
    "Projetos conceptuais da DigitalBoost Studio para barbearias, estética, restaurantes, alojamento local, eletricistas e oficinas — a nossa abordagem a websites para negócios reais.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfólio"
        title={"Ideias que\nganham forma."}
        serif={["forma."]}
        intro="Uma seleção de projetos conceptuais para os negócios com que mais gostamos de trabalhar. Cada um mostra como pensamos estrutura, identidade e conversão."
      >
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 text-sm text-[var(--color-fg-soft)]">
          <span className="chip chip-accent mb-3">Transparência</span>
          <p>
            Todos os projetos marcados como <strong className="text-white">Concept Project</strong> foram criados pela
            DigitalBoost Studio para demonstrar capacidades. Não representam clientes reais nem resultados comerciais.
          </p>
        </div>
      </PageHeader>
      <section className="wrap pb-28" aria-label="Projetos">
        <PortfolioGrid />
      </section>
      <FinalCta />
    </>
  );
}
