// Shared database helpers for the API routes (files starting with "_" are not routes on Vercel).
import { neon } from "@neondatabase/serverless";
import { createHash } from "node:crypto";

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
export const sql = url ? neon(url) : null;

let ready: Promise<unknown> | null = null;
/** Create the table once per server start (same as db/schema.sql). */
export function ensureSchema() {
  if (!sql) throw new Error("DATABASE_URL is not set");
  ready ||= (async () => {
    await sql`CREATE TABLE IF NOT EXISTS letters (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text NOT NULL, body text NOT NULL,
      lang text NOT NULL DEFAULT 'ar', created_at timestamptz NOT NULL DEFAULT now(), send_on date NOT NULL,
      sent_at timestamptz, delete_token text NOT NULL UNIQUE, ip_hash text)`;
    await sql`CREATE INDEX IF NOT EXISTS letters_due ON letters (send_on) WHERE sent_at IS NULL`;
    await sql`CREATE INDEX IF NOT EXISTS letters_ip ON letters (ip_hash, created_at)`;
  })().catch((e) => { ready = null; throw e; });
  return ready;
}

/** Visitor IP, hashed so we never store the IP itself. */
export function ipHash(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "?";
  return createHash("sha256").update("wish-room:" + ip).digest("hex").slice(0, 32);
}

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
