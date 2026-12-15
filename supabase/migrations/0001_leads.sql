-- Pedidos de orçamento do website DigitalBoost Studio.
-- A tabela fica fechada (RLS sem políticas): o site só consegue INSERIR
-- através da função submit_lead, e ninguém consegue LER os pedidos com a chave pública.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) <= 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  company text check (company is null or char_length(company) <= 120),
  website_type text not null check (char_length(website_type) <= 80),
  budget text not null check (char_length(budget) <= 40),
  message text not null check (char_length(message) between 20 and 3000),
  source text default 'website',
  user_agent text,
  status text not null default 'novo' check (status in ('novo', 'em contacto', 'proposta enviada', 'ganho', 'perdido', 'arquivado'))
);

alter table public.leads enable row level security;
revoke all on table public.leads from anon, authenticated;

create index if not exists leads_created_at_idx on public.leads (created_at desc);

create or replace function public.submit_lead(
  p_name text,
  p_email text,
  p_company text,
  p_website_type text,
  p_budget text,
  p_message text,
  p_source text default 'website',
  p_user_agent text default null
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_id uuid;
begin
  insert into public.leads (name, email, company, website_type, budget, message, source, user_agent)
  values (
    trim(p_name),
    lower(trim(p_email)),
    nullif(trim(coalesce(p_company, '')), ''),
    p_website_type,
    p_budget,
    trim(p_message),
    left(coalesce(p_source, 'website'), 40),
    left(p_user_agent, 300)
  )
  returning id into new_id;
  return new_id;
end;
$$;

revoke all on function public.submit_lead(text, text, text, text, text, text, text, text) from public;
grant execute on function public.submit_lead(text, text, text, text, text, text, text, text) to anon, authenticated;
