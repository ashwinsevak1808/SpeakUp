import { NextResponse } from "next/server";
import { requireUser } from "@/lib/server/guard";

/** Turn daily reminders on (POST, with the browser's push subscription) or off (DELETE) for this device. */
export async function POST(req: Request) {
  const g = await requireUser(); if (g.error) return g.error;
  const b = (await req.json().catch(() => ({}))) as { endpoint?: string; keys?: { p256dh?: string; auth?: string } };
  if (!b.endpoint || !b.keys?.p256dh || !b.keys?.auth) return NextResponse.json({ error: "Missing subscription." }, { status: 400 });
  const { error } = await g.sb.rpc("save_push", { p_endpoint: b.endpoint, p_p256dh: b.keys.p256dh, p_auth: b.keys.auth });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const g = await requireUser(); if (g.error) return g.error;
  const b = (await req.json().catch(() => ({}))) as { endpoint?: string };
  if (!b.endpoint) return NextResponse.json({ error: "Missing endpoint." }, { status: 400 });
  await g.sb.from("push_subscriptions").delete().eq("endpoint", b.endpoint);
  return NextResponse.json({ ok: true });
}
