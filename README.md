<p align="center">
  <img src="public/logo-symbol.svg" width="88" alt="DigitalBoost Studio" />
</p>

<h1 align="center">DigitalBoost Studio</h1>
<p align="center"><strong>We don't just build websites. We build digital experiences.</strong></p>

Website oficial da **DigitalBoost Studio**, um estúdio que cria websites profissionais, landing pages e experiências digitais para negócios.

---

## Direção criativa: *Signal → Structure*

Um negócio começa como ruído disperso: posts soltos, mensagens perdidas, informação espalhada. A DigitalBoost transforma esse ruído numa estrutura digital clara.
No site, a ideia é literal. Na hero, um núcleo de 16 000 partículas (WebGL, com shaders próprios) reage ao cursor e, com o scroll, reorganiza‑se no símbolo da marca `< ↑ >` (código + crescimento).

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#0E1116` | Fundo |
| `--surface` | `#171B23` | Cartões e superfícies |
| `--line` | `#262C37` | Linhas e contornos |
| `--fg` | `#FFFFFF` | Texto |
| `--muted` | `#9AA3B2` | Texto secundário |
| `--accent` | `#D4FF3A` | Destaque (lima) |

**Tipografia:** Space Grotesk (marca e títulos), Instrument Serif itálico (contraste editorial), JetBrains Mono (rótulos técnicos). Todas são servidas localmente com `@fontsource`.

## Stack

- **Next.js 15** (App Router, RSC) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Three.js / React Three Fiber**: partículas da hero
- **GSAP + ScrollTrigger**: reveals, split text, pin horizontal, scrub
- **Lenis**: smooth scrolling
- **Zod**: validação partilhada entre o cliente e o servidor
- **Supabase (Postgres)**: armazenamento dos pedidos de orçamento

## Estrutura

```
src/
  app/                    # rotas (App Router)
    page.tsx              # Home
    servicos/             # Serviços
    portfolio/            # Portfólio + [slug] (página por projeto)
    sobre/                # Sobre
    contacto/             # Formulário de orçamento
    privacidade/          # Política de privacidade
    api/contact/route.ts  # API do formulário (validação, anti-spam, Supabase)
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg
  components/
    brand/                # Logótipo e símbolo oficial
    home/                 # Secções da homepage
    three/HeroCanvas.tsx  # Partículas WebGL (esfera → símbolo)
    projects/             # MiniSite (previews desenhadas em código), cartões, grelha
    contact/              # Formulário
    layout/               # Header, Footer, Preloader, BackToTop
    providers/            # Lenis + animações de scroll
    ui/                   # Botões magnéticos, cursor, split text, ícones
  lib/
    projects.ts           # ← dados do portfólio
    services.ts           # ← dados dos serviços
    site.ts               # configuração (URL, WhatsApp, email)
supabase/migrations/      # SQL da tabela de pedidos
```

## Adicionar um projeto ao portfólio

Acrescenta um objeto ao array `projects` em `src/lib/projects.ts`. A grelha, os filtros, a página individual, o sitemap e a preview animada são gerados a partir daí.

- `kind: "concept"` para projetos conceptuais (aparece a etiqueta **Concept Project**).
- `kind: "client"` para projetos reais, apenas com autorização do cliente.
- `theme` define as cores, a tipografia, o layout e o padrão da preview. `mini` define os textos da preview.

> Regra da casa: não inventar clientes, resultados, estatísticas ou testemunhos.

## Desenvolvimento

```bash
npm install
cp .env.example .env.local   # preenche as variáveis
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção
```

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | sim | URL pública, sem barra final. Usada em SEO, sitemap e Open Graph. |
| `SUPABASE_URL` | para o formulário | URL do projeto Supabase |
| `SUPABASE_ANON_KEY` | para o formulário | Chave pública (*publishable/anon*). Só consegue executar `submit_lead`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | não | Número em formato internacional, só dígitos (ex.: `351912345678`). Mostra os botões de WhatsApp. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | não | Email público de contacto |
| `LEAD_WEBHOOK_URL` | não | Webhook (Discord/Slack/Make/n8n) notificado a cada pedido novo |

> As variáveis `NEXT_PUBLIC_*` entram no código durante o build. Depois de as alterar, é preciso fazer um novo deploy.

## Formulário de contacto

1. O cliente valida os campos com o schema Zod partilhado (`src/lib/lead-schema.ts`).
2. `POST /api/contact` volta a validar, verifica a origem, aplica rate limit (5 pedidos em 10 min por IP), um campo isco anti‑spam e um tempo mínimo de preenchimento.
3. O pedido é gravado através da função `public.submit_lead`, que é `SECURITY DEFINER`. A tabela `public.leads` tem RLS ativo e nenhuma política, por isso a chave pública consegue inserir pedidos, mas nunca lê‑los.
4. O sucesso só aparece se a base de dados confirmar a gravação. Não há submissões simuladas.

**Configurar a base de dados:** corre `supabase/migrations/0001_leads.sql` no SQL Editor do Supabase e define `SUPABASE_URL` e `SUPABASE_ANON_KEY` no Render. Os pedidos ficam em **Table Editor → leads**.

## Deploy (Render)

O ficheiro `render.yaml` descreve o serviço:

- **Build:** `npm ci && npm run build`
- **Start:** `npm start` (usa a variável `PORT` do Render)
- **Node:** 22

### Domínio próprio

1. No Render: **Settings → Custom Domains → Add**, com `digitalboost.pt` e `www.digitalboost.pt`.
2. No registo do domínio, cria os registos DNS que o Render indicar:
   - `www` → **CNAME** para `digitalboost-studio.onrender.com`
   - domínio raiz → **A** para o IP indicado pelo Render (ou **ALIAS/ANAME**, se o registo o suportar)
3. Espera pela verificação. O certificado HTTPS é emitido automaticamente.
4. Atualiza `NEXT_PUBLIC_SITE_URL` para `https://digitalboost.pt` e faz um novo deploy.

## Qualidade

- SEO técnico: metadados por página, canonical, Open Graph com imagem gerada, sitemap, robots, JSON‑LD (`ProfessionalService`) e manifest.
- Acessibilidade: HTML semântico, skip link, foco visível, `aria-expanded`/`aria-controls`, `inert` nos painéis fechados, tabs com navegação por setas e suporte total a `prefers-reduced-motion`.
- Performance: WebGL carregado à parte (`ssr: false`), pausado fora do ecrã, partículas reduzidas em mobile, fontes locais e zero imagens pesadas (as previews são desenhadas em código).
- Segurança: headers (HSTS, nosniff, frame-options, referrer-policy, permissions-policy), nenhum segredo no repositório e validação no servidor.

---

**DIGITALBOOST STUDIO — WE BUILD WHAT'S NEXT.**
