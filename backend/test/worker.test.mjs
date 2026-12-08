// End-to-end tests of the Worker in Miniflare (local workerd + local D1). Run: npm test
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { Miniflare } from 'miniflare';

const ORIGIN = 'https://yatai-backend.test.workers.dev';
const SITE = 'https://yataiconsulting.com';
const CATEGORIES = JSON.parse(
  readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8').match(/INQUIRY_CATEGORIES = '''(.+?)'''/)[1],
);

let mf;
let githubUser = 'XiangdongTang';
const sent = [];

const sqlStatements = readFileSync(new URL('../migrations/0001_init.sql', import.meta.url), 'utf8')
  .replace(/--.*$/gm, '')
  .split(';')
  .map((s) => s.trim())
  .filter(Boolean);

before(async () => {
  const bundle = await build({ entryPoints: [new URL('../src/index.js', import.meta.url).pathname], bundle: true, format: 'esm', write: false, platform: 'neutral', tsconfigRaw: '{}' });
  mf = new Miniflare({
    modules: true,
    script: bundle.outputFiles[0].text,
    compatibilityDate: '2026-08-01',
    d1Databases: { DB: 'test-db' },
    bindings: {
      PUBLIC_ORIGIN: ORIGIN,
      SITE_URL: SITE,
      CMS_URL: `${SITE}/admin/`,
      ALLOWED_ORIGINS: `${SITE},https://www.yataiconsulting.com`,
      CMS_ALLOWED_DOMAINS: 'yataiconsulting.com,www.yataiconsulting.com',
      ADMIN_GITHUB_LOGINS: 'XiangdongTang',
      INQUIRY_CATEGORIES: JSON.stringify(CATEGORIES),
      RATE_LIMIT_PER_10MIN: '5',
      RATE_LIMIT_PER_DAY: '20',
      RATE_LIMIT_GLOBAL_PER_DAY: '300',
      NOTIFY_PROVIDER: 'resend',
      NOTIFY_TO: 'georgetang@yataiconsulting.com',
      NOTIFY_FROM: 'YATAI Website <onboarding@resend.dev>',
      RESEND_API_KEY: 'test-key',
      GITHUB_CLIENT_ID: 'Iv1.test',
      GITHUB_CLIENT_SECRET: 'secret',
      IP_HASH_SALT: 'salt',
    },
    // Fake GitHub + Resend so the tests never leave the machine.
    outboundService: async (req) => {
      const url = new URL(req.url);
      if (url.host === 'github.com' && url.pathname === '/login/oauth/access_token') {
        const body = await req.json();
        if (body.code === 'bad') return Response.json({ error: 'bad_verification_code' });
        return Response.json({ access_token: 'gho_test', refresh_token: 'ghr_test' });
      }
      if (url.host === 'api.github.com' && url.pathname === '/user') return Response.json({ login: githubUser });
      if (url.host === 'api.resend.com') { sent.push(await req.json()); return Response.json({ id: 'x' }); }
      return new Response('blocked in tests', { status: 599 });
    },
  });
  const db = await mf.getD1Database('DB');
  for (const s of sqlStatements) await db.prepare(s).run();
});

after(async () => { await mf?.dispose(); });

let ipCounter = 0;
const submit = (fields, { origin = SITE, ip } = {}) =>
  mf.dispatchFetch(`${ORIGIN}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin, 'CF-Connecting-IP': ip || `203.0.113.${(ipCounter += 1)}` },
    body: JSON.stringify(fields),
  });

const valid = (over = {}) => ({
  name: 'Nguyen Van A',
  company: 'Example Co.',
  country: 'Vietnam',
  email: 'A.Nguyen@Example.com',
  whatsapp: '+84 90 123 4567',
  category: CATEGORIES[0],
  message: 'We would like a policy risk assessment for a new factory in Binh Duong.',
  consent: 'yes',
  source_page: '/contact/',
  started_at: Date.now() - 20_000,
  ...over,
});

const signIn = async (login = 'XiangdongTang') => {
  githubUser = login;
  const start = await mf.dispatchFetch(`${ORIGIN}/admin/login`, { redirect: 'manual' });
  assert.equal(start.status, 302);
  const state = new URL(start.headers.get('Location')).searchParams.get('state');
  assert.match(state, /^adm_/);
  const cb = await mf.dispatchFetch(`${ORIGIN}/callback?code=ok&state=${state}`, {
    headers: { Cookie: `yc_oauth=${state}` }, redirect: 'manual',
  });
  return cb;
};

const sessionCookie = (res) => {
  const c = res.headers.getSetCookie().find((h) => h.startsWith('__Host-yc_admin=') && !h.startsWith('__Host-yc_admin=;'));
  return c ? c.split(';')[0] : '';
};

describe('public inquiry API', () => {
  test('valid submission is saved and returns an inquiry number', async () => {
    const res = await submit(valid());
    assert.equal(res.status, 201);
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), SITE);
    const body = await res.json();
    assert.equal(body.ok, true);
    assert.match(body.ref, /^YC-\d{8}-[2-9A-HJKMNP-TV-Z]{6}$/);
    const db = await mf.getD1Database('DB');
    const row = await db.prepare('SELECT * FROM inquiries WHERE ref = ?').bind(body.ref).first();
    assert.equal(row.email, 'a.nguyen@example.com');
    assert.equal(row.status, 'New');
    assert.match(row.ip_hash, /^[0-9a-f]{64}$/);
    assert.ok(!JSON.stringify(row).includes('203.0.113.'), 'raw IP must not be stored');
    await new Promise((r) => setTimeout(r, 200));
    const after2 = await db.prepare('SELECT notify_status FROM inquiries WHERE ref = ?').bind(body.ref).first();
    assert.equal(after2.notify_status, 'sent');
    assert.ok(sent.some((m) => m.subject.includes(body.ref)));
  });

  test('form-urlencoded submission with inquiry_type works', async () => {
    const f = valid();
    delete f.category;
    const res = await mf.dispatchFetch(`${ORIGIN}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Origin: SITE, 'CF-Connecting-IP': '198.51.100.9' },
      body: new URLSearchParams({ ...f, inquiry_type: CATEGORIES[1] }).toString(),
    });
    assert.equal(res.status, 201);
  });

  test('unknown origin is refused', async () => {
    const res = await submit(valid(), { origin: 'https://evil.example' });
    assert.equal(res.status, 403);
  });

  test('preflight allowed only for listed origins', async () => {
    const ok = await mf.dispatchFetch(`${ORIGIN}/api/inquiries`, { method: 'OPTIONS', headers: { Origin: SITE } });
    assert.equal(ok.status, 204);
    const bad = await mf.dispatchFetch(`${ORIGIN}/api/inquiries`, { method: 'OPTIONS', headers: { Origin: 'https://x.example' } });
    assert.equal(bad.status, 403);
  });

  test('validation errors are reported per field and nothing is saved', async () => {
    const db = await mf.getD1Database('DB');
    const before2 = (await db.prepare('SELECT COUNT(*) n FROM inquiries').first()).n;
    const res = await submit(valid({ email: 'not-an-email', message: 'short', consent: '', category: 'Hacking' }));
    assert.equal(res.status, 422);
    const body = await res.json();
    assert.deepEqual(Object.keys(body.fields).sort(), ['category', 'consent', 'email', 'message']);
    assert.equal((await db.prepare('SELECT COUNT(*) n FROM inquiries').first()).n, before2);
  });

  test('honeypot and too-fast submissions are rejected', async () => {
    assert.equal((await submit(valid({ website: 'http://spam' }))).status, 400);
    assert.equal((await submit(valid({ started_at: Date.now() - 500 }))).status, 400);
  });

  test('oversized body is rejected', async () => {
    const res = await submit(valid({ message: 'x'.repeat(25_000) }));
    assert.equal(res.status, 413);
  });

  test('rate limit: 6th submission from one IP within 10 minutes gets 429', async () => {
    const codes = [];
    for (let i = 0; i < 6; i += 1) codes.push((await submit(valid(), { ip: '192.0.2.77' })).status);
    assert.deepEqual(codes, [201, 201, 201, 201, 201, 429]);
  });

  test('HTML in fields is stored as text (escaped later on output)', async () => {
    const res = await submit(valid({ name: '<script>alert(1)</script>' }));
    assert.equal(res.status, 201);
  });
});

describe('admin access control', () => {
  test('admin API without session -> 401, dashboard shows sign-in page', async () => {
    assert.equal((await mf.dispatchFetch(`${ORIGIN}/admin/api/inquiries`)).status, 401);
    assert.equal((await mf.dispatchFetch(`${ORIGIN}/admin/api/export.csv`)).status, 401);
    const page = await mf.dispatchFetch(`${ORIGIN}/admin/`);
    const html = await page.text();
    assert.match(html, /Sign in with GitHub/);
    assert.match(page.headers.get('Content-Security-Policy'), /frame-ancestors 'none'/);
  });

  test('forged session cookie is refused', async () => {
    const res = await mf.dispatchFetch(`${ORIGIN}/admin/api/inquiries`, { headers: { Cookie: `__Host-yc_admin=${'a'.repeat(64)}` } });
    assert.equal(res.status, 401);
  });

  test('GitHub account not on the allowlist cannot sign in', async () => {
    const res = await signIn('someone-else');
    assert.equal(res.status, 403);
    assert.equal(sessionCookie(res), '');
  });

  test('state mismatch (CSRF) is refused', async () => {
    const res = await mf.dispatchFetch(`${ORIGIN}/callback?code=ok&state=adm_abc`, { headers: { Cookie: 'yc_oauth=adm_xyz' }, redirect: 'manual' });
    assert.equal(res.status, 403);
  });

  test('allowlisted admin: list, detail, status, note, CSV, delete', async () => {
    const res = await signIn('XiangdongTang');
    assert.equal(res.status, 303);
    const cookie = sessionCookie(res);
    assert.ok(cookie);
    const setCookie = res.headers.getSetCookie().join('\n');
    assert.match(setCookie, /HttpOnly/);
    assert.match(setCookie, /Secure/);

    const get = (p) => mf.dispatchFetch(`${ORIGIN}/admin/api/${p}`, { headers: { Cookie: cookie } });
    const write = (p, method, body, headers = {}) => mf.dispatchFetch(`${ORIGIN}/admin/api/${p}`, {
      method, body: JSON.stringify(body),
      headers: { Cookie: cookie, 'Content-Type': 'application/json', 'X-Requested-With': 'yatai-admin', Origin: ORIGIN, ...headers },
    });

    const list = await (await get('inquiries')).json();
    assert.ok(list.total >= 8);
    const ref = list.items[0].ref;

    const search = await (await get(`inquiries?q=${encodeURIComponent('Binh Duong')}`)).json();
    assert.ok(search.total >= 1);
    const cat = await (await get(`inquiries?category=${encodeURIComponent(CATEGORIES[1])}`)).json();
    assert.equal(cat.total, 1);
    const pct = await (await get('inquiries?q=%25')).json();
    assert.equal(pct.total, 0, '% must be matched literally');

    // CSRF guard: missing header or foreign Origin
    assert.equal((await write(`inquiries/${ref}/status`, 'POST', { status: 'Contacted' }, { 'X-Requested-With': '' })).status, 403);
    assert.equal((await write(`inquiries/${ref}/status`, 'POST', { status: 'Contacted' }, { Origin: 'https://evil.example' })).status, 403);

    assert.equal((await write(`inquiries/${ref}/status`, 'POST', { status: 'Done' })).status, 422);
    for (const s of ['Contacted', 'In Progress', 'Completed', 'Closed']) {
      assert.equal((await write(`inquiries/${ref}/status`, 'POST', { status: s })).status, 200);
    }
    assert.equal((await write(`inquiries/${ref}/notes`, 'POST', { note: '=HYPERLINK("http://x")\nCalled client.' })).status, 201);

    const detail = await (await get(`inquiries/${ref}`)).json();
    assert.equal(detail.inquiry.status, 'Closed');
    assert.equal(detail.inquiry.ip_hash, undefined, 'ip hash is not exposed');
    assert.deepEqual(detail.activity.map((a) => a.kind), ['created', 'status', 'status', 'status', 'status', 'note']);

    const closed = await (await get('inquiries?status=Closed')).json();
    assert.equal(closed.total, 1);

    const csvRes = await get('export.csv?status=Closed');
    assert.equal(csvRes.status, 200);
    assert.match(csvRes.headers.get('Content-Disposition'), /attachment; filename="yatai-inquiries-/);
    const bytes = new Uint8Array(await csvRes.arrayBuffer());
    assert.deepEqual([...bytes.slice(0, 3)], [0xef, 0xbb, 0xbf], 'UTF-8 BOM for Excel');
    const csv = new TextDecoder().decode(bytes);
    assert.ok(csv.startsWith('"Inquiry No."'));
    assert.ok(csv.includes(ref));
    assert.ok(!csv.includes(',"=HYPERLINK') && !/(^|,)"=/.test(csv), 'formula cells are neutralised');

    const audit = await (await get('audit')).json();
    assert.ok(audit.items.some((a) => a.action === 'csv_export'));
    assert.ok(audit.items.some((a) => a.action === 'admin_login_denied'));

    assert.equal((await write(`inquiries/${ref}`, 'DELETE', { confirm: 'wrong' })).status, 422);
    assert.equal((await write(`inquiries/${ref}`, 'DELETE', { confirm: ref })).status, 200);
    assert.equal((await get(`inquiries/${ref}`)).status, 404);

    // Logout invalidates the session on the server
    const out = await mf.dispatchFetch(`${ORIGIN}/admin/logout`, { method: 'POST', headers: { Cookie: cookie, Origin: ORIGIN }, redirect: 'manual' });
    assert.equal(out.status, 303);
    assert.equal((await get('inquiries')).status, 401);
  });
});

describe('Sveltia CMS authenticator', () => {
  test('refuses sites that are not allowed', async () => {
    const res = await mf.dispatchFetch(`${ORIGIN}/auth?provider=github&site_id=evil.example`);
    assert.match(await res.text(), /UNSUPPORTED_DOMAIN/);
  });

  test('allowed site is redirected to GitHub with a cms_ state', async () => {
    const res = await mf.dispatchFetch(`${ORIGIN}/auth?provider=github&site_id=yataiconsulting.com`, { redirect: 'manual' });
    assert.equal(res.status, 302);
    const loc = new URL(res.headers.get('Location'));
    assert.equal(loc.host, 'github.com');
    assert.match(loc.searchParams.get('state'), /^cms_/);
    assert.equal(loc.searchParams.get('redirect_uri'), `${ORIGIN}/callback`);
  });

  test('callback posts the token only to an allowed origin, for an allowlisted account', async () => {
    githubUser = 'XiangdongTang';
    const state = 'cms_0123456789abcdef0123456789abcdef';
    const ok = await mf.dispatchFetch(`${ORIGIN}/callback?code=ok&state=${state}`, { headers: { Cookie: `yc_oauth=${state}` } });
    const html = await ok.text();
    assert.match(html, /authorization:github:success/);
    assert.match(html, /\^yataiconsulting\\\\.com\$/);
    githubUser = 'intruder';
    const denied = await mf.dispatchFetch(`${ORIGIN}/callback?code=ok&state=${state}`, { headers: { Cookie: `yc_oauth=${state}` } });
    const deniedHtml = await denied.text();
    assert.match(deniedHtml, /authorization:github:error/);
    assert.ok(!deniedHtml.includes('gho_test'));
  });

  test('token refresh only from allowed origins', async () => {
    githubUser = 'XiangdongTang';
    const body = JSON.stringify({ grant_type: 'refresh_token', refresh_token: 'ghr_test' });
    const bad = await mf.dispatchFetch(`${ORIGIN}/auth`, { method: 'POST', body, headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' } });
    assert.equal(bad.status, 403);
    const good = await mf.dispatchFetch(`${ORIGIN}/auth`, { method: 'POST', body, headers: { Origin: SITE, 'Content-Type': 'application/json' } });
    assert.equal(good.status, 200);
    assert.equal((await good.json()).access_token, 'gho_test');
  });
});

describe('scheduled clean-up', () => {
  test('removes expired rate-limit rows', async () => {
    const db = await mf.getD1Database('DB');
    await db.prepare("INSERT INTO rate_limits (bucket, count, expires_at) VALUES ('old', 1, 1)").run();
    const worker = await mf.getWorker();
    await worker.scheduled({ cron: '17 3 * * *' });
    assert.equal(await db.prepare("SELECT * FROM rate_limits WHERE bucket='old'").first(), null);
  });
});
