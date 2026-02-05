-- Création du bucket pour l'hébergement si il n'existe pas
insert into storage.buckets (id, name, public)
values ('quizz-hosting', 'quizz-hosting', true)
on conflict (id) do nothing;

-- Configuration des politiques de stockage pour permettre l'upload et la lecture publique
do $$
begin
  if not exists (
    select 1 from pg_policies 
    where tablename = 'objects' and policyname = 'Allow public upload' and schemaname = 'storage'
  ) then
    create policy "Allow public upload" on storage.objects for insert with check (bucket_id = 'quizz-hosting');
  end if;

  if not exists (
    select 1 from pg_policies 
    where tablename = 'objects' and policyname = 'Allow public update' and schemaname = 'storage'
  ) then
    create policy "Allow public update" on storage.objects for update with check (bucket_id = 'quizz-hosting');
  end if;

  if not exists (
    select 1 from pg_policies 
    where tablename = 'objects' and policyname = 'Allow public select' and schemaname = 'storage'
  ) then
    create policy "Allow public select" on storage.objects for select using (bucket_id = 'quizz-hosting');
  end if;
end
$$;
