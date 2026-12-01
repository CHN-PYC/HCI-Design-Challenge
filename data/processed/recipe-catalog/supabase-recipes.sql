-- NutriPal recipe table for Supabase (PostgreSQL)
-- Seed rows come from src/data/recipe-catalog.json; do not commit credentials.

create table if not exists public.recipes (
  id text primary key,
  doc jsonb not null,
  search_text text not null,
  created_at timestamptz not null default now()
);

alter table public.recipes enable row level security;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'recipes'
      and policyname = 'Public read recipes'
  ) then
    create policy "Public read recipes"
      on public.recipes
      for select
      using (true);
  end if;
end $$;

revoke insert, update, delete on public.recipes from anon, authenticated;
grant select on public.recipes to anon, authenticated;
