/**
 * YATAI CONSULTING V2.0 backend – one Cloudflare Worker:
 *
 *   Public
 *     POST /api/inquiries          website inquiry form -> D1 (returns the inquiry number)
 *     GET  /api/health             liveness check (no data)
 *   Sveltia CMS sign-in (GitHub App)
 *     GET  /auth, GET /callback, POST /auth (token refresh)
 *   Inquiry admin (GitHub sign-in + server-side session; allowlisted accounts only)
 *     GET  /admin/                 dashboard
 *     GET  /admin/login            start sign-in
 *     POST /admin/logout
 *     /admin/api/*                 JSON API, every call checks the session on the server
 *
 * Scheduled (cron): removes expired sessions and rate-limit counters.
 */
import { addNote, deleteInquiry, exportCsv, getAudit, getInquiry, listInquiries, updateStatus } from './admin.js';
import { getSession, handleAdminLogin, handleCallback, handleCmsAuth, handleCmsPreflight, handleCmsRefresh, handleLogout } from './auth.js';
import { handlePreflight, handleSubmit } from './inquiry.js';
import { ADMIN_CSP, appPage, loginPage } from './ui/pages.js';
import { APP_CSS, APP_JS } from './ui/assets.generated.js';
import { BASE_HEADERS, json, nowIso } from './util.js';

const page = (body, status = 200) =>
  new Response(body, {
    status,
    headers: {
      ...BASE_HEADERS,
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': ADMIN_CSP,
      'X-Frame-Options': 'DENY',
    },
  });

const asset = (body, type) =>
  new Response(body, { headers: { ...BASE_HEADERS, 'Content-Type': type, 'Cache-Control': 'no-cache' } });

/** Same-origin guard for state-changing admin calls (blocks cross-site requests / CSRF). */
const sameOriginWrite = (request, env) => {
  if (request.headers.get('X-Requested-With') !== 'yatai-admin') return false;
  const origin = request.headers.get('Origin');
  return !origin || origin === env.PUBLIC_ORIGIN;
};

const adminApi = async (request, env, path, session) => {
  const { method } = request;
  if (method !== 'GET' && !sameOriginWrite(request, env)) return json({ error: 'forbidden' }, 403);
  if (method === 'GET' && request.headers.get('Sec-Fetch-Site') === 'cross-site') return json({ error: 'forbidden' }, 403);

  if (method === 'GET' && path === 'inquiries') return listInquiries(request, env);
  if (method === 'GET' && path === 'export.csv') return exportCsv(request, env, session);
  if (method === 'GET' && path === 'audit') return getAudit(env);
  if (method === 'GET' && path === 'me') return json({ login: session.login });

  const m = path.match(/^inquiries\/([^/]+)(?:\/(status|notes))?$/);
  if (m) {
    const [, ref, action] = m;
    if (!action && method === 'GET') return getInquiry(env, ref);
    if (!action && method === 'DELETE') return deleteInquiry(request, env, ref, session);
    if (action === 'status' && method === 'POST') return updateStatus(request, env, ref, session);
    if (action === 'notes' && method === 'POST') return addNote(request, env, ref, session);
  }
  return json({ error: 'not_found' }, 404);
};

const route = async (request, env, ctx) => {
  const url = new URL(request.url);
  const { pathname } = url;
  const { method } = request;

  if (pathname === '/api/inquiries') {
    if (method === 'OPTIONS') return handlePreflight(request, env);
    if (method === 'POST') return handleSubmit(request, env, ctx);
    return json({ error: 'method_not_allowed' }, 405);
  }
  if (pathname === '/api/health' && method === 'GET') return json({ ok: true });
  if (pathname === '/favicon.ico') return new Response(null, { status: 204 });

  // Sveltia CMS authenticator
  if (pathname === '/auth' || pathname === '/oauth/authorize' || pathname === '/oauth/access_token') {
    if (method === 'GET' && pathname !== '/oauth/access_token') return handleCmsAuth(request, env);
    if (method === 'OPTIONS') return handleCmsPreflight(request, env);
    if (method === 'POST') return handleCmsRefresh(request, env);
  }
  if ((pathname === '/callback' || pathname === '/oauth/redirect') && method === 'GET') return handleCallback(request, env);

  // Inquiry admin
  if (pathname === '/' || pathname === '/admin') return Response.redirect(`${url.origin}/admin/`, 302);
  if (pathname === '/admin/app.css') return asset(APP_CSS, 'text/css; charset=utf-8');
  if (pathname === '/admin/app.js') return asset(APP_JS, 'text/javascript; charset=utf-8');
  if (pathname === '/admin/login' && method === 'GET') return handleAdminLogin(env);
  if (pathname === '/admin/logout' && method === 'POST') {
    const origin = request.headers.get('Origin');
    if (origin && origin !== env.PUBLIC_ORIGIN) return json({ error: 'forbidden' }, 403);
    return handleLogout(request, env);
  }
  if (pathname === '/admin/' || pathname.startsWith('/admin/api/')) {
    const session = await getSession(request, env);
    if (pathname === '/admin/') return session ? page(appPage(env, session.login)) : page(loginPage(env));
    if (!session) return json({ error: 'unauthorized' }, 401);
    return adminApi(request, env, pathname.slice('/admin/api/'.length), session);
  }

  return json({ error: 'not_found' }, 404);
};

export default {
  async fetch(request, env, ctx) {
    try {
      return await route(request, env, ctx);
    } catch (err) {
      console.error('unhandled', err?.stack || err);
      return json({ ok: false, error: 'server_error' }, 500);
    }
  },

  async scheduled(_event, env) {
    const now = Math.floor(Date.now() / 1000);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM rate_limits WHERE expires_at < ?1').bind(now),
      env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?1').bind(nowIso()),
    ]);
  },
};
