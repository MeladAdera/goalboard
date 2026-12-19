// GET  /api/letter-delete?t=<token>  → small page with a "Delete my letter" button
// POST /api/letter-delete  (form t=<token>) → deletes the letter
// Deleting needs a button press so link previews / prefetchers can't delete by just opening the link.
import { ensureSchema, sql } from "./_db";

const page = (title: string, inner: string, status = 200) => new Response(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#120b07;color:#e9d6b8;font:17px/1.6 system-ui,sans-serif;text-align:center;padding:24px}
button{min-height:48px;padding:0 26px;border:0;border-radius:999px;background:#f6c57f;color:#2b1e15;font:700 17px system-ui;cursor:pointer}a{color:#f6c57f}</style></head>
<body><main>${inner}</main></body></html>`, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });

const clean = (t: unknown) => String(t || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);

export function GET(req: Request) {
  const t = clean(new URL(req.url).searchParams.get("t"));
  if (!t) return page("Wish Room", `<p>الرابط ناقص · Link is incomplete</p>`, 400);
  return page("احذف رسالتك · Delete your letter", `<h1>احذف رسالتك؟</h1><p>Delete your letter? This can't be undone.</p>
<form method="post"><input type="hidden" name="t" value="${t}"><button>احذفها · Delete it</button></form><p><a href="/">رجوع · Back</a></p>`);
}

export async function POST(req: Request) {
  let t = "";
  try { t = clean((await req.formData()).get("t")); } catch {}
  if (!t || !sql) return page("Wish Room", `<p>ما زبط · Something went wrong</p>`, 400);
  try {
    await ensureSchema();
    const rows = (await sql`DELETE FROM letters WHERE delete_token = ${t} RETURNING id`) as any[];
    return page("Wish Room", rows.length
      ? `<h1>انحذفت رسالتك</h1><p>Your letter is deleted. We kept nothing.</p><p><a href="/">رجوع · Back</a></p>`
      : `<p>ما لقينا رسالة بهالرابط (يمكن انحذفت قبل).</p><p>No letter found for this link (maybe already deleted).</p>`);
  } catch {
    return page("Wish Room", `<p>ما زبط، جرّب بعد شوي · Something went wrong, try again later</p>`, 500);
  }
}
