import { Button } from "@/components/ui/Button";
import { BoostSymbol } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden pt-[var(--header-h)]">
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60" />
      <div className="wrap relative text-center">
        <BoostSymbol className="mx-auto w-24 rotate-180 text-white" />
        <p className="eyebrow mt-10 justify-center">Erro 404</p>
        <h1 className="display display-lg mt-6">
          Esta página <span className="serif-i text-[var(--accent)]">não existe.</span>
        </h1>
        <p className="lead mx-auto mt-6">Mas o teu próximo website pode existir. Volta ao início ou fala connosco.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Voltar ao início</Button>
          <Button href="/contacto" variant="ghost">
            Pedir orçamento
          </Button>
        </div>
      </div>
    </section>
  );
}
