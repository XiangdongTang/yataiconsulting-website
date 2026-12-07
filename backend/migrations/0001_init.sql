-- YATAI CONSULTING V2.0 — inquiry management database (Cloudflare D1 / SQLite)
-- Apply with: npx wrangler d1 migrations apply yatai-inquiries --remote

PRAGMA foreign_keys = ON;

-- One row per business inquiry submitted from the website.
CREATE TABLE inquiries (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  ref           TEXT    NOT NULL UNIQUE,            -- public inquiry number, e.g. YC-20261206-7KQ4M2
  created_at    TEXT    NOT NULL,                   -- ISO 8601 UTC
  updated_at    TEXT    NOT NULL,
  name          TEXT    NOT NULL,
  company       TEXT    NOT NULL DEFAULT '',
  country       TEXT    NOT NULL,
  email         TEXT    NOT NULL,
  whatsapp      TEXT    NOT NULL DEFAULT '',
  category      TEXT    NOT NULL,                   -- business category chosen on the form
  message       TEXT    NOT NULL,
  source_page   TEXT    NOT NULL DEFAULT '',        -- path of the page the form was sent from
  consent_at    TEXT    NOT NULL,                   -- when the visitor accepted the privacy notice
  status        TEXT    NOT NULL DEFAULT 'New'
                CHECK (status IN ('New','Contacted','In Progress','Completed','Closed')),
  ip_hash       TEXT    NOT NULL DEFAULT '',        -- salted SHA-256 of the IP (raw IP is never stored)
  notify_status TEXT    NOT NULL DEFAULT 'pending'  -- pending | sent | failed | disabled
);

CREATE INDEX idx_inquiries_created  ON inquiries (created_at DESC);
CREATE INDEX idx_inquiries_status   ON inquiries (status);
CREATE INDEX idx_inquiries_category ON inquiries (category);

-- Follow-up history: notes and status changes, newest last. Never edited, only appended.
CREATE TABLE inquiry_activity (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  inquiry_id  INTEGER NOT NULL REFERENCES inquiries (id) ON DELETE CASCADE,
  created_at  TEXT    NOT NULL,
  actor       TEXT    NOT NULL,                     -- GitHub login of the admin, or 'website'
  kind        TEXT    NOT NULL CHECK (kind IN ('created','note','status')),
  from_status TEXT,
  to_status   TEXT,
  note        TEXT
);

CREATE INDEX idx_activity_inquiry ON inquiry_activity (inquiry_id, id);

-- Admin audit log: sign-ins, exports, deletions.
CREATE TABLE audit_log (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  actor      TEXT NOT NULL,
  action     TEXT NOT NULL,
  detail     TEXT NOT NULL DEFAULT ''
);

-- Admin sessions. Only the SHA-256 of the session token is stored.
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  login      TEXT NOT NULL,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);

-- Fixed-window rate limiting for the public form.
CREATE TABLE rate_limits (
  bucket       TEXT    PRIMARY KEY,                 -- e.g. "ip:<hash>:10m:<window>"
  count        INTEGER NOT NULL,
  expires_at   INTEGER NOT NULL                     -- unix seconds
);
