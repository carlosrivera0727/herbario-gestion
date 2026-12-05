create table if not exists public.herbario_store_data (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  products jsonb not null default '[]'::jsonb,
  sales jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.herbario_store_data enable row level security;

revoke all on public.herbario_store_data from anon;
grant select, insert, update on public.herbario_store_data to authenticated;

drop policy if exists "Users can read their Herbario data" on public.herbario_store_data;
create policy "Users can read their Herbario data"
  on public.herbario_store_data for select to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "Users can create their Herbario data" on public.herbario_store_data;
create policy "Users can create their Herbario data"
  on public.herbario_store_data for insert to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Users can update their Herbario data" on public.herbario_store_data;
create policy "Users can update their Herbario data"
  on public.herbario_store_data for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
