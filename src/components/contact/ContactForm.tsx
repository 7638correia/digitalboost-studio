"use client";

import { useEffect, useRef, useState } from "react";
import { budgets, websiteTypes } from "@/lib/services";
import { leadSchema } from "@/lib/lead-schema";
import { Arrow } from "@/components/ui/Arrow";
import { Magnetic } from "@/components/ui/Magnetic";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

type Status = "idle" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "company" | "websiteType" | "budget" | "message", string>>;

export function ContactForm({ initialType }: { initialType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [len, setLen] = useState(0);
  const [waUrl, setWaUrl] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success" || status === "error") resultRef.current?.focus();
  }, [status]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      company: String(fd.get("company") || ""),
      websiteType: String(fd.get("websiteType") || ""),
      budget: String(fd.get("budget") || ""),
      message: String(fd.get("message") || ""),
    };

    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) {
        const k = i.path[0] as keyof Errors;
        if (!errs[k]) errs[k] = i.message;
      }
      setErrors(errs);
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});

    if (!site.whatsapp) {
      setServerError("O contacto por WhatsApp ainda não está configurado.");
      setStatus("error");
      return;
    }

    const d = parsed.data;
    const text = [
      "*Pedido de orçamento — DigitalBoost Studio*",
      "",
      `*Nome:* ${d.name}`,
      `*Email:* ${d.email}`,
      d.company ? `*Empresa:* ${d.company}` : null,
      `*Tipo de website:* ${d.websiteType}`,
      `*Orçamento estimado:* ${d.budget}`,
      "",
      "*Descrição do projeto:*",
      d.message,
    ]
      .filter((l) => l !== null)
      .join("\n");

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    setWaUrl(url);
    setStatus("success");
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // pop-up bloqueado: abre na própria janela
  }

  if (status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="card flex min-h-[520px] flex-col items-start justify-center p-8 outline-none md:p-14">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
          <WhatsAppIcon className="h-8 w-8" />
        </span>
        <h2 className="display display-sm mt-8">Só falta enviar.</h2>
        <p className="lead mt-5">
          Abrimos o WhatsApp com o teu pedido já escrito. Confirma a mensagem e carrega em <strong className="text-white">enviar</strong> para
          chegar até nós.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <span>Abrir WhatsApp novamente</span>
            <WhatsAppIcon />
          </a>
          <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>
            <span>Editar pedido</span>
          </button>
        </div>
      </div>
    );
  }

  const fieldProps = (name: keyof Errors) => ({
    name,
    id: `f-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `e-${name}` : undefined,
  });
  const Err = ({ name }: { name: keyof Errors }) =>
    errors[name] ? (
      <p id={`e-${name}`} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card space-y-7 p-6 md:p-10" aria-describedby="form-note">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="field">
          <label htmlFor="f-name">Nome *</label>
          <input {...fieldProps("name")} className="input" autoComplete="name" placeholder="O teu nome" required />
          <Err name="name" />
        </div>
        <div className="field">
          <label htmlFor="f-email">Email *</label>
          <input {...fieldProps("email")} type="email" className="input" autoComplete="email" inputMode="email" placeholder="nome@empresa.pt" required />
          <Err name="email" />
        </div>
        <div className="field">
          <label htmlFor="f-company">Nome da empresa</label>
          <input {...fieldProps("company")} className="input" autoComplete="organization" placeholder="Opcional" />
          <Err name="company" />
        </div>
        <div className="field">
          <label htmlFor="f-websiteType">Tipo de website *</label>
          <select {...fieldProps("websiteType")} className="input" defaultValue={initialType || ""} required>
            <option value="" disabled>
              Escolhe uma opção
            </option>
            {websiteTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <Err name="websiteType" />
        </div>
      </div>

      <fieldset className="field" aria-describedby={errors.budget ? "e-budget" : undefined}>
        <legend>Orçamento estimado *</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {budgets.map((b) => (
            <label key={b} className="pill-radio">
              <input type="radio" name="budget" value={b} />
              <span>{b}</span>
            </label>
          ))}
        </div>
        <Err name="budget" />
      </fieldset>

      <div className="field">
        <label htmlFor="f-message">Descrição do projeto *</label>
        <textarea
          {...fieldProps("message")}
          className="input"
          placeholder="Fala-nos do teu negócio, do que precisas e de algum website que gostes como referência."
          maxLength={3000}
          onChange={(e) => setLen(e.target.value.length)}
          required
        />
        <div className="flex justify-between gap-4">
          <Err name="message" />
          <span className="ml-auto font-mono text-[11px] text-[var(--muted)]">{len}/3000</span>
        </div>
      </div>

      {status === "error" && serverError && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-2xl border border-[#ff8a8a55] bg-[#ff6b6b14] p-4 text-[0.95rem] text-[#ffb3b3] outline-none">
          <p>{serverError}</p>
        </div>
      )}

      <div className="flex flex-col items-start justify-between gap-5 border-t border-[var(--line)] pt-7 sm:flex-row sm:items-center">
        <p id="form-note" className="text-sm text-[var(--muted)]">
          * Campos obrigatórios. O pedido é enviado por WhatsApp — nada fica guardado no site.
        </p>
        <Magnetic>
          <button type="submit" className="btn btn-primary btn-lg">
            <span>Enviar pedido por WhatsApp</span>
            <WhatsAppIcon />
          </button>
        </Magnetic>
      </div>
    </form>
  );
}
