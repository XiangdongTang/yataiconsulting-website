/**
 * Public endpoint: POST /api/inquiries
 *
 * The website form posts here. The response is 201 with the inquiry number ONLY after the row has
 * been written to D1; any other outcome is an error the form must show as "not sent".
 */
import { clean, EMAIL_PATTERN, PHONE_PATTERN, json, jsonListVar, listVar, makeRef, nowIso, sha256Hex } from './util.js';
import { notifyNewInquiry } from './notify.js';

const MAX_BODY_BYTES = 20_000;

export const LIMITS = {
  name: [2, 80],
  company: [0, 120],
  country: [2, 80],
  email: [5, 120],
  whatsapp: [0, 30],
  category: [2, 120],
  message: [10, 3000],
  source_page: [0, 200],
};

/** CORS headers when the Origin is one of ALLOWED_ORIGINS, otherwise null. */
export const corsFor = (request, env) => {
  const origin = request.headers.get('Origin');
  if (!origin) return null;
  const allowed = listVar(env.ALLOWED_ORIGINS);
  if (!allowed.includes(origin)) return null;
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
};

export const handlePreflight = (request, env) => {
  const cors = corsFor(request, env);
  return cors ? new Response(null, { status: 204, headers: cors }) : new Response(null, { status: 403 });
};

const readBody = async (request) => {
  const declared = Number(request.headers.get('Content-Length') || 0);
  if (declared > MAX_BODY_BYTES) return { error: 'too_large' };
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return { error: 'too_large' };
  const type = (request.headers.get('Content-Type') || '').toLowerCase();
  try {
    if (type.includes('application/json')) {
      const data = JSON.parse(raw);
      return { data: data && typeof data === 'object' && !Array.isArray(data) ? data : {} };
    }
    if (type.includes('application/x-www-form-urlencoded')) {
      return { data: Object.fromEntries(new URLSearchParams(raw)) };
    }
  } catch {
    return { error: 'bad_body' };
  }
  return { error: 'unsupported_type' };
};

/**
 * Validate and normalise the submitted fields.
 * @returns {{ values?: Record<string,string>, errors?: Record<string,string> }}
 */
export const validateInquiry = (data, env) => {
  const values = {
    name: clean(data.name),
    company: clean(data.company),
    country: clean(data.country),
    email: clean(data.email).toLowerCase(),
    whatsapp: clean(data.whatsapp),
    category: clean(data.category ?? data.inquiry_type),
    message: clean(data.message, { multiline: true }),
    source_page: clean(data.source_page),
  };
  const errors = {};
  for (const [field, [min, max]] of Object.entries(LIMITS)) {
    const len = [...values[field]].length;
    if (len > max || (min > 0 && len < min)) errors[field] = min > 0 && len < min ? 'required' : 'too_long';
  }
  if (!errors.email && !EMAIL_PATTERN.test(values.email)) errors.email = 'invalid';
  if (values.whatsapp && !errors.whatsapp && !PHONE_PATTERN.test(values.whatsapp)) errors.whatsapp = 'invalid';

  const categories = jsonListVar(env.INQUIRY_CATEGORIES);
  if (!errors.category && categories.length && !categories.includes(values.category)) errors.category = 'invalid';

  const consent = String(data.consent ?? '').toLowerCase();
  if (!['yes', 'true', 'on', '1'].includes(consent)) errors.consent = 'required';

  if (values.source_page && !values.source_page.startsWith('/')) values.source_page = '';

  return Object.keys(errors).length ? { errors } : { values };
};

/**
 * Fixed-window counter in D1. Returns true when the request is within every limit.
 * Buckets: per IP 10 minutes, per IP 24 hours, and a site-wide 24-hour ceiling.
 */
export const checkRateLimit = async (env, ipHash, now = Math.floor(Date.now() / 1000)) => {
  const perTen = Number(env.RATE_LIMIT_PER_10MIN || 5);
  const perDay = Number(env.RATE_LIMIT_PER_DAY || 20);
  const globalDay = Number(env.RATE_LIMIT_GLOBAL_PER_DAY || 300);
  const tenWin = Math.floor(now / 600);
  const dayWin = Math.floor(now / 86400);
  const buckets = [
    [`ip:${ipHash}:10m:${tenWin}`, (tenWin + 1) * 600, perTen],
    [`ip:${ipHash}:1d:${dayWin}`, (dayWin + 1) * 86400, perDay],
    [`all:1d:${dayWin}`, (dayWin + 1) * 86400, globalDay],
  ];
  const stmt = env.DB.prepare(
    `INSERT INTO rate_limits (bucket, count, expires_at) VALUES (?1, 1, ?2)
     ON CONFLICT(bucket) DO UPDATE SET count = count + 1 RETURNING count`,
  );
  const results = await env.DB.batch(buckets.map(([b, exp]) => stmt.bind(b, exp)));
  return results.every((r, i) => (r.results?.[0]?.count ?? 0) <= buckets[i][2]);
};

const verifyTurnstile = async (env, token, ip) => {
  if (!env.TURNSTILE_SECRET) return true; // not enabled
  if (!token) return false;
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const out = await res.json();
    return out.success === true;
  } catch {
    return false;
  }
};

export const handleSubmit = async (request, env, ctx) => {
  const cors = corsFor(request, env);
  if (!cors) return json({ ok: false, error: 'origin_not_allowed' }, 403);
  const fail = (status, error, extra = {}) => json({ ok: false, error, ...extra }, status, cors);

  const { data, error } = await readBody(request);
  if (error) return fail(error === 'too_large' ? 413 : 400, error);

  // Spam trap: the hidden "website" field is never filled in by a person.
  if (clean(data.website)) return fail(400, 'rejected');

  // A person needs more than 3 seconds to fill in the form.
  const started = Number(data.started_at);
  if (Number.isFinite(started) && started > 0 && Date.now() - started < 3000) return fail(400, 'rejected');

  const ip = request.headers.get('CF-Connecting-IP') || '';
  if (!(await verifyTurnstile(env, data['cf-turnstile-response'], ip))) return fail(400, 'verification_failed');

  const { values, errors } = validateInquiry(data, env);
  if (errors) return fail(422, 'invalid_fields', { fields: errors });

  const ipHash = ip ? await sha256Hex(`${env.IP_HASH_SALT || ''}:${ip}`) : '';
  if (!(await checkRateLimit(env, ipHash || 'unknown'))) return fail(429, 'rate_limited');

  const createdAt = nowIso();
  let ref = '';
  let saved = false;
  for (let attempt = 0; attempt < 3 && !saved; attempt += 1) {
    ref = makeRef(new Date(createdAt));
    try {
      await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO inquiries (ref, created_at, updated_at, name, company, country, email, whatsapp,
             category, message, source_page, consent_at, status, ip_hash, notify_status)
           VALUES (?1, ?2, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?2, 'New', ?11, 'pending')`,
        ).bind(ref, createdAt, values.name, values.company, values.country, values.email, values.whatsapp,
          values.category, values.message, values.source_page, ipHash),
        env.DB.prepare(
          `INSERT INTO inquiry_activity (inquiry_id, created_at, actor, kind, to_status)
           SELECT id, ?2, 'website', 'created', 'New' FROM inquiries WHERE ref = ?1`,
        ).bind(ref, createdAt),
      ]);
      saved = true;
    } catch (err) {
      if (!String(err?.message || err).includes('UNIQUE')) {
        console.error('inquiry insert failed', err?.message || err);
        return fail(500, 'storage_failed');
      }
    }
  }
  if (!saved) return fail(500, 'storage_failed');

  const task = notifyNewInquiry(env, { ref, createdAt, ...values })
    .then((status) => env.DB.prepare('UPDATE inquiries SET notify_status = ?1 WHERE ref = ?2').bind(status, ref).run())
    .catch((err) => console.error('notify bookkeeping failed', err?.message || err));
  if (ctx?.waitUntil) ctx.waitUntil(task);
  else await task;

  return json({ ok: true, ref, received_at: createdAt }, 201, cors);
};
