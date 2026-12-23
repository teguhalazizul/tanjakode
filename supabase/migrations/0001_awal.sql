-- Tanjakode website: tabel konten, kotak masuk, akses admin, dan penyimpanan gambar.

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

-- Hanya akun yang tercatat di sini yang bisa mengelola website.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

create policy "admin melihat dirinya" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

create table public.settings (
  id smallint primary key default 1 check (id = 1),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  group_name text not null check (length(group_name) between 1 and 80),
  title text not null check (length(title) between 1 and 120),
  description text not null default '' check (length(description) <= 400),
  sort int not null default 0,
  published boolean not null default true
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(title) between 1 and 120),
  platform text not null default 'Web' check (length(platform) <= 40),
  client_label text not null default '' check (length(client_label) <= 120),
  need text not null default '' check (length(need) <= 600),
  points text[] not null default '{}',
  images text[] not null default '{}',
  sort int not null default 0,
  published boolean not null default true
);

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 1 and 120),
  logo text not null default '',
  background text not null default 'light' check (background in ('light', 'dark')),
  url text not null default '' check (url = '' or url ~ '^https?://'),
  sort int not null default 0,
  published boolean not null default true
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null check (length(question) between 1 and 200),
  answer text not null default '' check (length(answer) <= 1200),
  sort int not null default 0,
  published boolean not null default true
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 2 and 100),
  contact text not null check (length(btrim(contact)) between 5 and 120),
  service text not null default '' check (length(service) <= 120),
  message text not null check (length(btrim(message)) between 5 and 3000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index messages_created_at_idx on public.messages (created_at desc);

-- Rem darurat kalau formulir dibanjiri spam: maksimal 60 pesan per jam.
create function private.limit_messages() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.is_read := false;
  new.created_at := now();
  if (select count(*) from public.messages where created_at > now() - interval '1 hour') >= 60 then
    raise exception 'Terlalu banyak pesan. Coba lagi nanti.' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function private.limit_messages() from public;
create trigger limit_messages before insert on public.messages
  for each row execute function private.limit_messages();

alter table public.settings enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.clients  enable row level security;
alter table public.faqs     enable row level security;
alter table public.messages enable row level security;

-- Hak tabel: selalu eksplisit, lalu dipersempit lagi oleh kebijakan di bawah.
revoke all on public.admins, public.settings, public.services, public.projects,
              public.clients, public.faqs, public.messages from anon, authenticated;
grant select on public.settings, public.services, public.projects, public.clients, public.faqs to anon, authenticated;
grant select on public.admins to authenticated;
grant update on public.settings to authenticated;
grant insert, update, delete on public.services, public.projects, public.clients, public.faqs to authenticated;
grant insert (name, contact, service, message) on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;
grant update (is_read) on public.messages to authenticated;

create policy "publik membaca" on public.settings for select to anon, authenticated using (true);
create policy "admin mengubah" on public.settings for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

do $$
declare t text;
begin
  foreach t in array array['services', 'projects', 'clients', 'faqs'] loop
    execute format('create policy "publik membaca yang tayang" on public.%I for select to anon, authenticated using (published or (select private.is_admin()))', t);
    execute format('create policy "admin menambah" on public.%I for insert to authenticated with check ((select private.is_admin()))', t);
    execute format('create policy "admin mengubah" on public.%I for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()))', t);
    execute format('create policy "admin menghapus" on public.%I for delete to authenticated using ((select private.is_admin()))', t);
  end loop;
end $$;

create policy "siapa saja mengirim pesan" on public.messages for insert to anon, authenticated with check (true);
create policy "admin membaca pesan" on public.messages for select to authenticated using ((select private.is_admin()));
create policy "admin menandai pesan" on public.messages for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin menghapus pesan" on public.messages for delete to authenticated using ((select private.is_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 4194304, array['image/webp', 'image/png', 'image/jpeg'])
on conflict (id) do nothing;

create policy "admin melihat media" on storage.objects for select to authenticated
  using (bucket_id = 'media' and (select private.is_admin()));
create policy "admin mengunggah media" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select private.is_admin()));
create policy "admin menghapus media" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select private.is_admin()));
