/**
 * Inquiry admin API (/admin/api/*). Every handler runs only after the router has checked the
 * session (getSession) and, for changes, the same-origin + X-Requested-With guard.
 */
import { audit } from './auth.js';
import { clean, json, nowIso, REF_PATTERN, STATUSES, text, toCsv } from './util.js';

const PAGE_SIZE = 25;
const MAX_EXPORT = 5000;

/** Build the WHERE clause shared by the list and the CSV export. */
const buildFilter = (searchParams, t = '') => {
  const where = [];
  const args = [];
  const q = clean(searchParams.get('q') || '').slice(0, 100);
  if (q) {
    args.push(`%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
    const n = args.length;
    where.push(
      `(${['ref', 'name', 'company', 'email', 'country', 'message', 'whatsapp']
        .map((c) => `${t}${c} LIKE ?${n} ESCAPE '\\'`)
        .join(' OR ')})`,
    );
  }
  const status = searchParams.get('status');
  if (status && STATUSES.includes(status)) {
    args.push(status);
    where.push(`${t}status = ?${args.length}`);
  }
  const category = clean(searchParams.get('category') || '').slice(0, 120);
  if (category) {
    args.push(category);
    where.push(`${t}category = ?${args.length}`);
  }
  const from = searchParams.get('from');
  if (/^\d{4}-\d{2}-\d{2}$/.test(from || '')) {
    args.push(`${from}T00:00:00.000Z`);
    where.push(`${t}created_at >= ?${args.length}`);
  }
  const to = searchParams.get('to');
  if (/^\d{4}-\d{2}-\d{2}$/.test(to || '')) {
    args.push(`${to}T23:59:59.999Z`);
    where.push(`${t}created_at <= ?${args.length}`);
  }
  return { sql: where.length ? `WHERE ${where.join(' AND ')}` : '', args };
};

export const listInquiries = async (request, env) => {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Math.min(10_000, Number.parseInt(searchParams.get('page') || '1', 10) || 1));
  const { sql, args } = buildFilter(searchParams);
  const [count, rows, cats, statusCounts] = await env.DB.batch([
    env.DB.prepare(`SELECT COUNT(*) AS n FROM inquiries ${sql}`).bind(...args),
    env.DB.prepare(
      `SELECT ref, created_at, updated_at, name, company, country, email, category, status, notify_status
       FROM inquiries ${sql} ORDER BY created_at DESC, id DESC LIMIT ${PAGE_SIZE} OFFSET ${(page - 1) * PAGE_SIZE}`,
    ).bind(...args),
    env.DB.prepare('SELECT DISTINCT category FROM inquiries ORDER BY category'),
    env.DB.prepare('SELECT status, COUNT(*) AS n FROM inquiries GROUP BY status'),
  ]);
  return json({
    page,
    page_size: PAGE_SIZE,
    total: count.results[0].n,
    items: rows.results,
    categories: cats.results.map((r) => r.category),
    status_counts: Object.fromEntries(statusCounts.results.map((r) => [r.status, r.n])),
    statuses: STATUSES,
  });
};

const findInquiry = (env, ref) => env.DB.prepare('SELECT * FROM inquiries WHERE ref = ?1').bind(ref).first();

export const getInquiry = async (env, ref) => {
  if (!REF_PATTERN.test(ref)) return json({ error: 'not_found' }, 404);
  const row = await findInquiry(env, ref);
  if (!row) return json({ error: 'not_found' }, 404);
  const activity = await env.DB.prepare(
    'SELECT created_at, actor, kind, from_status, to_status, note FROM inquiry_activity WHERE inquiry_id = ?1 ORDER BY id',
  ).bind(row.id).all();
  const { id, ip_hash: ipHash, ...inquiry } = row;
  return json({ inquiry, activity: activity.results, statuses: STATUSES });
};

const readJson = async (request) => {
  try {
    const raw = await request.text();
    if (raw.length > 10_000) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const updateStatus = async (request, env, ref, session) => {
  if (!REF_PATTERN.test(ref)) return json({ error: 'not_found' }, 404);
  const body = await readJson(request);
  const next = body?.status;
  if (!STATUSES.includes(next)) return json({ error: 'invalid_status' }, 422);
  const row = await findInquiry(env, ref);
  if (!row) return json({ error: 'not_found' }, 404);
  if (row.status === next) return json({ ok: true, status: next, unchanged: true });
  const at = nowIso();
  await env.DB.batch([
    env.DB.prepare('UPDATE inquiries SET status = ?1, updated_at = ?2 WHERE id = ?3').bind(next, at, row.id),
    env.DB.prepare(
      `INSERT INTO inquiry_activity (inquiry_id, created_at, actor, kind, from_status, to_status)
       VALUES (?1, ?2, ?3, 'status', ?4, ?5)`,
    ).bind(row.id, at, session.login, row.status, next),
  ]);
  return json({ ok: true, status: next });
};

export const addNote = async (request, env, ref, session) => {
  if (!REF_PATTERN.test(ref)) return json({ error: 'not_found' }, 404);
  const body = await readJson(request);
  const note = clean(body?.note, { multiline: true });
  if (note.length < 1 || note.length > 4000) return json({ error: 'invalid_note' }, 422);
  const row = await findInquiry(env, ref);
  if (!row) return json({ error: 'not_found' }, 404);
  const at = nowIso();
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO inquiry_activity (inquiry_id, created_at, actor, kind, note) VALUES (?1, ?2, ?3, 'note', ?4)`,
    ).bind(row.id, at, session.login, note),
    env.DB.prepare('UPDATE inquiries SET updated_at = ?1 WHERE id = ?2').bind(at, row.id),
  ]);
  return json({ ok: true }, 201);
};

/** Permanent deletion (e.g. a privacy request). The body must repeat the inquiry number. */
export const deleteInquiry = async (request, env, ref, session) => {
  if (!REF_PATTERN.test(ref)) return json({ error: 'not_found' }, 404);
  const body = await readJson(request);
  if (body?.confirm !== ref) return json({ error: 'confirmation_required' }, 422);
  const row = await findInquiry(env, ref);
  if (!row) return json({ error: 'not_found' }, 404);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM inquiry_activity WHERE inquiry_id = ?1').bind(row.id),
    env.DB.prepare('DELETE FROM inquiries WHERE id = ?1').bind(row.id),
  ]);
  await audit(env, session.login, 'inquiry_deleted', ref);
  return json({ ok: true });
};

export const exportCsv = async (request, env, session) => {
  const { searchParams } = new URL(request.url);
  const { sql, args } = buildFilter(searchParams, 'i.');
  const rows = await env.DB.prepare(
    `SELECT i.ref, i.created_at, i.status, i.category, i.name, i.company, i.country, i.email, i.whatsapp,
            i.message, i.source_page, i.updated_at,
            (SELECT group_concat(a.created_at || ' ' || a.actor || ': ' || a.note, char(10))
               FROM inquiry_activity a WHERE a.inquiry_id = i.id AND a.kind = 'note') AS notes
     FROM inquiries i ${sql}
     ORDER BY i.created_at DESC LIMIT ${MAX_EXPORT}`,
  ).bind(...args).all();
  const header = ['Inquiry No.', 'Received (UTC)', 'Status', 'Category', 'Name', 'Company', 'Country/Region',
    'Email', 'WhatsApp', 'Message', 'Source page', 'Last updated (UTC)', 'Follow-up notes'];
  const body = toCsv([
    header,
    ...rows.results.map((r) => [r.ref, r.created_at, r.status, r.category, r.name, r.company, r.country, r.email,
      r.whatsapp, r.message, r.source_page, r.updated_at, r.notes || '']),
  ]);
  await audit(env, session.login, 'csv_export', `${rows.results.length} rows; ${searchParams.toString()}`);
  const stamp = nowIso().slice(0, 10);
  // UTF-8 BOM so Excel opens accented names correctly.
  return text(`﻿${body}\r\n`, 200, {
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': `attachment; filename="yatai-inquiries-${stamp}.csv"`,
  });
};

export const getAudit = async (env) => {
  const rows = await env.DB.prepare('SELECT created_at, actor, action, detail FROM audit_log ORDER BY id DESC LIMIT 100').all();
  return json({ items: rows.results });
};
