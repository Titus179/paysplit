begin;

-- Create the user profiles table

create table public.profiles (
    id uuid primary key
        references auth.users(id) on delete cascade,

    full_name text not null default '',

    phone_number text,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now()
);

-- Enable database security

alter table public.profiles
enable row level security;

-- Configure explicit access permissions

revoke all on table public.profiles
from public, anon, authenticated;

grant select on table public.profiles
to authenticated;

grant update (full_name, phone_number)
on table public.profiles
to authenticated;

-- Users can only read their own profile

create policy "Users can view their own profile"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);

-- Users can only update their own profile

create policy "Users can update their own profile"
on public.profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

-- Automatically maintain updated_at

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

-- Automatically create a profile after registration

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.profiles (id, full_name)
    values (
        new.id,
        coalesce(new.raw_user_meta_data ->> 'full_name', '')
    );

    return new;
end;
$$;

revoke all on function public.handle_new_user()
from public, anon, authenticated;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

-- Create profiles for any existing authentication users

insert into public.profiles (id, full_name)
select
    id,
    coalesce(raw_user_meta_data ->> 'full_name', '')
from auth.users
on conflict (id) do nothing;

commit;