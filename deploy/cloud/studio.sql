-- Design Studio 9.1. Run on a new Supabase project, once. No credentials.
create schema if not exists studio_private;
revoke all on schema studio_private from public, anon, authenticated;
create table studio_private.owners (github_id text primary key);
create table studio_private.packages (work_id text primary key, payload jsonb not null);
create table public.studio_publications(
 work_id text primary key check(work_id ~ '^[a-zA-Z0-9_-]{1,180}$'),
 available text not null check(available in ('live','reel','scroll','reference')),
 state text not null default 'published' check(state in ('published','reference','hidden')),
 downloadable boolean not null default false,
 updated_at timestamptz not null default now());
alter table public.studio_publications enable row level security;
revoke all on public.studio_publications from public,anon,authenticated;
grant select on public.studio_publications to anon,authenticated;
create policy read_manifest on public.studio_publications for select using(true);
create table public.studio_members (
 user_id uuid primary key default auth.uid() references auth.users on delete cascade,
 display_name text check(char_length(display_name)<=60),
 bio text check(char_length(bio)<=300),
 lang text check(lang in ('zh','en')),
 updated_at timestamptz default now());
create table public.studio_saves (
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 work_id text not null references public.studio_publications(work_id) on delete cascade,
 board text not null default '' check(char_length(board)<=60),
 saved_at timestamptz not null default now(),
 primary key(user_id,work_id,board));
create table public.studio_history(
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 work_id text not null references public.studio_publications(work_id) on delete cascade,
 kind text not null check(kind in ('view','download')),
 last_at timestamptz not null default now(),
 primary key(user_id,work_id,kind));
do $$ declare t text; begin
 foreach t in array array['studio_members','studio_saves','studio_history'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from public,anon,authenticated',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy only_my_data on public.%I for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id)',t);
 end loop;
end $$;
create index saves_work on public.studio_saves(work_id);
create index history_work on public.studio_history(work_id);
create table studio_private.audit(
 id bigint generated always as identity primary key, actor uuid, work_id text not null,
 old_state text, new_state text, reason text, changed_at timestamptz default now());
-- Keep privileged helpers outside the Data API. Expose only the public invoker functions.
create schema if not exists studio_rpc;
revoke all on schema studio_rpc from public,anon,authenticated;
grant usage on schema studio_rpc to authenticated;
create or replace function studio_rpc.studio_is_admin() returns boolean
language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and exists(select 1 from auth.identities i join studio_private.owners o
 on i.provider_id=o.github_id where i.user_id=auth.uid() and i.provider='github')
$$;
create or replace function studio_rpc.studio_review(item text,decision text,note text) returns void
language plpgsql security definer set search_path='' as $$
declare old text;
begin
 if not studio_rpc.studio_is_admin() then raise exception 'Forbidden' using errcode='42501';end if;
 if length(trim(coalesce(note,''))) not between 2 and 400 then raise exception 'Review note required';end if;
 select state into strict old from public.studio_publications where work_id=item for update;
 update public.studio_publications set state=decision,updated_at=now() where work_id=item;
 insert into studio_private.audit(actor,work_id,old_state,new_state,reason) values(auth.uid(),item,old,decision,note);
end $$;
create or replace function studio_rpc.studio_reviews() returns jsonb
language plpgsql security definer set search_path='' as $$
begin
 if not studio_rpc.studio_is_admin() then raise exception 'Forbidden' using errcode='42501';end if;
 return (select coalesce(jsonb_agg(r),'[]'::jsonb) from (select work_id,old_state,new_state,reason,changed_at from studio_private.audit order by id desc limit 80) r);
end $$;
create or replace function studio_rpc.studio_download(item text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare result jsonb;
begin
 if auth.uid() is null then raise exception 'Sign in required' using errcode='42501'; end if;
 select p.payload into result from studio_private.packages p join public.studio_publications m using(work_id)
 where p.work_id=item and m.state='published' and m.downloadable and m.available<>'reference';
 if result is null then raise exception 'Unavailable' using errcode='42501'; end if;
 insert into public.studio_history(user_id,work_id,kind) values(auth.uid(),item,'download')
 on conflict(user_id,work_id,kind) do update set last_at=now();
 return result;
end $$;
revoke all on all functions in schema studio_rpc from public,anon,authenticated;
grant execute on function studio_rpc.studio_is_admin(), studio_rpc.studio_review(text,text,text),studio_rpc.studio_reviews(),studio_rpc.studio_download(text) to authenticated;

create or replace function public.studio_is_admin() returns boolean
language sql stable security invoker set search_path='' as $$ select studio_rpc.studio_is_admin() $$;
create or replace function public.studio_review(item text,decision text,note text) returns void
language sql security invoker set search_path='' as $$ select studio_rpc.studio_review($1,$2,$3) $$;
create or replace function public.studio_reviews() returns jsonb
language sql security invoker set search_path='' as $$ select studio_rpc.studio_reviews() $$;
create or replace function public.studio_download(item text) returns jsonb
language sql security invoker set search_path='' as $$ select studio_rpc.studio_download($1) $$;
revoke execute on function public.studio_is_admin(), public.studio_review(text,text,text),public.studio_reviews(),public.studio_download(text) from public,anon;
grant execute on function public.studio_is_admin(), public.studio_review(text,text,text),public.studio_reviews(),public.studio_download(text) to authenticated;
-- Workshop 9.1. One private document per account. PostgREST writes use a revision precondition.
create table public.studio_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1,
  updated_at timestamptz not null default now(),
  payload jsonb not null,
  constraint studio_workspace_shape check (
    jsonb_typeof(payload)='object' and payload ?& array['d','history']
    and jsonb_typeof(payload->'d')='object'
    and (payload->'d') ?& array['refs','name','type','theme','layout','rules','answers','ratings','notes']
    and jsonb_typeof(payload->'history')='array'
    and jsonb_typeof(payload->'d'->'refs')='array'
    and jsonb_array_length(payload->'d'->'refs')<=9
    and octet_length(payload::text)<=3145728
  )
);
alter table public.studio_workspaces enable row level security;
revoke all on public.studio_workspaces from public, anon, authenticated;
grant select, insert(user_id, payload), update(payload) on public.studio_workspaces to authenticated;
create policy studio_workspace_read on public.studio_workspaces for select to authenticated
 using ((select auth.uid())=user_id);
create policy studio_workspace_insert on public.studio_workspaces for insert to authenticated
 with check ((select auth.uid())=user_id);
create policy studio_workspace_update on public.studio_workspaces for update to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create function studio_private.advance_workspace() returns trigger
 language plpgsql security invoker set search_path='' as $
 begin
   new.revision := old.revision + 1;
   new.updated_at := now();
   return new;
 end $;
revoke all on function studio_private.advance_workspace() from public, anon, authenticated;
create trigger advance_workspace before update on public.studio_workspaces
 for each row execute function studio_private.advance_workspace();
notify pgrst,'reload schema';
