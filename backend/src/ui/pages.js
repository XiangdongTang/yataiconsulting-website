import { escapeHtml } from '../util.js';

const shell = (title, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${escapeHtml(title)}</title>
<link rel="stylesheet" href="/admin/app.css">
</head>
<body>${body}</body>
</html>`;

const header = (login, cmsUrl) => `
<header class="top">
  <div class="brand">YATAI CONSULTING<small>Inquiry Desk · Administration</small></div>
  <nav>
    ${login ? `<span class="who">Signed in as ${escapeHtml(login)}</span>
    <a href="#/">Inquiries</a>
    <a href="#/audit">Activity log</a>` : ''}
    ${cmsUrl ? `<a href="${escapeHtml(cmsUrl)}" target="_blank" rel="noopener">Content CMS ↗</a>` : ''}
    ${login ? `<form method="post" action="/admin/logout"><button type="submit">Sign out</button></form>` : ''}
  </nav>
</header>`;

export const loginPage = (env) => shell('Sign in – YATAI Inquiry Desk', `
${header('', '')}
<main class="login">
  <div class="card">
    <h1>Administrator sign-in</h1>
    <p class="muted">Access is limited to authorised YATAI CONSULTING administrators.</p>
    <p><a class="btn" href="/admin/login">Sign in with GitHub</a></p>
    <p class="notice">Client inquiries are confidential. Do not share exported files outside the company.</p>
  </div>
</main>`);

export const appPage = (env, login) => shell('Inquiries – YATAI Inquiry Desk', `
${header(login, env.CMS_URL || '')}
<main id="app" aria-live="polite"></main>
<div id="toast" class="toast" role="status"></div>
<script src="/admin/app.js" defer></script>`);

export const ADMIN_CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; form-action 'self' https://github.com; base-uri 'none'; frame-ancestors 'none'";
