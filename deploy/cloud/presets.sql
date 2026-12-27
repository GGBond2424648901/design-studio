-- Motion Playground 4.0: apply once to existing projects.
create table public.studio_presets (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id uuid not null,
  kind text not null check(kind in ('studio','fx','glass')),
  title text not null check (char_length(btrim(title)) between 1 and 64),
  payload jsonb not null check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=8192),
  version uuid not null,
  updated_at timestamptz not null default now(),
  primary key(user_id,id)
);
alter table public.studio_presets enable row level security;
revoke all on public.studio_presets from anon, public, authenticated;
grant select,delete on public.studio_presets to authenticated;
grant insert (user_id,id,kind,title,payload,version), update (title,payload,version) on public.studio_presets to authenticated;
create policy studio_presets_owner on public.studio_presets for all to authenticated
 using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create function studio_private.touch_preset() returns trigger
 language plpgsql security invoker set search_path='' as $body$
 begin
  if old.version = new.version then raise exception 'New preset version required'; end if;
  new.updated_at := clock_timestamp();
  return new;
 end
$body$;
revoke all on function studio_private.touch_preset() from public,anon,authenticated;
create trigger touch_preset before update on public.studio_presets
 for each row execute function studio_private.touch_preset();
notify pgrst, 'reload schema';
