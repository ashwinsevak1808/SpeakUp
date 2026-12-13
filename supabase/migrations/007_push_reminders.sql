-- Daily lesson reminders (web push). A student turns reminders on in the app; their phone or computer
-- gives us a "subscription" (an address to send notifications to), saved here. Once a day the reminder
-- job (app/api/cron/reminders) asks due_reminders() who has not studied today and sends each a notification.

create table if not exists public.push_subscriptions (
  endpoint    text primary key,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  p256dh      text not null,
  auth        text not null,
  created_at  timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions (user_id);

alter table public.push_subscriptions enable row level security;
drop policy if exists "push own read" on public.push_subscriptions;
drop policy if exists "push own insert" on public.push_subscriptions;
drop policy if exists "push own update" on public.push_subscriptions;
drop policy if exists "push own delete" on public.push_subscriptions;
create policy "push own read"   on public.push_subscriptions for select to authenticated using (user_id = auth.uid());
create policy "push own insert" on public.push_subscriptions for insert to authenticated with check (user_id = auth.uid());
create policy "push own update" on public.push_subscriptions for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "push own delete" on public.push_subscriptions for delete to authenticated using (user_id = auth.uid());

-- The reminder job has no user session, so it proves itself with the shared secret saved by `npm run db:push`.
create or replace function private.cron_ok(p_secret text) returns boolean
language sql stable security definer set search_path = private as $$
  select coalesce(p_secret, '') <> '' and p_secret = (select value from private.settings where key = 'cron_secret')
$$;
revoke execute on function private.cron_ok(text) from public, anon, authenticated;

-- Everyone with reminders on who has NOT done a lesson today (study days are stored as UTC dates).
create or replace function public.due_reminders(p_secret text)
returns table (endpoint text, p256dh text, auth text, name text, days jsonb)
language plpgsql stable security definer set search_path = public as $$
begin
  if not private.cron_ok(p_secret) then raise exception 'not allowed'; end if;
  return query
    select s.endpoint, s.p256dh, s.auth, p.name, coalesce(d.progress -> 'days', '[]'::jsonb)
    from public.push_subscriptions s
    join public.profiles p on p.id = s.user_id
    left join public.student_data d on d.user_id = s.user_id
    where not coalesce(d.progress -> 'days', '[]'::jsonb) ? to_char(now() at time zone 'utc', 'YYYY-MM-DD');
end $$;

-- Remove addresses the browser says are gone (the student uninstalled the app or blocked notifications).
create or replace function public.drop_push(p_secret text, p_endpoint text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not private.cron_ok(p_secret) then raise exception 'not allowed'; end if;
  delete from public.push_subscriptions where endpoint = p_endpoint;
end $$;

revoke execute on function public.due_reminders(text) from public;
revoke execute on function public.drop_push(text, text) from public;
grant execute on function public.due_reminders(text) to anon, authenticated;
grant execute on function public.drop_push(text, text) to anon, authenticated;

-- Turn reminders on for the signed-in student. If someone else used this device before, it becomes theirs now.
create or replace function public.save_push(p_endpoint text, p_p256dh text, p_auth text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if coalesce(p_endpoint, '') !~ '^https://' or length(p_endpoint) > 1000 then raise exception 'bad endpoint'; end if;
  insert into public.push_subscriptions (endpoint, user_id, p256dh, auth)
  values (p_endpoint, auth.uid(), p_p256dh, p_auth)
  on conflict (endpoint) do update set user_id = auth.uid(), p256dh = excluded.p256dh, auth = excluded.auth, created_at = now();
end $$;
revoke execute on function public.save_push(text, text, text) from public, anon;
grant execute on function public.save_push(text, text, text) to authenticated;
