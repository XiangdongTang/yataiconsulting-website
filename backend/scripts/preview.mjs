// Local preview of the Inquiry Desk with clearly marked DEMO data (no Cloudflare account needed).
// Usage: node scripts/preview.mjs  -> http://localhost:8787/admin/  (prints a session cookie to use)
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { Miniflare } from 'miniflare';

const PORT = 8787;
const ORIGIN = `http://localhost:${PORT}`;
const bundle = await build({ entryPoints: [new URL('../src/index.js', import.meta.url).pathname], bundle: true, format: 'esm', write: false, platform: 'neutral', tsconfigRaw: '{}' });
const mf = new Miniflare({
  modules: true, script: bundle.outputFiles[0].text, compatibilityDate: '2026-08-01', port: PORT,
  d1Databases: { DB: 'preview-db' },
  bindings: { PUBLIC_ORIGIN: ORIGIN, CMS_URL: 'https://yataiconsulting.com/admin/', ADMIN_GITHUB_LOGINS: 'XiangdongTang', ALLOWED_ORIGINS: ORIGIN, INQUIRY_CATEGORIES: '[]' },
});
await mf.ready;
const db = await mf.getD1Database('DB');
for (const s of readFileSync(new URL('../migrations/0001_init.sql', import.meta.url), 'utf8').replace(/--.*$/gm, '').split(';').map((x) => x.trim()).filter(Boolean)) await db.prepare(s).run();

const demo = [
  ['YC-20261206-7KQ4M2', 'New', 'DEMO Client A', 'Demo Manufacturing Co.', 'Vietnam', 'Global Business Environment & Policy Risk'],
  ['YC-20261205-H3RT9W', 'Contacted', 'DEMO Client B', 'Demo Trading Ltd.', 'China', 'China–Vietnam Market Entry & Company Setup'],
  ['YC-20261204-P8XN2C', 'In Progress', 'DEMO Client C', '', 'Singapore', 'New Energy & Industrial Transformation'],
  ['YC-20261202-5VB7KD', 'Completed', 'DEMO Client D', 'Demo Logistics', 'Malaysia', 'International Trade & Investment Intelligence'],
  ['YC-20261128-Z4QM6E', 'Closed', 'DEMO Client E', 'Demo Energy', 'Thailand', 'Environment, Climate & Sustainability'],
];
let day = 0;
for (const [ref, status, name, company, country, category] of demo) {
  const at = new Date(Date.UTC(2026, 11, 6 - day, 8, 30)).toISOString(); day += 2;
  await db.prepare(`INSERT INTO inquiries (ref, created_at, updated_at, name, company, country, email, whatsapp, category, message, source_page, consent_at, status, notify_status)
    VALUES (?1, ?2, ?2, ?3, ?4, ?5, ?6, '+84 90 000 0000', ?7, ?8, '/contact/', ?2, ?9, 'disabled')`)
    .bind(ref, at, name, company, country, `demo${day}@example.com`, category, 'DEMO DATA – sample message for the preview only.\nWe are planning to expand production and need an assessment of policy and market risks.', status).run();
  await db.prepare(`INSERT INTO inquiry_activity (inquiry_id, created_at, actor, kind, to_status) SELECT id, ?2, 'website', 'created', 'New' FROM inquiries WHERE ref = ?1`).bind(ref, at).run();
}
await db.prepare(`INSERT INTO inquiry_activity (inquiry_id, created_at, actor, kind, from_status, to_status) SELECT id, '2026-12-05T10:00:00Z', 'XiangdongTang', 'status', 'New', 'Contacted' FROM inquiries WHERE ref='YC-20261205-H3RT9W'`).run();
await db.prepare(`INSERT INTO inquiry_activity (inquiry_id, created_at, actor, kind, note) SELECT id, '2026-12-05T10:05:00Z', 'XiangdongTang', 'note', 'DEMO note: called the client, sending a proposal on Monday.' FROM inquiries WHERE ref='YC-20261205-H3RT9W'`).run();

// Create a session directly (preview only – the real Worker requires GitHub sign-in).
const token = 'f'.repeat(64);
const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token)))].map((b) => b.toString(16).padStart(2, '0')).join('');
await db.prepare("INSERT INTO sessions VALUES (?1, 'XiangdongTang', '2026-12-06T00:00:00Z', '2099-01-01T00:00:00Z')").bind(hash).run();
console.log(`READY ${ORIGIN}/admin/  cookie: __Host-yc_admin=${token}`);
