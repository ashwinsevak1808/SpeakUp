-- Daily lesson reminders are triggered by Supabase (pg_cron + pg_net), not Vercel Cron, so they run at the exact minute.
-- Every day at 13:30 UTC (7:00 PM India time) the database calls the website's reminder job, which sends the notifications.
-- The secret is read from private.settings at run time (saved by `npm run db:push`), so it is never stored in this file.
-- To change the time: run this file again with a new schedule (UTC), and update REMINDER_TIME in components/learn/Reminders.tsx.

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

select cron.unschedule(jobid) from cron.job where jobname = 'daily-lesson-reminders';

select cron.schedule(
  'daily-lesson-reminders',
  '30 13 * * *',
  $job$
    select net.http_get(
      url := 'https://speakeasyenglish.online/api/cron/reminders',
      headers := jsonb_build_object('Authorization', 'Bearer ' || (select value from private.settings where key = 'cron_secret')),
      timeout_milliseconds := 60000
    );
  $job$
);
