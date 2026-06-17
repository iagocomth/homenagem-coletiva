-- ============================================================
-- Homenagem Coletiva Express — Schema SQL para Supabase
-- Execute este arquivo no SQL Editor do Supabase
-- ============================================================

-- Extensões
create extension if not exists "uuid-ossp";

-- ============================================================
-- ORDERS
-- ============================================================
create table if not exists orders (
  id                  uuid primary key default uuid_generate_v4(),
  public_id           text not null unique,
  invite_token        text not null unique,
  final_slug          text unique,

  -- Comprador
  buyer_name          text not null,
  buyer_whatsapp      text not null,
  buyer_email         text,

  -- Homenageado
  honoree_name        text not null,
  relationship        text not null,
  occasion            text not null,
  desired_delivery_date date not null,
  selected_plan       text not null,
  tone                text not null,
  notes               text,

  -- Pagamento
  payment_status      text not null default 'pending',
  total_amount        numeric(10,2) not null default 0,
  urgent_delivery     boolean not null default false,

  -- Produção
  production_status   text not null default 'new',

  -- Página final
  final_title         text,
  final_intro         text,
  final_message       text,
  final_template      text not null default 'classico',
  final_published_at  timestamptz,

  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ============================================================
-- CONTRIBUTIONS
-- ============================================================
create table if not exists contributions (
  id                        uuid primary key default uuid_generate_v4(),
  order_id                  uuid not null references orders(id) on delete cascade,

  contributor_name          text not null,
  contributor_relationship  text not null,
  message                   text not null,
  memory                    text,
  quality                   text,

  -- Uploads
  photo_url                 text,
  audio_url                 text,
  video_url                 text,

  consent                   boolean not null default false,
  created_at                timestamptz not null default now()
);

-- ============================================================
-- ORDER EVENTS (log de ações)
-- ============================================================
create table if not exists order_events (
  id          uuid primary key default uuid_generate_v4(),
  order_id    uuid not null references orders(id) on delete cascade,
  event_type  text not null,
  description text not null,
  metadata    jsonb,
  created_at  timestamptz not null default now()
);

-- ============================================================
-- ÍNDICES
-- ============================================================
create index if not exists idx_orders_invite_token    on orders(invite_token);
create index if not exists idx_orders_final_slug      on orders(final_slug);
create index if not exists idx_orders_payment_status  on orders(payment_status);
create index if not exists idx_orders_production_status on orders(production_status);
create index if not exists idx_contributions_order_id on contributions(order_id);
create index if not exists idx_order_events_order_id  on order_events(order_id);

-- ============================================================
-- TRIGGER: updated_at automático
-- ============================================================
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger orders_updated_at
  before update on orders
  for each row execute procedure update_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
alter table orders       enable row level security;
alter table contributions enable row level security;
alter table order_events  enable row level security;

-- Somente a service role (backend) acessa tudo
create policy "service_role_all_orders"
  on orders for all
  using (auth.role() = 'service_role');

create policy "service_role_all_contributions"
  on contributions for all
  using (auth.role() = 'service_role');

create policy "service_role_all_events"
  on order_events for all
  using (auth.role() = 'service_role');

-- ============================================================
-- STORAGE BUCKETS (execute via Dashboard ou API)
-- ============================================================
-- Criar os buckets manualmente no painel Supabase > Storage:
--   contribution-photos  (público, max 10MB, imagens)
--   contribution-audios  (público, max 20MB, áudio)
--   contribution-videos  (público, max 50MB, vídeo)
