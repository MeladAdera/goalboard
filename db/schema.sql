-- Letters to send back one year after they were written.
-- The API creates this table by itself on first use (api/_db.ts), so running this file by hand is optional.
CREATE TABLE IF NOT EXISTS letters (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email        text NOT NULL,
  body         text NOT NULL,
  lang         text NOT NULL DEFAULT 'ar',
  created_at   timestamptz NOT NULL DEFAULT now(),
  send_on      date NOT NULL,               -- one year after created_at
  sent_at      timestamptz,                 -- set by the sender in 2027
  delete_token text NOT NULL UNIQUE,        -- shown once to the writer, lets them delete the letter
  ip_hash      text                         -- hashed IP, only for the rate limit
);
CREATE INDEX IF NOT EXISTS letters_due ON letters (send_on) WHERE sent_at IS NULL;
CREATE INDEX IF NOT EXISTS letters_ip ON letters (ip_hash, created_at);
