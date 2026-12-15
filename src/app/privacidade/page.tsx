import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a DigitalBoost Studio trata os dados enviados através do formulário de orçamento.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacyPage() {
  return (
    <section className="pt-[calc(var(--header-h)+4rem)] pb-28 md:pt-[calc(var(--header-h)+6rem)]">
      <div className="wrap max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="display display-md mt-6">Política de privacidade</h1>
        <div className="mt-12 space-y-8 text-[1.05rem] leading-relaxed text-[var(--color-fg-soft)] [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white">
          <div>
            <h2>Formulário de orçamento</h2>
            <p>
              O formulário de contacto não guarda dados neste website. Ao carregares em enviar, os dados que preencheste (nome,
              email, empresa, tipo de website, orçamento e descrição) são compostos numa mensagem que abre no WhatsApp. A mensagem
              só nos chega se a enviares tu.
            </p>
          </div>
          <div>
            <h2>Para que usamos os teus dados</h2>
            <p>
              Exclusivamente para analisar o teu pedido e responder-te. Não vendemos nem partilhamos os teus dados com terceiros
              para fins de marketing. O envio da mensagem está sujeito também à política de privacidade do WhatsApp.
            </p>
          </div>
          <div>
            <h2>Os teus direitos</h2>
            <p>
              Podes pedir a qualquer momento o acesso, a correção ou a eliminação dos teus dados, através do WhatsApp
              {site.email ? ` ou do email ${site.email}` : ""}.
            </p>
          </div>
          <div>
            <h2>Cookies</h2>
            <p>Este website não utiliza cookies de publicidade nem de rastreamento.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
