import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SplitText } from "@/components/ui/SplitText";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { serviceToType } from "@/lib/lead-schema";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto — Pedir orçamento",
  description: "Pede um orçamento para o teu website, landing page ou redesign por WhatsApp. Conta-nos o teu projeto e a DigitalBoost Studio responde com uma proposta clara.",
  alternates: { canonical: "/contacto" },
};

const next = [
  { t: "Preenches o formulário", d: "O pedido fica composto automaticamente numa mensagem de WhatsApp." },
  { t: "Envias pelo WhatsApp", d: "Confirmas a mensagem e carregas em enviar — chega diretamente a nós." },
  { t: "Respondemos com uma proposta", d: "Com perguntas, ideias ou uma proposta clara e sem compromisso." },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ servico?: string }> }) {
  const { servico } = await searchParams;
  const initialType = servico ? serviceToType[servico] : undefined;
  const wa = whatsappLink();

  return (
    <section className="relative overflow-hidden pt-[calc(var(--header-h)+4rem)] pb-28 md:pt-[calc(var(--header-h)+6rem)]">
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute top-0 -left-[20%] h-[70vmin] w-[70vmin] rounded-full opacity-25 blur-[110px]"
        style={{ background: "radial-gradient(closest-side, rgba(212,255,58,0.4), transparent)" }}
      />
      <div className="wrap relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow" data-reveal>
            Contacto
          </p>
          <SplitText as="h1" text={"Vamos falar do\nteu projeto."} serif={["projeto."]} className="display display-md mt-8" />
          <p data-reveal className="lead mt-8">
            Preenche o formulário com o máximo de detalhe que conseguires. Quanto melhor percebermos o teu negócio, mais útil será
            a nossa resposta.
          </p>

          <ol className="mt-12 space-y-6">
            {next.map((n, i) => (
              <li key={n.t} data-reveal data-delay={i * 0.06} className="flex gap-5">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full border border-[var(--line)] font-mono text-xs text-[var(--accent)]">
                  0{i + 1}
                </span>
                <span>
                  <span className="block font-semibold">{n.t}</span>
                  <span className="text-sm text-[var(--muted)]">{n.d}</span>
                </span>
              </li>
            ))}
          </ol>

          {(wa || site.email) && (
            <div data-reveal className="mt-12 space-y-3 border-t border-[var(--line)] pt-8">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase">Preferes outro canal?</p>
              <div className="flex flex-wrap gap-3">
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    <span>WhatsApp</span>
                    <WhatsAppIcon />
                  </a>
                )}
                {site.email && (
                  <a href={`mailto:${site.email}`} className="btn btn-ghost">
                    <span>{site.email}</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7" data-reveal>
          <ContactForm initialType={initialType} />
        </div>
      </div>
    </section>
  );
}
