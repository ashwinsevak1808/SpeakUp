import { NextResponse } from "next/server";
import webpush from "web-push";
import { publicSupabase } from "@/lib/supabase/server";

/**
 * Daily lesson reminder. Supabase pg_cron calls this once a day (migration 008: 13:30 UTC = 7:00 PM India time)
 * with "Authorization: Bearer <CRON_SECRET>". Everyone with reminders on who has not studied today gets one notification.
 * Needs env: CRON_SECRET, NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY (see SETUP-REMINDERS.md).
 */
export const maxDuration = 60;

type Row = { endpoint: string; p256dh: string; auth: string; name: string; days: string[] };

function streak(days: string[]) {
  const set = new Set(days); let n = 0; const d = new Date();
  d.setUTCDate(d.getUTCDate() - 1); // today is not done yet (that's why they get a reminder)
  while (set.has(d.toISOString().slice(0, 10))) { n++; d.setUTCDate(d.getUTCDate() - 1); }
  return n;
}

function message(r: Row) {
  const first = r.name.trim().split(/\s+/)[0] || "there";
  const s = streak(r.days ?? []);
  if (s >= 2) return { title: `Keep your ${s}-day streak going 🔥`, body: `Hi ${first}, one short lesson today keeps it alive.` };
  if (s === 1) return { title: "Day 2 is the hardest. You’ve got this.", body: `Hi ${first}, your next lesson is ready. Tap to start.` };
  return { title: "Your English lesson is ready", body: `Hi ${first}, just one short lesson today. Tap to start.` };
}

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "Not allowed." }, { status: 401 });
  const pub = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY, priv = process.env.VAPID_PRIVATE_KEY;
  if (!pub || !priv) return NextResponse.json({ error: "VAPID keys are not set." }, { status: 500 });
  webpush.setVapidDetails("mailto:support@speakeasyenglish.online", pub, priv);

  const sb = publicSupabase();
  const { data, error } = await sb.rpc("due_reminders", { p_secret: secret });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  let sent = 0, gone = 0, failed = 0;
  const rows = (data ?? []) as Row[];
  // Send in small batches so one slow push service does not hold up everyone.
  for (let i = 0; i < rows.length; i += 50) {
    await Promise.all(rows.slice(i, i + 50).map(async (r) => {
      try {
        await webpush.sendNotification({ endpoint: r.endpoint, keys: { p256dh: r.p256dh, auth: r.auth } }, JSON.stringify({ ...message(r), url: "/learn" }), { TTL: 6 * 3600, urgency: "normal" });
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) { gone++; await sb.rpc("drop_push", { p_secret: secret, p_endpoint: r.endpoint }); } else failed++;
      }
    }));
  }
  return NextResponse.json({ due: rows.length, sent, gone, failed });
}
