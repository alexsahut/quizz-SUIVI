create table if not exists quiz_results (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  email text,
  score numeric,
  total_questions numeric,
  level_name text,
  level_id text,
  answers jsonb
);

-- Autorise les insertions publiques (pour le quiz)
alter table quiz_results enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies 
    where tablename = 'quiz_results' and policyname = 'Allow public insert'
  ) then
    create policy "Allow public insert" on quiz_results for insert with check (true);
  end if;

  if not exists (
    select 1 from pg_policies 
    where tablename = 'quiz_results' and policyname = 'Allow public read'
  ) then
    create policy "Allow public read" on quiz_results for select using (true);
  end if;
end
$$;
