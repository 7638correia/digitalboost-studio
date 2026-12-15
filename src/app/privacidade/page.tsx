import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a DigitalBoost Studio trata os dados enviados através do formulário de contacto.",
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
            <h2>Que dados recolhemos</h2>
            <p>
              Através do formulário de contacto recolhemos apenas os dados que nos envias: nome, email, nome da empresa (opcional),
              tipo de website pretendido, orçamento estimado e a descrição do projeto. Guardamos também o tipo de navegador, para
              efeitos de segurança e prevenção de spam.
            </p>
          </div>
          <div>
            <h2>Para que os usamos</h2>
            <p>
              Exclusivamente para analisar o teu pedido e responder-te. Não vendemos nem partilhamos os teus dados com terceiros
              para fins de marketing.
            </p>
          </div>
          <div>
            <h2>Onde ficam guardados</h2>
            <p>
              Os pedidos são guardados numa base de dados segura, com acesso restrito à equipa da{" "}
              {site.name}.
            </p>
          </div>
          <div>
            <h2>Os teus direitos</h2>
            <p>
              Podes pedir a qualquer momento o acesso, a correção ou a eliminação dos teus dados, através do formulário de contacto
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
