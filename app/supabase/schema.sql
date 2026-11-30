-- Maturoza: schemat bazy danych Supabase (PostgreSQL + Row Level Security)
-- Wklej i uruchom jednorazowo w Supabase -> SQL Editor

create table if not exists public.curriculum_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text not null check (char_length(item_id) <= 100),
  status text not null check (status in ('todo', 'review', 'done')),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

create table if not exists public.flashcard_reviews (
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id text not null check (char_length(card_id) <= 120),
  custom_front text check (custom_front is null or char_length(custom_front) <= 1000),
  custom_back text check (custom_back is null or char_length(custom_back) <= 4000),
  topic_id text not null check (char_length(topic_id) <= 100),
  fsrs_state jsonb not null,
  due_at timestamptz not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, card_id)
);

create table if not exists public.task_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  task_id text not null check (char_length(task_id) <= 100),
  topic_id text not null check (char_length(topic_id) <= 100),
  user_answer text not null check (char_length(user_answer) <= 5000),
  earned_points int not null check (earned_points >= 0),
  max_points int not null check (max_points > 0),
  created_at timestamptz not null default now(),
  check (earned_points <= max_points)
);

revoke all on public.curriculum_progress, public.flashcard_reviews, public.task_attempts from anon;

create index if not exists idx_flashcard_reviews_user_due
  on public.flashcard_reviews (user_id, due_at);

create index if not exists idx_task_attempts_user_created
  on public.task_attempts (user_id, created_at desc);

alter table public.curriculum_progress enable row level security;
alter table public.flashcard_reviews enable row level security;
alter table public.task_attempts enable row level security;

drop policy if exists "own_curriculum_progress" on public.curriculum_progress;
create policy "own_curriculum_progress" on public.curriculum_progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "own_flashcard_reviews" on public.flashcard_reviews;
create policy "own_flashcard_reviews" on public.flashcard_reviews
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "own_task_attempts" on public.task_attempts;
create policy "own_task_attempts" on public.task_attempts
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create table if not exists public.user_welcome_emails (
  user_id uuid primary key references auth.users(id) on delete cascade,
  sent_at timestamptz not null default now()
);

revoke all on public.user_welcome_emails from anon;
alter table public.user_welcome_emails enable row level security;

drop policy if exists "own_welcome_email" on public.user_welcome_emails;
create policy "own_welcome_email" on public.user_welcome_emails
  for select to authenticated
  using ((select auth.uid()) = user_id);
