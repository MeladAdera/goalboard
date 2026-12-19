// POST /api/letter  { email, body, lang, hp, replace? }  →  { ok: true, del: "<token>" }
// Saves a letter to send back one year later. `replace` = delete token of this visitor's earlier letter (re-sealing replaces it). Never logs the letter or the email.
import { randomBytes } from "node:crypto";
import { ensureSchema, ipHash, json, sql } from "./_db";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const MAX_BODY = 5000, PER_HOUR = 5;

export async function POST(req: Request) {
  let d: any;
  try { d = await req.json(); } catch { return json({ ok: false, err: "bad" }, 400); }
  // honeypot: a hidden field people never fill; bots do. Pretend it worked.
  if (d?.hp) return json({ ok: true, del: "" });
  const email = String(d?.email || "").trim().toLowerCase(), body = String(d?.body || "").trim();
  const lang = d?.lang === "en" ? "en" : "ar";
  if (!EMAIL.test(email) || email.length > 254) return json({ ok: false, err: "email" }, 400);
  if (!body || body.length > MAX_BODY) return json({ ok: false, err: "body" }, 400);
  if (!sql) return json({ ok: false, err: "server" }, 503);
  try {
    await ensureSchema();
    const ip = ipHash(req);
    const [{ n }] = (await sql`SELECT count(*)::int AS n FROM letters WHERE ip_hash = ${ip} AND created_at > now() - interval '1 hour'`) as any[];
    if (n >= PER_HOUR) return json({ ok: false, err: "slow" }, 429);
    const del = randomBytes(18).toString("base64url");
    await sql`INSERT INTO letters (email, body, lang, send_on, delete_token, ip_hash)
              VALUES (${email}, ${body}, ${lang}, (now() + interval '1 year')::date, ${del}, ${ip})`;
    const old = String(d?.replace || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
    if (old) await sql`DELETE FROM letters WHERE delete_token = ${old} AND sent_at IS NULL`;
    return json({ ok: true, del });
  } catch (e: any) {
    console.error("letter save failed:", e?.code || e?.name || "error");
    return json({ ok: false, err: "server" }, 500);
  }
}
