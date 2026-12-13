# Daily lesson reminders

Students turn reminders on in the app (dashboard card, or Settings > Learning > Reminders).
Every day at **7:00 PM India time** everyone with reminders on who has **not** done a lesson
that day gets one notification. Tapping it opens their dashboard.

- **Android / computer (Chrome, Edge):** works straight from the browser.
- **iPhone (iOS 16.4+):** only after *Share > Add to Home Screen*, then opening SpeakEasy from the Home Screen.
  The dashboard card shows these steps on iPhone.

## One-time setup

1. `.env.local` already has `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` and `CRON_SECRET`.
   Add the same three to Vercel (Project > Settings > Environment Variables, Production).
   Never change the VAPID keys later: every student would have to turn reminders on again.
2. `npm run db:migrate` (creates the reminders table, migration 007).
3. `npm run db:push` (saves CRON_SECRET in the database so the reminder job may read who to remind).
4. Deploy. Supabase triggers the job (migration 008: `30 13 * * *` = 13:30 UTC = 7:00 PM IST, exact minute, free).

## Change the time
Change the schedule in `supabase/migrations/008_reminder_schedule.sql` (UTC), run that SQL again in Supabase, and update `REMINDER_TIME` in `components/learn/Reminders.tsx`.
See recent runs: `select * from cron.job_run_details order by start_time desc limit 5;`

## Test it
Turn reminders on, then (without doing a lesson today) run:
`curl -H "Authorization: Bearer $CRON_SECRET" https://speakeasyenglish.online/api/cron/reminders`
It answers with how many were due and sent.
