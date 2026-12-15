import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { services } from "@/lib/services";
import { ServiceIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/home/FinalCta";
import { Arrow } from "@/components/ui/Arrow";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Criação de websites profissionais, landing pages, websites para negócios locais, design UI/UX, redesign, manutenção e integrações. Conhece os serviços da DigitalBoost Studio.",
  alternates: { canonical: "/servicos" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Serviços"
        title={"Tudo o que o teu\nnegócio precisa online."}
        serif={["online."]}
        intro="Oito formas de pôr o teu negócio a trabalhar na internet — da primeira landing page a um website completo com integrações. Cada serviço começa com uma conversa e uma proposta clara."
      >
        <Button href="/contacto" size="lg">
          Pedir orçamento
        </Button>
      </PageHeader>

      <div className="wrap grid grid-cols-1 gap-12 pb-24 lg:grid-cols-12">
        <nav aria-label="Índice de serviços" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-32 space-y-1 border-l border-[var(--line)]">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="-ml-px flex items-center gap-3 border-l border-transparent py-2 pl-5 text-sm text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-white">
                  <span className="font-mono text-[10px]">{s.index}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-6 lg:col-span-9">
          {services.map((s) => (
            <article key={s.slug} id={s.slug} className="card spot scroll-mt-28 overflow-hidden" data-reveal aria-labelledby={`${s.slug}-t`}>
              <div className="grid grid-cols-1 gap-10 p-6 md:grid-cols-12 md:p-12">
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[var(--line)] text-[var(--accent)]">
                      <ServiceIcon name={s.icon} className="h-7 w-7" />
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">{s.index} / 08</span>
                  </div>
                  <h2 id={`${s.slug}-t`} className="mt-8 text-[clamp(1.9rem,3.4vw,3rem)] leading-[0.98] font-bold tracking-[-0.04em]">
                    {s.title}
                  </h2>
                  <p className="mt-5 text-lg text-[var(--color-fg-soft)]">{s.description}</p>
                  <p className="mt-6 text-sm text-[var(--muted)]">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-white uppercase">Para quem · </span>
                    {s.forWho}
                  </p>
                </div>
                <div className="min-w-0 md:col-span-6 md:col-start-7">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">O que inclui</p>
                  <ul className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                    {s.includes.map((x) => (
                      <li key={x} className="flex gap-4 py-3.5">
                        <span className="mt-[0.6rem] h-1 w-3 flex-none bg-[var(--accent)]" aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">Benefícios</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.benefits.map((b) => (
                      <span key={b} className="chip chip-accent whitespace-normal normal-case tracking-normal">
                        {b}
                      </span>
                    ))}
                  </div>
                  <Link href={`/contacto?servico=${s.slug}`} className="btn btn-ghost mt-9 whitespace-normal">
                    <span>Pedir orçamento para este serviço</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
            </article>
          ))}
          <p className="pt-4 text-sm text-[var(--muted)]">
            Funcionalidades específicas (marcações, reservas, catálogos, automações) são sempre analisadas caso a caso antes de
            qualquer compromisso, para garantir que a solução proposta é viável e adequada.
          </p>
        </div>
      </div>
      <FinalCta />
    </>
  );
}
