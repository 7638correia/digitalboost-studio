import Link from "next/link";
import { Magnetic } from "@/components/ui/Magnetic";
import { Arrow } from "@/components/ui/Arrow";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";
import { BoostSymbol } from "@/components/brand/Logo";

export function FinalCta() {
  const wa = whatsappLink();
  return (
    <section className="relative overflow-hidden py-28 md:py-40" aria-labelledby="cta-title">
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-60" />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[70vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[120px] animate-[breathe_8s_ease-in-out_infinite]"
        style={{ background: "radial-gradient(closest-side, rgba(212,255,58,0.28), transparent)" }}
      />
      <BoostSymbol className="pointer-events-none absolute top-1/2 left-1/2 w-[70vmin] -translate-x-1/2 -translate-y-1/2 text-white opacity-[0.04]" />

      <div className="wrap relative text-center">
        <p className="eyebrow justify-center">(08) Vamos começar</p>
        <h2 id="cta-title" className="display display-xl mt-8 uppercase">
          <span className="split-ready block">
            <span className="split-line">
              <span className="split-inner">Let&apos;s build</span>
            </span>
            <span className="split-line">
              <span className="split-inner">
                what&apos;s <span className="serif-i normal-case text-[var(--accent)]">next.</span>
              </span>
            </span>
          </span>
        </h2>
        <p data-reveal className="lead mx-auto mt-8 text-center">
          Conta-nos o que tens em mente. Analisamos o teu caso e respondemos com uma proposta clara, sem compromisso.
        </p>

        <div data-reveal className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <Magnetic strength={0.45}>
            <Link
              href="/contacto"
              data-cursor="Vamos!"
              className="group relative grid h-44 w-44 place-items-center rounded-full bg-[var(--accent)] text-center font-bold text-[var(--accent-ink)] shadow-[0_0_80px_-10px_rgba(212,255,58,0.6)] transition-transform duration-500 hover:scale-105 md:h-52 md:w-52"
            >
              <span className="flex flex-col items-center gap-2 text-lg leading-tight tracking-[-0.02em]">
                Pedir
                <br />
                orçamento
                <Arrow className="h-6 w-6 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          </Magnetic>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
              <span>Falar no WhatsApp</span>
              <WhatsAppIcon />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
