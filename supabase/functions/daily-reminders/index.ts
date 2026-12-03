// Backpack: daily push reminders.
// Runs once a day (scheduled in Supabase Cron). For every device that turned on notifications,
// it looks at that user's trip and sends at most one reminder per day.
// Secrets needed (Edge Functions → Secrets): VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY.
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const APP_URL = "https://roys2897-prog.github.io/backpack/";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

webpush.setVapidDetails(APP_URL, Deno.env.get("VAPID_PUBLIC_KEY")!, Deno.env.get("VAPID_PRIVATE_KEY")!);
// Newer projects use "sb_secret_..." keys (SUPABASE_SECRET_KEYS); older ones the legacy service_role JWT.
function adminKey(): string {
  try {
    const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    const v = k.default || Object.values(k)[0];
    if (typeof v === "string" && v) return v;
  } catch (_) { /* fall back */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
}
const db = createClient(Deno.env.get("SUPABASE_URL")!, adminKey(), { auth: { persistSession: false } });

// Israel date; good enough for a once-a-day nudge
const todayStr = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jerusalem" });
const dayDiff = (a: string, b: string) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
const ils = (n: number) => "₪" + Math.round(n).toLocaleString("en-US");

type Msg = { title: string; body: string; url: string };

async function reminderFor(userId: string, t: string): Promise<Msg | null> {
  const [{ data: s }, { data: tasks }, { data: docs }, { data: exp }] = await Promise.all([
    db.from("settings").select("data").eq("user_id", userId).maybeSingle(),
    db.from("tasks").select("done").eq("user_id", userId),
    db.from("documents").select("type").eq("user_id", userId),
    db.from("expenses").select("ils,date,cat").eq("user_id", userId),
  ]);
  const S = (s?.data || {}) as Record<string, any>;
  // bookings (flights, hotels, buses…): a reminder the day before, then on the day
  const BK: Record<string, string> = { "טיסה": "✈️", "לינה": "🏨", "אוטובוס / רכבת": "🚌", "פעילות": "🎟️", "השכרת רכב": "🚗" };
  const tm = new Date(Date.parse(t + "T00:00:00Z") + 864e5).toISOString().slice(0, 10);
  const bks = (Array.isArray(S.bookings) ? S.bookings : []).filter((b: any) => b && (b.date === tm || b.date === t))
    .sort((a: any, b: any) => (a.date === tm ? 0 : 1) - (b.date === tm ? 0 : 1) || String(a.time || "").localeCompare(String(b.time || "")));
  if (bks.length) {
    const b = bks[0], when = b.date === tm ? "מחר" : "היום";
    const more = bks.filter((x: any) => x.date === b.date).length - 1;
    return { title: `${when}: ${BK[b.kind] || "📌"} ${b.title}`.slice(0, 80), body: [b.time ? `בשעה ${b.time}` : "", b.ref ? `מספר הזמנה ${b.ref}` : "", b.note || "", more > 0 ? `ועוד ${more} הזמנות` : ""].filter(Boolean).join(" · ") || "הפרטים באפליקציה", url: "#home" };
  }
  // visa countdown: 7, 3 and 1 days before the last day, and on the last day
  const flag = (c: string) => /^[A-Z]{2}$/.test(c) ? String.fromCodePoint(...[...c].map((x) => 127397 + x.charCodeAt(0))) : "";
  for (const [code, v] of Object.entries(S.visas && typeof S.visas === "object" ? S.visas : {}) as [string, any][]) {
    if (!v?.entry || !(+v.days > 0)) continue;
    const end = new Date(Date.parse(v.entry + "T00:00:00Z") + (+v.days - 1) * 864e5).toISOString().slice(0, 10);
    const left = dayDiff(t, end);
    if ([7, 3, 1, 0].includes(left)) return { title: `${flag(code)} ${left === 0 ? "היום היום האחרון בוויזה!" : `הוויזה נגמרת בעוד ${left === 1 ? "יום אחד" : left + " ימים"}`} 🛂`.trim(), body: "תכננו יציאה מהמדינה או הארכת ויזה בזמן.", url: "#home" };
  }
  if (!S.start) return null;
  const hi = S.name ? `${S.name}, ` : "";
  const d = dayDiff(t, S.start);
  const has = (type: string) => (docs || []).some((x: any) => x.type === type);
  const open = (tasks || []).filter((x: any) => !x.done).length;
  const msgs: Msg[] = [];

  if (d === 0) msgs.push({ title: "היום טסים! ✈️", body: `${hi}נסיעה טובה! דרכון, כרטיס, מטען וכסף בכיס.`, url: "#home" });
  if (d === 1) msgs.push({ title: "מחר טסים! 🎒", body: `${hi}עוד בדיקה אחרונה: דרכון, כרטיס טיסה, מטען לטלפון.${open ? ` נשארו ${open} דברים בתרמיל.` : ""}`, url: "#prep" });
  if ([30, 21, 14, 7, 3].includes(d) && !has("ביטוח")) msgs.push({ title: "ביטוח נסיעות 🛡️", body: `עוד ${d} ימים לטיסה. כבר הזמנתם ביטוח?`, url: "#docs" });
  if ([120, 90, 60, 30, 14].includes(d) && !has("דרכון")) msgs.push({ title: "צילום דרכון 🛂", body: "כדאי לשמור צילום של הדרכון בתיק המסמכים של האפליקציה.", url: "#docs" });
  if ([7, 3].includes(d) && !has("טיסה")) msgs.push({ title: "כרטיס הטיסה ✈️", body: "שמרו את כרטיס הטיסה בתיק המסמכים, שיהיה בהישג יד.", url: "#docs" });
  if ([14, 7, 3, 2].includes(d) && open) msgs.push({ title: "התרמיל מחכה 🎒", body: `עוד ${d} ימים ויש עוד ${open} דברים לסדר.`, url: "#prep" });

  const inTrip = d <= 0 && (!S.end || t <= S.end);
  if (inTrip && d < 0) {
    // Fridays: a short summary of the last 7 days
    if (new Date(t + "T12:00:00Z").getUTCDay() === 5 && d <= -3) {
      const from = new Date(Date.parse(t + "T00:00:00Z") - 7 * 864e5).toISOString().slice(0, 10);
      const wk = (exp || []).filter((x: any) => x.date >= from && x.date < t && x.cat !== "טיסות").reduce((a: number, x: any) => a + (+x.ils || 0), 0);
      const pages = (Array.isArray(S.journal) ? S.journal : []).filter((j: any) => j.date >= from && j.date < t).length;
      const newPl = (Array.isArray(S.places) ? S.places : []).filter((p: any) => p.visited && p.date >= from && p.date < t).length;
      return { title: "השבוע שלך בטיול 🌏", body: [`הוצאתם ${ils(wk)}`, pages ? `${pages} דפים ביומן` : "עוד לא כתבתם ביומן השבוע", newPl ? `${newPl} מקומות חדשים` : ""].filter(Boolean).join(" · "), url: "#home" };
    }
    const days = S.end && !S.oneWay ? dayDiff(S.start, S.end) + 1 : 0;
    const flights = (exp || []).filter((x: any) => x.cat === "טיסות").reduce((a: number, x: any) => a + (+x.ils || 0), 0);
    const daily = S.oneWay ? (+S.daily || 0) : S.budget && days ? (S.budget - flights) / days : 0;
    const y = new Date(Date.parse(t + "T00:00:00Z") - 864e5).toISOString().slice(0, 10);
    const spentY = (exp || []).filter((x: any) => x.date === y && x.cat !== "טיסות").reduce((a: number, x: any) => a + (+x.ils || 0), 0);
    if (daily && spentY > daily * 1.1) msgs.push({ title: "תקציב יומי 💸", body: `אתמול יצא ${ils(spentY)}, מעל התקציב היומי (${ils(daily)}). היום אפשר לאזן.`, url: "#spend" });
    const journal = Array.isArray(S.journal) ? S.journal : [];
    if (-d % 3 === 0 && !journal.some((j: any) => j.date >= y)) msgs.push({ title: "יומן המסע 📔", body: "איך היה? כמה מילים ותמונה, וזה נשמר לתמיד.", url: "#journal" });
  }
  return msgs[0] || null;
}

async function send(sub: any, msg: Msg) {
  try {
    await webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      JSON.stringify({ ...msg, url: APP_URL + msg.url }), { TTL: 60 * 60 * 12, urgency: "normal" });
    return true;
  } catch (e: any) {
    if (e?.statusCode === 404 || e?.statusCode === 410) await db.from("push_subs").delete().eq("endpoint", sub.endpoint);
    else console.error("push failed", e?.statusCode, e?.body);
    return false;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const body = await req.json().catch(() => ({}));
  const t = todayStr();

  // Test button in the app: one notification to that one device
  if (typeof body?.test === "string") {
    const { data: sub, error } = await db.from("push_subs").select("*").eq("endpoint", body.test).maybeSingle();
    if (error) console.error("db error", error.message);
    if (!sub) return new Response(JSON.stringify({ ok: false, reason: error ? "db" : "not-found" }), { status: 404, headers: { ...cors, "Content-Type": "application/json" } });
    const ok = await send(sub, { title: "Backpack 🎒", body: "ההתראות עובדות! מעכשיו תקבלו כאן תזכורות לטיול.", url: "#home" });
    return new Response(JSON.stringify({ ok }), { headers: { ...cors, "Content-Type": "application/json" } });
  }

  // Family share page: read-only route + journal. Never money, documents or emergency details.
  if (typeof body?.share === "string") {
    const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
    const tok = body.share;
    if (!/^[A-Za-z0-9_-]{20,64}$/.test(tok)) return json({ ok: false }, 404);
    const { data: row, error } = await db.from("settings").select("data,updated_at").filter("data->>shareToken", "eq", tok).limit(1).maybeSingle();
    if (error) console.error("db error", error.message);
    if (!row) return json({ ok: false }, 404);
    const S = (row.data || {}) as Record<string, any>;
    const journal = (Array.isArray(S.journal) ? S.journal : []).slice()
      .sort((a: any, b: any) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 60);
    const pics = (j: any): string[] => (Array.isArray(j.photos) && j.photos.length ? j.photos : j.photo ? [j.photo] : []).filter((p: unknown) => typeof p === "string" && p);
    const paths = journal.flatMap(pics);
    const urls = new Map<string, string>();
    if (paths.length) {
      const { data: su, error: se } = await db.storage.from("docs").createSignedUrls(paths, 3600);
      if (se) console.error("sign error", se.message);
      for (const x of su || []) if (x.signedUrl && x.path) urls.set(x.path, x.signedUrl);
    }
    return json({
      ok: true, name: S.name || "", route: S.route || "", start: S.start || "", end: S.oneWay ? "" : (S.end || ""), oneWay: !!S.oneWay,
      places: (Array.isArray(S.places) ? S.places : []).map((p: any) => ({ name: p.name || "", country: p.country || "", visited: !!p.visited, date: p.date || "" })),
      journal: journal.map((j: any) => ({ date: j.date || "", place: j.place || "", text: j.text || "", photos: pics(j).map((p) => urls.get(p) || "").filter(Boolean) })),
    });
  }

  // Daily run: each device gets at most one reminder per day (safe to call more than once)
  const { data: subs, error: subsErr } = await db.from("push_subs").select("*").or(`last_sent.is.null,last_sent.lt.${t}`);
  if (subsErr) {
    console.error("db error", subsErr.message);
    return new Response(JSON.stringify({ ok: false, reason: "db" }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
  }
  const byUser = new Map<string, any[]>();
  for (const s of subs || []) byUser.set(s.user_id, [...(byUser.get(s.user_id) || []), s]);
  let sent = 0;
  for (const [userId, list] of byUser) {
    const msg = await reminderFor(userId, t);
    if (!msg) continue;
    for (const s of list) if (await send(s, msg)) { sent++; await db.from("push_subs").update({ last_sent: t }).eq("endpoint", s.endpoint); }
  }
  return new Response(JSON.stringify({ ok: true, sent }), { headers: { ...cors, "Content-Type": "application/json" } });
});
