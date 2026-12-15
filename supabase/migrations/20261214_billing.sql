-- eWolfe 2.34.0 (14.12.2026): membership with Stripe – prepared, NOT switched on.
-- Nothing changes for anybody while billing_config.enforce = false (the default).
-- Apply with the Supabase MCP (apply_migration, name "billing") or paste into the SQL editor.

-- 1) settings: one row. enforce = the main switch. Prices only for the display in the app (Stripe has the real ones).
create table if not exists public.billing_config (
  id int primary key default 1 check (id = 1),
  enforce boolean not null default false,          -- false: everybody may write, nothing is shown
  trial_days int not null default 7,               -- free test time after the account was made (15.12.2026: 7 days for now, later 14 – one update of billing_config)
  launch_at timestamptz,                           -- accounts older than this get their test time from this day on
  founder_limit int not null default 100,          -- founding members (first N)
  founder_cents int not null default 3900,         -- 39 € a year (14.12.2026; guests of the presentation: 29 € through a Stripe promotion code)
  regular_cents int not null default 4900,         -- 49 € a year (decided 14.12.2026)
  grace_days int not null default 3                -- a failed renewal: Stripe tries again, access stays this long
);
insert into public.billing_config (id) values (1) on conflict (id) do nothing;
alter table public.billing_config enable row level security; -- no policy: only through the functions below

-- 2) free access (family, testers, operators' friends) – managed by operators
create table if not exists public.billing_free (
  user_id uuid primary key references auth.users(id) on delete cascade,
  note text,
  free_until timestamptz,                          -- 15.12.2026: optional end (testers); null = for good
  created_at timestamptz not null default now()
);
alter table public.billing_free add column if not exists free_until timestamptz; -- if the table came before 2.36.2
alter table public.billing_free enable row level security; -- no policy
-- 15.12.2026 (decision of the user): every account made before the presentation of 14.12.2026 stays free (family, testers, early users);
-- accounts from 14.12.2026 on (the guests) get the test time. Fixed date, so running this again changes nothing.
insert into public.billing_free (user_id, note)
  select u.id, 'Konto vor dem 14.12.2026 – bleibt frei' from auth.users u where u.created_at < timestamptz '2026-12-14 00:00 Europe/Berlin'
  on conflict (user_id) do nothing;

-- 3) the membership as Stripe reports it (written only by the edge function with the service key)
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  customer_id text unique,
  subscription_id text unique,
  plan text,                                       -- 'founder' | 'regular'
  status text not null default 'none',             -- Stripe: trialing, active, past_due, canceled, … ('none' = only a customer)
  paid_until timestamptz,                          -- end of the paid period
  cancel_at_period_end boolean not null default false,
  founder_ever boolean not null default false,     -- counts against founder_limit once paid; stays true for ever (a founder who comes back pays the founder price again)
  coupon text,                                     -- Stripe coupon once used (e.g. the 29 € for the guests of 14.12.2026): used again when the person comes back
  coupon_off_cents int,                            -- what that coupon takes off a year (for the display in the app)
  updated_at timestamptz not null default now()
);
alter table public.subscriptions add column if not exists coupon text, add column if not exists coupon_off_cents int; -- if the table came before 2.34.2
alter table public.subscriptions enable row level security;
drop policy if exists "own subscription read" on public.subscriptions;
create policy "own subscription read" on public.subscriptions for select using ((select auth.uid()) = user_id);

-- 4) Stripe events already handled (Stripe may send one twice)
create table if not exists public.billing_events (
  id text primary key,
  type text,
  created_at timestamptz not null default now()
);
alter table public.billing_events enable row level security; -- no policy

-- 5) who may write: the heart of the paywall
-- a free access counts until its end (free_until), or for good without one
create or replace function public.ew_free_ok(p_user uuid)
returns boolean language sql stable security definer set search_path to '' as $$
  select exists (select 1 from public.billing_free f where f.user_id = p_user and (f.free_until is null or f.free_until > now()));
$$;
create or replace function public.ew_trial_end(p_user uuid)
returns timestamptz language sql stable security definer set search_path to '' as $$
  select greatest(u.created_at, coalesce(c.launch_at, u.created_at)) + make_interval(days => c.trial_days)
  from auth.users u cross join public.billing_config c where u.id = p_user;
$$;

-- coachees: free while connected to a coach with a valid licence; afterwards 14 more days to decide (14.12.2026).
-- Ended connection: ended_at + 14 days. Coach licence ran out: paid_until + 14 days grace of the coach + 14 days = + 28 days.
create or replace function public.ew_coachee_until(p_user uuid)
returns timestamptz language sql stable security definer set search_path to '' as $$
  select max(case when l.active and c.user_id is not null then coalesce(c.paid_until + interval '28 days', 'infinity'::timestamptz)
                  else coalesce(l.ended_at, l.created_at) + interval '14 days' end)
  from public.coach_links l left join public.coaches c on c.user_id = l.coach_id
  where l.client_id = p_user;
$$;

create or replace function public.ew_has_access(p_user uuid)
returns boolean language sql stable security definer set search_path to '' as $$
  select
    not coalesce((select enforce from public.billing_config where id = 1), false)
    or exists (select 1 from public.app_admins a where a.user_id = p_user)
    or public.ew_free_ok(p_user)
    -- the coach test (promised free): coaches with a valid licence, and their clients while they are connected
    or public.ew_coach_ok(p_user)
    or coalesce(public.ew_coachee_until(p_user) > now(), false)
    or exists (select 1 from public.subscriptions s, public.billing_config c
               where s.user_id = p_user and s.paid_until is not null
                 and s.paid_until + make_interval(days => c.grace_days) > now())
    or coalesce(public.ew_trial_end(p_user) > now(), false);
$$;

-- reading stays allowed (nobody loses their data); only writing needs access.
-- WITH CHECK (not USING) so that a blocked write is an error (42501), not a silent "0 rows" the sync would take for a conflict.
drop policy if exists "own row insert" on public.user_data;
create policy "own row insert" on public.user_data for insert
  with check ((select auth.uid()) = user_id and public.ew_has_access((select auth.uid())));
drop policy if exists "own row update" on public.user_data;
create policy "own row update" on public.user_data for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id and public.ew_has_access((select auth.uid())));

-- 6) what the app shows
create or replace function public.billing_status()
returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare uid uuid := auth.uid(); c public.billing_config; s public.subscriptions; n int;
begin
  if uid is null then raise exception 'not signed in' using errcode = '28000'; end if;
  select * into c from public.billing_config where id = 1;
  select * into s from public.subscriptions where user_id = uid;
  select count(*) into n from public.subscriptions where founder_ever;
  return jsonb_build_object(
    'enforce', c.enforce,
    'access', public.ew_has_access(uid),
    'admin', exists (select 1 from public.app_admins a where a.user_id = uid),
    'free', public.ew_free_ok(uid),
    'free_until', (select f.free_until from public.billing_free f where f.user_id = uid and (f.free_until is null or f.free_until > now())), -- null: for good (or none)
    'coach', public.ew_coach_ok(uid),
    'coachee', exists (select 1 from public.coach_links l where l.client_id = uid and l.active and public.ew_coach_ok(l.coach_id)),
    'coachee_until', (select case when isfinite(x) then x end from (select public.ew_coachee_until(uid) x) q), -- end of the free time as a coachee (null: none or unlimited)
    'trial_end', public.ew_trial_end(uid),
    'trial_days', c.trial_days,
    'status', coalesce(s.status, 'none'),
    'plan', s.plan,
    'paid_until', s.paid_until,
    'cancel_at_period_end', coalesce(s.cancel_at_period_end, false),
    'has_customer', s.customer_id is not null,
    'founder_left', greatest(c.founder_limit - n, 0),
    'founder_ever', coalesce(s.founder_ever, false),          -- once a founding member, always: the founder price again after a break (e.g. a coaching)
    'coupon_off_cents', case when coalesce(s.founder_ever, false) then s.coupon_off_cents end,
    'founder_cents', c.founder_cents,
    'regular_cents', c.regular_cents,
    'grace_days', c.grace_days
  );
end;
$$;
grant execute on function public.billing_status() to authenticated;

-- 7) operators: free access by e-mail, list, main switch
-- 2.36.2: optional last day (p_until, a date: free up to and including that day, Berlin time) and a note
drop function if exists public.admin_billing_free(text, boolean, text);
create or replace function public.admin_billing_free(p_email text, p_on boolean, p_note text default null, p_until date default null)
returns void language plpgsql security definer set search_path to '' as $$
declare uid uuid; fu timestamptz := case when p_until is null then null else ((p_until + 1)::timestamp at time zone 'Europe/Berlin') end;
begin
  if not exists (select 1 from public.app_admins a where a.user_id = auth.uid()) then raise exception 'not_admin'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(p_email));
  if uid is null then raise exception 'no_user'; end if;
  if p_on then insert into public.billing_free (user_id, note, free_until) values (uid, nullif(trim(p_note), ''), fu)
    on conflict (user_id) do update set note = coalesce(excluded.note, public.billing_free.note), free_until = excluded.free_until;
  else delete from public.billing_free where user_id = uid; end if;
end;
$$;
drop function if exists public.admin_billing_list();
create or replace function public.admin_billing_list()
returns table (email text, note text, created_at timestamptz, free_until timestamptz) language sql stable security definer set search_path to '' as $$
  select u.email::text, f.note, f.created_at, f.free_until from public.billing_free f join auth.users u on u.id = f.user_id
  where exists (select 1 from public.app_admins a where a.user_id = auth.uid()) order by f.created_at;
$$;
create or replace function public.admin_billing_switch(p_enforce boolean)
returns void language plpgsql security definer set search_path to '' as $$
begin
  if not exists (select 1 from public.app_admins a where a.user_id = auth.uid()) then raise exception 'not_admin'; end if;
  update public.billing_config set enforce = p_enforce, launch_at = coalesce(launch_at, case when p_enforce then now() end) where id = 1;
end;
$$;
revoke execute on function public.admin_billing_free(text, boolean, text, date), public.admin_billing_list(), public.admin_billing_switch(boolean) from anon;
grant execute on function public.admin_billing_free(text, boolean, text, date), public.admin_billing_list(), public.admin_billing_switch(boolean) to authenticated;
revoke execute on function public.ew_has_access(uuid), public.ew_trial_end(uuid), public.ew_coachee_until(uuid), public.ew_free_ok(uuid) from anon;
