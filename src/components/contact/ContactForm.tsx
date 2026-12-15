"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { budgets, websiteTypes } from "@/lib/services";
import { leadSchema } from "@/lib/lead-schema";
import { Arrow } from "@/components/ui/Arrow";
import { Magnetic } from "@/components/ui/Magnetic";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "company" | "websiteType" | "budget" | "message" | "consent", string>>;

export function ContactForm({ initialType }: { initialType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [len, setLen] = useState(0);
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error") resultRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      company: String(fd.get("company") || ""),
      websiteType: String(fd.get("websiteType") || ""),
      budget: String(fd.get("budget") || ""),
      message: String(fd.get("message") || ""),
      consent: fd.get("consent") === "on",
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
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: String(fd.get("website") || ""), startedAt: startedAt.current }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        setStatus("success");
        formRef.current?.reset();
        setLen(0);
      } else {
        if (body.fieldErrors) setErrors(body.fieldErrors);
        setServerError(body.error || "Não foi possível enviar o pedido. Tenta novamente.");
        setStatus("error");
      }
    } catch {
      setServerError("Sem ligação ao servidor. Verifica a tua ligação à internet e tenta novamente.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="card flex min-h-[520px] flex-col items-start justify-center p-8 outline-none md:p-14">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-[var(--accent)] text-2xl text-[var(--accent-ink)]">✓</span>
        <h2 className="display display-sm mt-8">Pedido recebido.</h2>
        <p className="lead mt-5">
          Obrigado! O teu pedido ficou registado. Vamos analisá-lo e responder para o email que indicaste.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/portfolio" className="btn btn-ghost">
            <span>Ver portfólio</span>
            <Arrow />
          </Link>
          <button type="button" className="btn btn-ghost" onClick={() => { startedAt.current = Date.now(); setStatus("idle"); }}>
            <span>Enviar outro pedido</span>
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

      {/* Campo isco anti-spam: invisível para pessoas */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] text-[var(--color-fg-soft)]">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 h-5 w-5 flex-none accent-[var(--accent)]"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "e-consent" : undefined}
          />
          <span>
            Aceito que a DigitalBoost Studio guarde estes dados para responder ao meu pedido, de acordo com a{" "}
            <Link href="/privacidade" className="text-[var(--accent)] underline underline-offset-4">
              política de privacidade
            </Link>
            .
          </span>
        </label>
        <Err name="consent" />
      </div>

      {status === "error" && serverError && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-2xl border border-[#ff8a8a55] bg-[#ff6b6b14] p-4 text-[0.95rem] text-[#ffb3b3] outline-none">
          <p>{serverError}</p>
          {whatsappLink() && (
            <a href={whatsappLink()!} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 font-medium text-white underline underline-offset-4">
              <WhatsAppIcon className="h-4 w-4" /> Em alternativa, fala connosco no WhatsApp
            </a>
          )}
        </div>
      )}

      <div className="flex flex-col items-start justify-between gap-5 border-t border-[var(--line)] pt-7 sm:flex-row sm:items-center">
        <p id="form-note" className="text-sm text-[var(--muted)]">
          * Campos obrigatórios. Sem spam, sem partilha de dados.
        </p>
        <Magnetic>
          <button type="submit" className="btn btn-primary btn-lg" disabled={status === "sending"} aria-busy={status === "sending"}>
            <span>{status === "sending" ? "A enviar…" : "Solicitar orçamento"}</span>
            {status === "sending" ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--accent-ink)] border-t-transparent" aria-hidden="true" />
            ) : (
              <Arrow />
            )}
          </button>
        </Magnetic>
      </div>
    </form>
  );
}
