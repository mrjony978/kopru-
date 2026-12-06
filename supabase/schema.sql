-- Supabase loyihasida: SQL Editor -> New query -> shu matnni qo'yib RUN bosing.
-- Bir marta ishga tushirish kifoya.

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "own progress select" on public.progress;
create policy "own progress select" on public.progress
  for select using (auth.uid() = user_id);

drop policy if exists "own progress insert" on public.progress;
create policy "own progress insert" on public.progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "own progress update" on public.progress;
create policy "own progress update" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
