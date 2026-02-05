-- Assure que le bucket est public au niveau de la table buckets
update storage.buckets
set public = true
where id = 'quizz-hosting';

-- Politiques pour storage.buckets (permet au Storage API de "voir" le bucket publiquement)
do $$
begin
  if not exists (
    select 1 from pg_policies 
    where tablename = 'buckets' and policyname = 'Public Access to Buckets' and schemaname = 'storage'
  ) then
    create policy "Public Access to Buckets" on storage.buckets for select using (public = true);
  end if;
end
$$;

-- Politiques pour storage.objects (permet au Storage API de servir les fichiers)
do $$
begin
  if not exists (
    select 1 from pg_policies 
    where tablename = 'objects' and policyname = 'Public Access to Objects' and schemaname = 'storage'
  ) then
    create policy "Public Access to Objects" on storage.objects for select using (bucket_id = 'quizz-hosting');
  end if;
end
$$;
