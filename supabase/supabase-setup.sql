-- supabase-setup.sql
-- PlanX database setup (Week 13 pattern). Run this once in the Supabase SQL Editor.
-- Creates the tasks and transcripts tables, gives logged-in users access, turns on Row Level Security,
-- and adds policies so every user can only see and change their own rows.
-- Safe to run again: it uses "if not exists" and drops policies before making them.

-- ============ Tables ============

-- Tasks and events (kind = 'event' shows as a meeting on the schedule)
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  notes text,
  category text not null default 'other' check (category in ('school', 'work', 'personal', 'health', 'other')),
  kind text not null default 'task' check (kind in ('task', 'event')),
  due_at timestamptz,
  has_time boolean not null default false,
  done boolean not null default false,
  source text not null default 'manual' check (source in ('manual', 'voice')),
  created_at timestamptz not null default now()
);

-- Notes from the Record screen (speech to text, or typed)
create table if not exists public.transcripts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  text text not null check (char_length(text) between 1 and 10000),
  created_at timestamptz not null default now()
);

-- Faster loading of one user's rows
create index if not exists tasks_user_due_idx on public.tasks (user_id, due_at);
create index if not exists transcripts_user_created_idx on public.transcripts (user_id, created_at desc);

-- ============ Table access for the API ============
-- New Supabase projects do not give the API roles access to new tables automatically.
-- Logged-in users (the "authenticated" role) need these grants. Row Level Security below
-- still limits every user to their own rows. Logged-out users (anon) get nothing.

grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.tasks to authenticated;
grant select, insert, delete on table public.transcripts to authenticated;

-- ============ Row Level Security ============

alter table public.tasks enable row level security;
alter table public.transcripts enable row level security;

drop policy if exists "Users read own tasks" on public.tasks;
drop policy if exists "Users add own tasks" on public.tasks;
drop policy if exists "Users change own tasks" on public.tasks;
drop policy if exists "Users delete own tasks" on public.tasks;

create policy "Users read own tasks" on public.tasks
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users add own tasks" on public.tasks
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users change own tasks" on public.tasks
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users delete own tasks" on public.tasks
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Users read own transcripts" on public.transcripts;
drop policy if exists "Users add own transcripts" on public.transcripts;
drop policy if exists "Users delete own transcripts" on public.transcripts;

create policy "Users read own transcripts" on public.transcripts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users add own transcripts" on public.transcripts
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users delete own transcripts" on public.transcripts
  for delete to authenticated using ((select auth.uid()) = user_id);
