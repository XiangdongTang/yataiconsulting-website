/**
 * Shared helpers: responses, hashing, random IDs, validation, CSV.
 */

export const STATUSES = ['New', 'Contacted', 'In Progress', 'Completed', 'Closed'];

export const nowIso = () => new Date().toISOString();

/** Security headers sent with every response from this Worker. */
export const BASE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow',
  'Strict-Transport-Security': 'max-age=31536000',
};

export const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      ...BASE_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });

export const text = (body, status = 200, headers = {}) =>
  new Response(body, {
    status,
    headers: { ...BASE_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });

const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

export const sha256Hex = async (value) =>
  toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));

/** Random token, hex encoded. */
export const randomToken = (bytes = 32) => toHex(crypto.getRandomValues(new Uint8Array(bytes)));

// Crockford-style alphabet without 0/O/1/I/L/U to keep inquiry numbers easy to read on the phone.
const REF_ALPHABET = '23456789ABCDEFGHJKMNPQRSTVWXYZ';

/** Public inquiry number, e.g. YC-20261206-7KQ4M2 (UTC date + 6 random characters). */
export const makeRef = (date = new Date()) => {
  const ymd = date.toISOString().slice(0, 10).replaceAll('-', '');
  const rnd = crypto.getRandomValues(new Uint8Array(6));
  const suffix = [...rnd].map((b) => REF_ALPHABET[b % REF_ALPHABET.length]).join('');
  return `YC-${ymd}-${suffix}`;
};

export const REF_PATTERN = /^YC-\d{8}-[2-9A-HJKMNP-TV-Z]{6}$/;

/** Constant-time string comparison. */
export const safeEqual = (a, b) => {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

/** Remove control characters (keeps \n and \t), normalise line endings and trim. */
export const clean = (value, { multiline = false } = {}) => {
  if (typeof value !== 'string') return '';
  let v = value.replace(/\r\n?/g, '\n').normalize('NFC');
  v = multiline
    ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : v.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return v.trim();
};

export const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
export const PHONE_PATTERN = /^\+?[0-9\s\-()]{6,30}$/;

/** Read a comma-separated env var into a lower-cased list. */
export const listVar = (value) =>
  String(value ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

/** Parse a JSON array env var; returns [] on error. */
export const jsonListVar = (value) => {
  try {
    const parsed = typeof value === 'string' ? JSON.parse(value) : value;
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
};

/** Escape a value for HTML text/attribute context. */
export const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * CSV cell: quoted, with protection against spreadsheet formula injection
 * (a cell starting with = + - @ or a tab/CR is prefixed with an apostrophe).
 */
export const csvCell = (value) => {
  let v = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`;
  return `"${v.replaceAll('"', '""')}"`;
};

export const toCsv = (rows) => rows.map((r) => r.map(csvCell).join(',')).join('\r\n');

/** Read cookie by name. */
export const getCookie = (request, name) => {
  const header = request.headers.get('Cookie') || '';
  for (const part of header.split(/;\s*/)) {
    const idx = part.indexOf('=');
    if (idx > 0 && part.slice(0, idx) === name) return part.slice(idx + 1);
  }
  return '';
};
