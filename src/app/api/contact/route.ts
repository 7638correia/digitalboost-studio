import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Rate limit simples em memória (por instância): 5 pedidos / 10 min por IP
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  // Só aceita pedidos do próprio site
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return json(403, { ok: false, error: "Origem não autorizada." });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (limited(ip)) {
    return json(429, { ok: false, error: "Recebemos demasiados pedidos seguidos. Tenta novamente dentro de alguns minutos." });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json(400, { ok: false, error: "Pedido inválido." });
  }

  // Anti-spam: campo isco preenchido ou formulário enviado demasiado depressa
  const startedAt = Number(body.startedAt || 0);
  if ((typeof body.website === "string" && body.website.length > 0) || !startedAt || Date.now() - startedAt < 2500) {
    return json(400, { ok: false, error: "Não foi possível validar o pedido. Atualiza a página e tenta novamente." });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      if (!fieldErrors[k]) fieldErrors[k] = issue.message;
    }
    return json(422, { ok: false, error: "Verifica os campos assinalados.", fieldErrors });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error("[contact] SUPABASE_URL / SUPABASE_ANON_KEY em falta");
    return json(503, { ok: false, error: "O serviço de pedidos está temporariamente indisponível. Tenta novamente mais tarde." });
  }

  const d = parsed.data;
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/submit_lead`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        p_name: d.name,
        p_email: d.email,
        p_company: d.company || null,
        p_website_type: d.websiteType,
        p_budget: d.budget,
        p_message: d.message,
        p_source: "website",
        p_user_agent: (req.headers.get("user-agent") || "").slice(0, 300),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[contact] Supabase respondeu", res.status, await res.text().catch(() => ""));
      return json(502, { ok: false, error: "Não conseguimos registar o pedido. Tenta novamente dentro de instantes." });
    }
    const id = await res.json().catch(() => null);

    // Notificação opcional (não bloqueia a resposta em caso de falha)
    const hook = process.env.LEAD_WEBHOOK_URL;
    if (hook) {
      const text = `Novo pedido de orçamento — ${d.name} <${d.email}>${d.company ? ` (${d.company})` : ""}\nTipo: ${d.websiteType} · Orçamento: ${d.budget}\n\n${d.message}`;
      await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, content: text, lead: { ...d, id } }),
        signal: AbortSignal.timeout(4000),
      }).catch((e) => console.error("[contact] webhook falhou", e));
    }

    return json(201, { ok: true, id });
  } catch (e) {
    console.error("[contact] erro", e);
    return json(502, { ok: false, error: "Não conseguimos registar o pedido. Tenta novamente dentro de instantes." });
  }
}

export function GET() {
  return json(405, { ok: false, error: "Método não permitido." });
}
