import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { SplitText } from "@/components/ui/SplitText";
import { FinalCta } from "@/components/home/FinalCta";
import { BoostSymbol } from "@/components/brand/Logo";
import { steps } from "@/lib/process";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "A DigitalBoost Studio é uma agência digital focada em websites e experiências digitais que ajudam pequenos negócios e marcas a crescer.",
  alternates: { canonical: "/sobre" },
};

const beliefs = [
  { t: "Design é estratégia", d: "Um site bonito que não gera contactos é decoração. Cada decisão visual responde a um objetivo de negócio." },
  { t: "Pequeno não é sinónimo de simples", d: "Uma barbearia de bairro merece o mesmo cuidado que uma grande marca. Muitas vezes, ainda mais." },
  { t: "Transparência sempre", d: "Propostas claras, prazos realistas e nada de promessas que não podemos cumprir." },
  { t: "O telemóvel primeiro", d: "É lá que o teu cliente te encontra. Desenhamos para o ecrã pequeno e expandimos daí." },
];

const audiences = [
  "Barbearias",
  "Cabeleireiros",
  "Estúdios de estética",
  "Restaurantes",
  "Alojamentos locais",
  "Oficinas",
  "Eletricistas",
  "Profissionais independentes",
  "Pequenas empresas",
  "Marcas em crescimento",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sobre a DigitalBoost Studio"
        title={"Construímos o que\nvem a seguir."}
        serif={["seguir."]}
        intro="A DigitalBoost Studio é um estúdio digital focado numa missão simples: dar a cada negócio uma presença online à altura do que ele realmente é — profissional, memorável e pronta para crescer."
      />

      <section className="section pt-0" aria-labelledby="symbol-title">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-0 rounded-[3rem] border border-[var(--line)] bg-[var(--surface)]" />
            <div className="grid-bg absolute inset-0 rounded-[3rem] opacity-70" />
            <BoostSymbol className="absolute inset-[18%] text-white" />
          </div>
          <div>
            <p className="eyebrow">O nosso símbolo</p>
            <SplitText id="symbol-title" as="h2" text={"Código e\ncrescimento."} serif={["crescimento."]} className="display display-md mt-5" />
            <div data-reveal className="mt-8 space-y-5 text-lg text-[var(--color-fg-soft)]">
              <p>
                Os parênteses <span className="font-mono text-white">&lt; &gt;</span> representam aquilo que construímos: código,
                estrutura, tecnologia. A seta ao centro representa o que esse trabalho deve provocar: crescimento.
              </p>
              <p>
                É essa a ideia por trás de tudo o que fazemos. A tecnologia não é o fim — é o meio para o teu negócio ser
                encontrado, ganhar confiança e conquistar mais clientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="beliefs-title">
        <div className="wrap">
          <p className="eyebrow">Em que acreditamos</p>
          <SplitText id="beliefs-title" as="h2" text="Quatro princípios." serif={["princípios."]} className="display display-md mt-5" />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {beliefs.map((b, i) => (
              <div key={b.t} data-reveal data-delay={(i % 2) * 0.08}>
                <TiltCard className="h-full p-8 md:p-10">
                  <span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
                  <h3 className="mt-8 text-2xl font-bold tracking-[-0.03em] md:text-3xl">{b.t}</h3>
                  <p className="mt-4 text-[var(--muted)]">{b.d}</p>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="audience-title">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Para quem trabalhamos</p>
              <SplitText id="audience-title" as="h2" text={"Negócios reais,\ncom ambição."} serif={["ambição."]} className="display display-md mt-5" />
              <p data-reveal className="lead mt-6">
                Especialmente quem ainda não tem website, ou tem um que já não o representa.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-3 lg:col-span-7">
              {audiences.map((a, i) => (
                <li key={a} data-reveal data-delay={i * 0.03} className="rounded-full border border-[var(--line)] px-5 py-3 text-lg transition-colors duration-500 hover:border-[var(--accent)] hover:text-[var(--accent)] md:text-xl">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <p className="eyebrow">Como trabalhamos</p>
          <SplitText id="how-title" as="h2" text="Cinco passos, sem surpresas." serif={["surpresas."]} className="display display-md mt-5" />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.t} data-reveal data-delay={i * 0.06} className="bg-[var(--bg)] p-7">
                <span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-bold tracking-[-0.03em]">{s.t}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
