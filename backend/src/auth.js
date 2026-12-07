/**
 * GitHub sign-in for two purposes, sharing one GitHub App:
 *
 *  1. Sveltia CMS (content editing on yataiconsulting.com/admin/):
 *     GET /auth -> GitHub -> GET /callback -> popup posts the token back to the CMS window.
 *     POST /auth refreshes an expiring GitHub App user token.
 *     Protocol compatible with Sveltia CMS Authenticator (MIT, © Kohei Yoshino):
 *     https://github.com/sveltia/sveltia-cms-auth
 *
 *  2. Inquiry admin (this Worker's /admin/): GET /admin/login -> GitHub -> GET /callback ->
 *     server-side session cookie. The GitHub token is used once to read the login name and is
 *     then discarded; it is never stored.
 *
 * Only GitHub accounts listed in ADMIN_GITHUB_LOGINS can finish either sign-in.
 */
import { BASE_HEADERS, getCookie, json, listVar, nowIso, randomToken, safeEqual, sha256Hex } from './util.js';

const PROVIDER = 'github';
const STATE_COOKIE = 'yc_oauth';
export const SESSION_COOKIE = '__Host-yc_admin';
const SESSION_SECONDS = 8 * 60 * 60;

const html = (body, status = 200, headers = {}) =>
  new Response(body, {
    status,
    headers: {
      ...BASE_HEADERS,
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });

const clearStateCookie = `${STATE_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;

const isAllowedLogin = (env, login) =>
  !!login && listVar(env.ADMIN_GITHUB_LOGINS).some((l) => l.toLowerCase() === String(login).toLowerCase());

const domainPatterns = (env) =>
  listVar(env.CMS_ALLOWED_DOMAINS).map(
    (d) => `^${d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replaceAll('\\*', '[^.]+')}$`,
  );

const hostAllowed = (env, hostname) => domainPatterns(env).some((p) => new RegExp(p).test(hostname || ''));

const serialize = (v) => JSON.stringify(v ?? null).replaceAll('<', '\\u003c');

/** Popup page that hands the result to the Sveltia CMS window (only to an allowed origin). */
const cmsResult = (env, { token, refreshToken, error, errorCode }) => {
  const state = error ? 'error' : 'success';
  const content = error ? { provider: PROVIDER, error, errorCode } : { provider: PROVIDER, token, refreshToken };
  const message = `authorization:${PROVIDER}:${state}:${JSON.stringify(content)}`;
  const handshake = `authorizing:${PROVIDER}`;
  const nonce = randomToken(16);
  return html(
    `<!doctype html><html><head><meta charset="utf-8"><title>Signing in…</title></head><body><script nonce="${nonce}">
(() => {
  const patterns = ${serialize(domainPatterns(env))};
  const hasToken = ${serialize(!!token)};
  const handshake = ${serialize(handshake)};
  const message = ${serialize(message)};
  const trusted = (origin) => { try { const h = new URL(origin).hostname; return patterns.some((p) => new RegExp(p).test(h)); } catch { return false; } };
  window.addEventListener('message', ({ data, origin }) => {
    if (data !== handshake) return;
    if (hasToken && !trusted(origin)) return;
    window.opener?.postMessage(message, origin);
  });
  window.opener?.postMessage(handshake, '*');
})();
</script></body></html>`,
    200,
    {
      'Set-Cookie': clearStateCookie,
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; frame-ancestors 'none'`,
    },
  );
};

const cmsError = (env, errorCode, error) => cmsResult(env, { error, errorCode });

const startGitHub = (env, prefix) => {
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return null;
  const state = `${prefix}_${randomToken(16)}`;
  const params = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    redirect_uri: `${env.PUBLIC_ORIGIN}/callback`,
    state,
    // Ignored by GitHub Apps (permissions come from the app); used if an OAuth App is configured.
    scope: prefix === 'cms' ? 'public_repo' : 'read:user',
    allow_signup: 'false',
  });
  return new Response(null, {
    status: 302,
    headers: {
      ...BASE_HEADERS,
      Location: `https://github.com/login/oauth/authorize?${params}`,
      'Set-Cookie': `${STATE_COOKIE}=${state}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
      'Cache-Control': 'no-store',
    },
  });
};

const exchangeToken = async (env, params) => {
  try {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...params, client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET }),
    });
    return await res.json();
  } catch {
    return null;
  }
};

const githubLogin = async (token) => {
  try {
    const res = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'yatai-backend',
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });
    if (!res.ok) return '';
    return (await res.json()).login || '';
  } catch {
    return '';
  }
};

export const audit = (env, actor, action, detail = '') =>
  env.DB.prepare('INSERT INTO audit_log (created_at, actor, action, detail) VALUES (?1, ?2, ?3, ?4)')
    .bind(nowIso(), actor, action, String(detail).slice(0, 500))
    .run()
    .catch((err) => console.error('audit failed', err?.message || err));

/* ---------------- Sveltia CMS ---------------- */

export const handleCmsAuth = (request, env) => {
  const { searchParams } = new URL(request.url);
  if (searchParams.get('provider') !== PROVIDER) return cmsError(env, 'UNSUPPORTED_BACKEND', 'Your Git backend is not supported by the authenticator.');
  if (!hostAllowed(env, searchParams.get('site_id'))) return cmsError(env, 'UNSUPPORTED_DOMAIN', 'Your domain is not allowed to use the authenticator.');
  return startGitHub(env, 'cms') || cmsError(env, 'MISCONFIGURED_CLIENT', 'GitHub App client ID or secret is not configured.');
};

const cmsCors = (request, env) => {
  const origin = request.headers.get('Origin');
  let host = '';
  try { host = new URL(origin).hostname; } catch { /* empty */ }
  if (!origin || !hostAllowed(env, host)) return null;
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST',
    'Access-Control-Allow-Headers': 'Accept, Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
};

export const handleCmsPreflight = (request, env) =>
  new Response(null, { status: 204, headers: cmsCors(request, env) ?? {} });

/** Refresh an expiring GitHub App user token for the CMS. */
export const handleCmsRefresh = async (request, env) => {
  const cors = cmsCors(request, env);
  if (!cors) return json({ error: 'unsupported_domain' }, 403);
  let params;
  try { params = await request.json(); } catch { /* empty */ }
  if (params?.grant_type !== 'refresh_token' || typeof params.refresh_token !== 'string' || !params.refresh_token) {
    return json({ error: 'invalid_request' }, 400, cors);
  }
  const result = await exchangeToken(env, { grant_type: 'refresh_token', refresh_token: params.refresh_token });
  if (!result) return json({ error: 'token_request_failed' }, 502, cors);
  if (result.access_token && !isAllowedLogin(env, await githubLogin(result.access_token))) {
    return json({ error: 'access_denied' }, 403, cors);
  }
  return json(result, 200, cors);
};

/* ---------------- Inquiry admin sessions ---------------- */

export const handleAdminLogin = (env) =>
  startGitHub(env, 'adm') || html('<p>GitHub sign-in is not configured.</p>', 500);

export const createSession = async (env, login) => {
  const token = randomToken(32);
  const created = new Date();
  const expires = new Date(created.getTime() + SESSION_SECONDS * 1000);
  await env.DB.prepare('INSERT INTO sessions (token_hash, login, created_at, expires_at) VALUES (?1, ?2, ?3, ?4)')
    .bind(await sha256Hex(token), login, created.toISOString(), expires.toISOString())
    .run();
  return `${SESSION_COOKIE}=${token}; Path=/; Max-Age=${SESSION_SECONDS}; HttpOnly; Secure; SameSite=Lax`;
};

/** Returns { login } for a valid session whose login is still on the allowlist, else null. */
export const getSession = async (request, env) => {
  const token = getCookie(request, SESSION_COOKIE);
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  const row = await env.DB.prepare('SELECT login, expires_at FROM sessions WHERE token_hash = ?1')
    .bind(await sha256Hex(token))
    .first();
  if (!row || row.expires_at <= nowIso() || !isAllowedLogin(env, row.login)) return null;
  return { login: row.login };
};

export const handleLogout = async (request, env) => {
  const token = getCookie(request, SESSION_COOKIE);
  if (/^[0-9a-f]{64}$/.test(token)) {
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?1').bind(await sha256Hex(token)).run();
  }
  return new Response(null, {
    status: 303,
    headers: {
      ...BASE_HEADERS,
      Location: '/admin/',
      'Set-Cookie': `${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
      'Cache-Control': 'no-store',
    },
  });
};

/* ---------------- Shared callback ---------------- */

export const handleCallback = async (request, env) => {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state') || '';
  const expected = getCookie(request, STATE_COOKIE);
  const isCms = state.startsWith('cms_');

  const deny = async (msg, code2 = 'ACCESS_DENIED') => {
    if (isCms) return cmsError(env, code2, msg);
    return html(
      `<!doctype html><meta charset="utf-8"><title>Sign-in failed</title><p>${msg}</p><p><a href="/admin/">Back</a></p>`,
      403,
      { 'Set-Cookie': clearStateCookie },
    );
  };

  if (!code || !state) return deny('Failed to receive an authorization code. Please try again.', 'AUTH_CODE_REQUEST_FAILED');
  if (!expected || !safeEqual(state, expected)) return deny('Sign-in check failed (possible CSRF). Please try again.', 'CSRF_DETECTED');
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return deny('GitHub sign-in is not configured.', 'MISCONFIGURED_CLIENT');

  const result = await exchangeToken(env, { code, redirect_uri: `${env.PUBLIC_ORIGIN}/callback` });
  const token = result?.access_token;
  if (!token) return deny('GitHub did not issue an access token. Please try again.', 'TOKEN_REQUEST_FAILED');

  const login = await githubLogin(token);
  if (!isAllowedLogin(env, login)) {
    await audit(env, login || 'unknown', isCms ? 'cms_login_denied' : 'admin_login_denied');
    return deny('This GitHub account is not authorized for YATAI CONSULTING administration.');
  }

  if (isCms) {
    await audit(env, login, 'cms_login');
    return cmsResult(env, { token, refreshToken: result.refresh_token });
  }

  const sessionCookie = await createSession(env, login);
  await audit(env, login, 'admin_login');
  const headers = new Headers({ ...BASE_HEADERS, Location: '/admin/', 'Cache-Control': 'no-store' });
  headers.append('Set-Cookie', clearStateCookie);
  headers.append('Set-Cookie', sessionCookie);
  return new Response(null, { status: 303, headers });
};
