/* YATAI CONSULTING – Inquiry Desk (admin client). All data is inserted with textContent, never innerHTML. */
(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) if (c != null) node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    return node;
  };
  const app = $('#app');
  const toastBox = $('#toast');
  let toastTimer;
  const toast = (msg, isErr = false) => {
    toastBox.textContent = msg;
    toastBox.className = `toast${isErr ? ' err' : ''}`;
    toastBox.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastBox.style.display = 'none'; }, 4000);
  };
  const fmt = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
  };
  const pill = (status) => el('span', { class: `pill s-${status.replace(/\s/g, '-')}`, text: status });

  const api = async (path, { method = 'GET', body } = {}) => {
    const res = await fetch(`/admin/api/${path}`, {
      method,
      credentials: 'same-origin',
      headers: { 'X-Requested-With': 'yatai-admin', ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 401) { location.href = '/admin/'; throw new Error('signed_out'); }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  };

  const state = { q: '', status: '', category: '', from: '', to: '', page: 1 };
  const filterQuery = (extra = {}) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...state, ...extra })) if (v) p.set(k, v);
    return p.toString();
  };

  /* ---------- list view ---------- */
  const renderList = async () => {
    app.replaceChildren(el('div', { class: 'card' }, el('p', { class: 'muted', text: 'Loading inquiries…' })));
    let data;
    try { data = await api(`inquiries?${filterQuery()}`); } catch (e) { if (e.message !== 'signed_out') toast(`Could not load inquiries: ${e.message}`, true); return; }

    const total = Object.values(data.status_counts).reduce((a, b) => a + b, 0);
    const statButton = (label, value, count) => el('button', {
      class: `stat${state.status === value ? ' active' : ''}`, type: 'button',
      onclick: () => { state.status = value; state.page = 1; renderList(); },
    }, el('b', { text: String(count) }), label);

    const q = el('input', { type: 'search', value: state.q, placeholder: 'Inquiry no., name, company, email, keyword…', 'aria-label': 'Search' });
    const status = el('select', { 'aria-label': 'Status' }, el('option', { value: '', text: 'All statuses' }),
      data.statuses.map((s) => el('option', { value: s, text: s, selected: s === state.status })));
    const category = el('select', { 'aria-label': 'Category' }, el('option', { value: '', text: 'All categories' }),
      data.categories.map((c) => el('option', { value: c, text: c, selected: c === state.category })));
    const from = el('input', { type: 'date', value: state.from, 'aria-label': 'From date' });
    const to = el('input', { type: 'date', value: state.to, 'aria-label': 'To date' });
    const apply = () => { Object.assign(state, { q: q.value.trim(), status: status.value, category: category.value, from: from.value, to: to.value, page: 1 }); renderList(); };
    q.addEventListener('keydown', (e) => { if (e.key === 'Enter') apply(); });

    const rows = data.items.map((r) => el('tr', { tabindex: '0', onclick: () => { location.hash = `#/inquiry/${r.ref}`; }, onkeydown: (e) => { if (e.key === 'Enter') location.hash = `#/inquiry/${r.ref}`; } },
      el('td', { class: 'mono', text: r.ref }),
      el('td', { text: fmt(r.created_at) }),
      el('td', {}, el('div', { text: r.name }), el('div', { class: 'muted', text: r.company || '' })),
      el('td', { class: 'hide-sm', text: r.category }),
      el('td', { class: 'hide-sm', text: r.country }),
      el('td', {}, pill(r.status)),
    ));
    const pages = Math.max(1, Math.ceil(data.total / data.page_size));

    app.replaceChildren(
      el('div', { class: 'card' },
        el('h1', { text: 'Business inquiries' }),
        el('p', { class: 'muted', text: 'Every inquiry submitted on yataiconsulting.com is stored here with a unique inquiry number.' }),
        el('div', { class: 'stats' }, statButton('All', '', total), data.statuses.map((s) => statButton(s, s, data.status_counts[s] || 0))),
      ),
      el('div', { class: 'card' },
        el('div', { class: 'filters' },
          el('label', {}, 'Keyword', q), el('label', {}, 'Status', status), el('label', {}, 'Category', category),
          el('label', {}, 'From', from), el('label', {}, 'To', to),
          el('button', { class: 'btn', type: 'button', onclick: apply, text: 'Search' }),
          el('a', { class: 'btn gold', href: `/admin/api/export.csv?${filterQuery({ page: '' })}`, text: 'Export CSV', download: '' }),
        ),
      ),
      el('div', { class: 'card' },
        data.items.length
          ? el('div', { class: 'table-wrap' }, el('table', {}, el('thead', {}, el('tr', {}, ['Inquiry No.', 'Received', 'Client', 'Category', 'Country', 'Status'].map((h, i) => el('th', { class: i === 3 || i === 4 ? 'hide-sm' : '', text: h })))), el('tbody', {}, rows)))
          : el('p', { class: 'empty', text: 'No inquiries match these filters.' }),
        el('div', { class: 'pager' },
          el('span', { class: 'muted', text: `${data.total} result(s) · page ${data.page} of ${pages}` }),
          el('button', { class: 'btn ghost', type: 'button', disabled: data.page <= 1, onclick: () => { state.page -= 1; renderList(); }, text: '‹ Previous' }),
          el('button', { class: 'btn ghost', type: 'button', disabled: data.page >= pages, onclick: () => { state.page += 1; renderList(); }, text: 'Next ›' }),
        ),
      ),
    );
  };

  /* ---------- detail view ---------- */
  const renderDetail = async (ref) => {
    app.replaceChildren(el('div', { class: 'card' }, el('p', { class: 'muted', text: 'Loading…' })));
    let data;
    try { data = await api(`inquiries/${encodeURIComponent(ref)}`); } catch (e) { if (e.message !== 'signed_out') { toast(e.message === 'not_found' ? 'Inquiry not found.' : e.message, true); location.hash = '#/'; } return; }
    const i = data.inquiry;
    const field = (label, value, node) => [el('dt', { text: label }), el('dd', {}, node || (value || '—'))];
    const mail = i.email ? el('a', { href: `mailto:${i.email}?subject=${encodeURIComponent(`Re: your inquiry ${i.ref} – YATAI CONSULTING`)}`, text: i.email }) : null;
    const waNumber = (i.whatsapp || '').replace(/[^\d]/g, '');
    const wa = waNumber ? el('a', { href: `https://wa.me/${waNumber}`, target: '_blank', rel: 'noopener noreferrer', text: i.whatsapp }) : null;

    const statusSel = el('select', { 'aria-label': 'Status' }, data.statuses.map((s) => el('option', { value: s, text: s, selected: s === i.status })));
    const saveStatus = el('button', { class: 'btn', type: 'button', text: 'Update status', onclick: async () => {
      saveStatus.disabled = true;
      try { await api(`inquiries/${i.ref}/status`, { method: 'POST', body: { status: statusSel.value } }); toast('Status updated.'); renderDetail(i.ref); } catch (e) { toast(`Not saved: ${e.message}`, true); saveStatus.disabled = false; }
    } });
    const note = el('textarea', { rows: '4', maxlength: '4000', placeholder: 'Follow-up note (call summary, next step, quote sent…)', 'aria-label': 'Follow-up note' });
    const addNote = el('button', { class: 'btn gold', type: 'button', text: 'Add note', onclick: async () => {
      if (!note.value.trim()) return;
      addNote.disabled = true;
      try { await api(`inquiries/${i.ref}/notes`, { method: 'POST', body: { note: note.value } }); toast('Note added.'); renderDetail(i.ref); } catch (e) { toast(`Not saved: ${e.message}`, true); addNote.disabled = false; }
    } });
    const del = el('button', { class: 'btn danger', type: 'button', text: 'Delete permanently…', onclick: async () => {
      const typed = prompt(`This permanently deletes inquiry ${i.ref} and its notes (e.g. for a privacy request). It cannot be undone.\n\nType the inquiry number to confirm:`);
      if (typed === null) return;
      if (typed.trim() !== i.ref) { toast('Inquiry number did not match. Nothing was deleted.', true); return; }
      try { await api(`inquiries/${i.ref}`, { method: 'DELETE', body: { confirm: i.ref } }); toast('Inquiry deleted.'); location.hash = '#/'; } catch (e) { toast(`Not deleted: ${e.message}`, true); }
    } });

    const activity = data.activity.map((a) => el('li', {},
      el('div', { class: 'muted', text: `${fmt(a.created_at)} · ${a.actor}` }),
      a.kind === 'created' ? el('div', { text: 'Inquiry received from the website (status New).' })
        : a.kind === 'status' ? el('div', {}, 'Status changed: ', pill(a.from_status || '—'), ' → ', pill(a.to_status || '—'))
          : el('div', { class: 'note', text: a.note }),
    ));
    const notifyLabel = { sent: 'Email notification sent', failed: 'Email notification FAILED – please check the mail settings', disabled: 'Email notification not enabled', pending: 'Email notification pending' }[i.notify_status] || i.notify_status;

    app.replaceChildren(
      el('p', {}, el('a', { href: '#/', text: '‹ All inquiries' })),
      el('div', { class: 'detail' },
        el('div', { class: 'card' },
          el('div', { class: 'row' }, el('h1', { class: 'mono', text: i.ref }), pill(i.status)),
          el('p', { class: 'muted', text: `Received ${fmt(i.created_at)} · last updated ${fmt(i.updated_at)}` }),
          el('dl', {},
            field('Name', i.name), field('Company', i.company), field('Country / region', i.country),
            field('Email', '', mail), field('WhatsApp / phone', '', wa), field('Category', i.category),
            field('Sent from page', i.source_page), field('Consent given', fmt(i.consent_at)), field('Notification', notifyLabel),
          ),
          el('h2', { class: 'mt', text: 'Message' }),
          el('div', { class: 'msg', text: i.message }),
        ),
        el('div', {},
          el('div', { class: 'card' }, el('h2', { text: 'Processing status' }), el('div', { class: 'row' }, statusSel, saveStatus)),
          el('div', { class: 'card' }, el('h2', { text: 'Follow-up notes' }), note, el('div', { class: 'row mt10' }, addNote)),
          el('div', { class: 'card' }, el('h2', { text: 'History' }), el('ul', { class: 'timeline' }, activity)),
          el('div', { class: 'card' }, el('h2', { text: 'Privacy' }), el('p', { class: 'muted', text: 'Delete only when the client asks for their data to be removed, or under your retention policy.' }), del),
        ),
      ),
    );
  };

  /* ---------- audit view ---------- */
  const renderAudit = async () => {
    let data;
    try { data = await api('audit'); } catch (e) { toast(e.message, true); return; }
    app.replaceChildren(el('p', {}, el('a', { href: '#/', text: '‹ All inquiries' })), el('div', { class: 'card' },
      el('h1', { text: 'Admin activity log' }), el('p', { class: 'muted', text: 'Sign-ins, refused sign-ins, CSV exports and deletions (latest 100).' }),
      el('table', {}, el('thead', {}, el('tr', {}, ['Time', 'Account', 'Action', 'Detail'].map((h) => el('th', { text: h })))),
        el('tbody', {}, data.items.map((r) => el('tr', {}, el('td', { text: fmt(r.created_at) }), el('td', { text: r.actor }), el('td', { text: r.action }), el('td', { class: 'mono', text: r.detail }))))),
    ));
  };

  const route = () => {
    const m = location.hash.match(/^#\/inquiry\/([A-Z0-9-]+)$/);
    if (m) renderDetail(m[1]);
    else if (location.hash === '#/audit') renderAudit();
    else renderList();
  };
  window.addEventListener('hashchange', route);
  route();
})();
