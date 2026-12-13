-- SAGE: learner progress backup.
-- One row per learner per lesson, plus a small profile (which phone, the
-- introduction's answers). Learners can read only their own rows (row-level
-- security). Nobody writes rows directly: every change goes through
-- sync_progress(), which identifies the learner from their sign-in token
-- (auth.uid()), never from the request, and merges forward only:
--   * a finished lesson stays finished (and keeps its earliest finish time)
--   * between two lessons in progress, the newer checkpoint wins
--   * sending the same progress again changes nothing (no duplicates)
-- delete_my_account() lets a learner remove their account and backup.
-- Nothing personal is stored here: no names, contacts, photos or messages.

create table if not exists public.lesson_progress (
  user_id      uuid        not null references auth.users (id) on delete cascade,
  device       text        not null check (device in ('iphone', 'android')),
  lesson_key   text        not null check (lesson_key ~ '^[A-Za-z0-9-]{1,40}$'),
  status       text        not null check (status in ('started', 'done')),
  step         smallint    not null default 0 check (step between 0 and 7),
  total        smallint    not null default 1 check (total between 1 and 8),
  title        text        not null default '' check (char_length(title) <= 200),
  updated_ms   bigint      not null default 0 check (updated_ms >= 0),
  completed_ms bigint      not null default 0 check (completed_ms >= 0),
  synced_at    timestamptz not null default now(),
  primary key (user_id, device, lesson_key),
  check (step < total)
);

create table if not exists public.learner_profile (
  user_id    uuid        primary key references auth.users (id) on delete cascade,
  profile    jsonb       not null default '{}'::jsonb check (jsonb_typeof(profile) = 'object' and pg_column_size(profile) < 2048),
  updated_ms bigint      not null default 0 check (updated_ms >= 0),
  synced_at  timestamptz not null default now()
);

alter table public.lesson_progress enable row level security;
alter table public.learner_profile enable row level security;

drop policy if exists "Learners read their own lessons" on public.lesson_progress;
create policy "Learners read their own lessons" on public.lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Learners read their own profile" on public.learner_profile;
create policy "Learners read their own profile" on public.learner_profile
  for select to authenticated using ((select auth.uid()) = user_id);

-- Reading is allowed (filtered by the policies above); writing is not.
revoke all on public.lesson_progress from anon, authenticated;
revoke all on public.learner_profile from anon, authenticated;
grant select on public.lesson_progress to authenticated;
grant select on public.learner_profile to authenticated;

create or replace function public.sync_progress(items jsonb, profile jsonb default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  item jsonb;
  v_device text; v_key text; v_status text; v_step int; v_total int; v_title text; v_updated bigint; v_completed bigint;
  clean jsonb; incoming_ms bigint;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  items := coalesce(items, '[]'::jsonb);
  if jsonb_typeof(items) <> 'array' or jsonb_array_length(items) > 400 then
    raise exception 'items must be an array of at most 400 lessons' using errcode = '22023';
  end if;

  for item in select value from jsonb_array_elements(items) loop
    continue when jsonb_typeof(item) <> 'object';
    v_device := item->>'device';
    v_key := item->>'key';
    v_status := item->>'status';
    continue when v_device is null or v_device not in ('iphone', 'android');
    continue when v_key is null or v_key !~ '^[A-Za-z0-9-]{1,40}$';
    continue when v_status is null or v_status not in ('started', 'done');
    v_total := case when jsonb_typeof(item->'total') = 'number' and (item->>'total')::numeric between 1 and 8 then (item->>'total')::numeric::int else 1 end;
    v_step := case when jsonb_typeof(item->'step') = 'number' and (item->>'step')::numeric >= 0 and (item->>'step')::numeric < v_total then (item->>'step')::numeric::int else 0 end;
    v_title := left(coalesce(case when jsonb_typeof(item->'title') = 'string' then item->>'title' end, ''), 200);
    v_updated := case when jsonb_typeof(item->'updatedAt') = 'number' and (item->>'updatedAt')::numeric between 0 and 9007199254740991 then (item->>'updatedAt')::numeric::bigint else 0 end;
    v_completed := case when v_status = 'done' and jsonb_typeof(item->'completedAt') = 'number' and (item->>'completedAt')::numeric between 0 and 9007199254740991 then (item->>'completedAt')::numeric::bigint else 0 end;

    insert into public.lesson_progress as lp (user_id, device, lesson_key, status, step, total, title, updated_ms, completed_ms)
    values (uid, v_device, v_key, v_status, v_step, v_total, v_title, v_updated, v_completed)
    on conflict (user_id, device, lesson_key) do update set
      status = case when lp.status = 'done' or excluded.status = 'done' then 'done' else 'started' end,
      step = case
        when lp.status = 'done' then lp.step
        when excluded.status = 'done' then excluded.step
        when excluded.updated_ms > lp.updated_ms or (excluded.updated_ms = lp.updated_ms and excluded.step > lp.step) then excluded.step
        else lp.step end,
      total = case
        when lp.status = 'done' then lp.total
        when excluded.status = 'done' then excluded.total
        when excluded.updated_ms > lp.updated_ms or (excluded.updated_ms = lp.updated_ms and excluded.step > lp.step) then excluded.total
        else lp.total end,
      title = case when lp.title = '' then excluded.title else lp.title end,
      updated_ms = greatest(lp.updated_ms, excluded.updated_ms),
      completed_ms = case
        when lp.status = 'done' and excluded.status = 'done' then
          case when lp.completed_ms = 0 then excluded.completed_ms when excluded.completed_ms = 0 then lp.completed_ms else least(lp.completed_ms, excluded.completed_ms) end
        when lp.status = 'done' then lp.completed_ms
        when excluded.status = 'done' then excluded.completed_ms
        else 0 end,
      synced_at = now();
  end loop;

  if profile is not null and jsonb_typeof(profile) = 'object' then
    -- Keep only the introduction's answers, each from its allowed set.
    clean := jsonb_strip_nulls(jsonb_build_object(
      'device', case when profile->>'device' in ('iphone', 'android') then profile->'device' end,
      'deviceSource', case when profile->>'deviceSource' in ('detected', 'chosen', 'helped') then profile->'deviceSource' end,
      'comfort', case when profile->>'comfort' in ('calls', 'apps', 'comfortable') then profile->'comfort' end,
      'interest', case when profile->>'interest' in ('everyday', 'photos', 'safety', 'everything') then profile->'interest' end,
      'warmup', case when jsonb_typeof(profile->'warmup') = 'object' and profile->'warmup'->>'id' in ('textsize', 'flashlight', 'scam')
        then jsonb_build_object('id', profile->'warmup'->'id', 'doneAt', case when jsonb_typeof(profile->'warmup'->'doneAt') = 'number' then profile->'warmup'->'doneAt' else '0'::jsonb end) end
    ));
    incoming_ms := case when jsonb_typeof(profile->'updatedAt') = 'number' and (profile->>'updatedAt')::numeric between 0 and 9007199254740991 then (profile->>'updatedAt')::numeric::bigint else 0 end;
    insert into public.learner_profile as p (user_id, profile, updated_ms)
    values (uid, clean, incoming_ms)
    on conflict (user_id) do update set
      -- The newer answers win; anything the newer copy lacks (like a finished warm-up) is kept.
      profile = case when excluded.updated_ms > p.updated_ms then p.profile || excluded.profile else excluded.profile || p.profile end,
      updated_ms = greatest(p.updated_ms, excluded.updated_ms),
      synced_at = now();
  end if;

  return jsonb_build_object(
    'items', coalesce((
      select jsonb_agg(jsonb_build_object('device', device, 'key', lesson_key, 'status', status, 'step', step, 'total', total,
        'title', title, 'updatedAt', updated_ms, 'completedAt', completed_ms) order by device, lesson_key)
      from public.lesson_progress where user_id = uid), '[]'::jsonb),
    'profile', (select p.profile || jsonb_build_object('updatedAt', p.updated_ms) from public.learner_profile p where p.user_id = uid)
  );
end;
$$;

-- Removes the learner's account; their lessons and profile go with it (on delete cascade).
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.sync_progress(jsonb, jsonb) from public, anon;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.sync_progress(jsonb, jsonb) to authenticated;
grant execute on function public.delete_my_account() to authenticated;
