// Atlas Get My Price. Demolition only: a few questions, one at a time, then a request for a free site visit.
// One lead form (Netlify "site-visit-request") plus the general contact form at the bottom of the page.
import { BRAND, STATUS, DELIVERY, REGION, LEAD_FORM, DEMO_FLOW } from './config.mjs';
import { isAllowedHostname, validateAddress } from './guards.mjs';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------------- state (memory only) ----------------
const st = {
  step: 0,
  demo: { what: null, size: null, after: null },
  address: '', geocode: null,            // geocode: { label, lon, lat, source } when picked from the list
  lead: { timing: null, name: '', phone: '', email: '', contact: null, notes: '' },
  sending: false, sent: null,
};

const isProduction = () => DELIVERY.productionHosts.includes(location.hostname) || location.hostname.endsWith(DELIVERY.previewHostSuffix);
const track = (name, params) => { try { if (typeof window.gtag === 'function') window.gtag('event', name, { page_path: location.pathname, ...params }); } catch (e) { /* analytics never blocks a lead */ } };
// Netlify Forms AJAX submit (production only). `copies` runs first and never blocks the form. Returns { sent, status }.
async function deliver(formName, fields, copies) {
  if (!isProduction()) return { sent: false, status: STATUS.notSent, mode: 'local-only (not the production host)' };
  try { if (copies) copies(); } catch (e) { /* Netlify Forms is still the record */ }
  const body = new URLSearchParams({ 'form-name': formName, ...Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== null && v !== undefined && v !== '').map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)])) });
  try {
    const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return { sent: true, status: STATUS.sent, mode: 'netlify-forms' };
  } catch (e) { return { sent: false, status: STATUS.sendFailed, error: e.message, mode: 'netlify-forms' }; }
}

// ---------------- address: suggestions while typing + lookup ----------------
const cleanAddress = (s) => String(s || '').replace(/[^A-Za-z0-9 ,.#'\-/]/g, ' ').replace(/\s+/g, ' ').trim();
// The Census lookup needs a town plus state, or a ZIP. Everyone we serve is in Missouri, so add the state when it
// is missing, and when no town was typed either, try Columbia, where most of our jobs are.
const TOWN_AT_END = /\b(columbia|ashland|hallsville|centralia|sturgeon|harrisburg|rocheport|hartsburg|fulton|jefferson city|holts summit|new bloomfield|auxvasse|kingdom city|millersburg|boonville|new franklin|fayette|glasgow|mexico|moberly|california|tipton)\s*$/i;
function censusCandidates(text) {
  const t = cleanAddress(text); if (!t) return [];
  if (/\d{5}(-\d{4})?\s*$/.test(t) || /\b(MO|Missouri)\b/i.test(t)) return [t];
  return t.includes(',') || TOWN_AT_END.test(t) ? [`${t}, MO`] : [`${t}, Columbia, MO`, `${t}, MO`];
}
// "7401 E HIGHWAY WW, COLUMBIA, MO, 65201" -> "7401 E Highway WW, Columbia, MO 65201"
function tidyCensus(a) {
  const parts = String(a || '').split(',').map((x) => x.trim()).filter(Boolean);
  const title = (w) => (/^\d/.test(w) || (w.length <= 2 && !/^(ST|RD|DR|LN|CT|PL)$/.test(w)) ? w : w.charAt(0) + w.slice(1).toLowerCase());
  const nice = parts.map((part, i) => (i >= 2 ? part : part.split(' ').map(title).join(' ')));
  return nice.length >= 4 ? `${nice[0]}, ${nice[1]}, ${nice[2]} ${nice[3]}` : nice.join(', ');
}
// With only a state to go on, the Census geocoder will happily match the same street in a town across Missouri.
const inArea = (m) => m.lon >= REGION.area[0] && m.lat >= REGION.area[1] && m.lon <= REGION.area[2] && m.lat <= REGION.area[3];
// First Census match for any of the candidate address strings, or null. `areaOnly` keeps to the service area.
async function censusLookup(candidates, signal, areaOnly = true) {
  for (const c of candidates) {
    const v = validateAddress(cleanAddress(c)); if (!v.ok) continue;
    try {
      const r = await fetch(`/api/geocode?address=${encodeURIComponent(v.address)}`, { signal, credentials: 'omit' });
      const j = await r.json(); const m = ((j && j.matches) || []).find((x) => !areaOnly || inArea(x));
      if (m) return { label: tidyCensus(m.address), lon: m.lon, lat: m.lat, exact: true };
    } catch (e) { if (signal && signal.aborted) return null; }
  }
  return null;
}
// "1204 W Broadway, Columbia, MO 65203" and "1204 West Broadway, Columbia, MO" are the same address.
const LONG = { n: 'north', s: 'south', e: 'east', w: 'west', st: 'street', rd: 'road', dr: 'drive', ln: 'lane', ct: 'court', ave: 'avenue', blvd: 'boulevard', hwy: 'highway', pkwy: 'parkway', pl: 'place', cir: 'circle', ter: 'terrace', trl: 'trail', rte: 'route' };
const canon = (label) => String(label).toLowerCase().replace(/\b\d{5}\b\s*$/, '').split(/[^a-z0-9]+/).filter(Boolean).map((w) => LONG[w] || w).join(' ');

function attachSuggest(input, list, onPick) {
  let timer = null, timer2 = null, ctl = null, items = [], active = -1, lastQ = '';
  const close = () => { items = []; active = -1; list.innerHTML = ''; list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
  const paint = () => {
    list.innerHTML = items.map((s, i) => `<li role="option" id="sg-${i}" data-i="${i}" class="${i === active ? 'on' : ''}" aria-selected="${i === active}" data-testid="suggestion">${esc(s.label)}</li>`).join('');
    list.hidden = !items.length; input.setAttribute('aria-expanded', String(items.length > 0));
    if (active >= 0) input.setAttribute('aria-activedescendant', `sg-${active}`); else input.removeAttribute('aria-activedescendant');
  };
  const pick = (i) => { const s = items[i]; if (!s) return; input.value = s.label; close(); onPick(s); };
  input.addEventListener('input', () => {
    onPick(null);                                   // typed text no longer matches a picked address
    clearTimeout(timer); clearTimeout(timer2);
    if (ctl) ctl.abort();
    items.forEach((s) => { s.stale = true; });         // still shown until fresh results land, never kept past them
    const q = cleanAddress(input.value);
    if (q.replace(/^\d+[A-Za-z]?\s+/, '').length < 3 || q.length > 120) { close(); return; }
    const mine = new AbortController(); ctl = mine; lastQ = q;
    const live = () => lastQ === q && !mine.signal.aborted && document.activeElement === input;
    // Street names, fast.
    const streets = async (again) => {
      try {
        const r = await fetch(`/api/suggest?q=${encodeURIComponent(q)}${again ? '&retry=1' : ''}`, { signal: mine.signal, credentials: 'omit' });
        const j = await r.json();
        if (!live()) return;
        if (j.error) { if (!again) timer = setTimeout(() => streets(true), 800); return; }   // lookup hiccup: keep what is showing, try once more
        const top = items.filter((s) => s.census && !s.stale);
        items = [...top, ...(Array.isArray(j.suggestions) ? j.suggestions : []).filter((s) => !top.some((t) => canon(t.label) === canon(s.label)))].slice(0, 6); active = -1; paint();
      } catch (e) { /* aborted, offline or unavailable: typing still works */ }
    };
    timer = setTimeout(() => streets(false), 280);
    // The exact address from the Census geocoder, once a house number and street are typed and the typing pauses.
    if (/^\d+[A-Za-z]?\s+\S+\s+\S{2,}/.test(q)) timer2 = setTimeout(async () => {
      const hit = await censusLookup(censusCandidates(q), mine.signal);
      if (!live()) return;
      if (!hit) { if (items.some((s) => s.census)) { items = items.filter((s) => !s.census); active = -1; paint(); } return; }
      items = [{ ...hit, census: true }, ...items.filter((s) => !s.census && canon(s.label) !== canon(hit.label))].slice(0, 6); active = -1; paint();
    }, 650);
  });
  input.addEventListener('keydown', (e) => {
    if (list.hidden || !items.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % items.length; paint(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = active <= 0 ? items.length - 1 : active - 1; paint(); }
    else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); pick(active); }
    else if (e.key === 'Escape') close();
  });
  list.addEventListener('mousedown', (e) => { const li = e.target.closest('li'); if (li) { e.preventDefault(); pick(Number(li.dataset.i)); } });
  input.addEventListener('blur', () => setTimeout(close, 180));
}

// ---------------- the questions: one per screen ----------------
const LEAD_STEPS = ['timing', 'name', 'phone', 'contact', 'notes'];
function steps() {
  const s = ['what'];
  if (!st.demo.what || DEMO_FLOW.size[st.demo.what]) s.push('size');
  if (st.demo.what !== 'other') s.push('after');
  return [...s, 'address', ...LEAD_STEPS];
}
const stepId = () => steps()[Math.min(st.step, steps().length - 1)];
function next() { st.step = Math.min(st.step + 1, steps().length - 1); renderCard(true); }
function back() { if (st.step > 0) { st.step -= 1; renderCard(true); } }
function resetAll() {
  Object.assign(st, { step: 0, demo: { what: null, size: null, after: null }, sending: false, sent: null });
  st.lead.notes = '';
  renderCard(true);
}

const choiceLabel = (choices, id) => (choices.find((c) => c.id === id) || {}).label || '';
const demoWhat = () => DEMO_FLOW.what.find((w) => w.id === st.demo.what) || null;
const demoSize = () => DEMO_FLOW.size[st.demo.what] || null;
const demoAfter = () => DEMO_FLOW.after[st.demo.what] || DEMO_FLOW.after.default;

// Short line of what has been answered so far.
function trail() {
  const parts = [];
  const w = demoWhat(); if (w) parts.push(w.label);
  if (demoSize() && st.demo.size) parts.push(choiceLabel(demoSize().choices, st.demo.size));
  if (st.demo.after && st.demo.what !== 'other') parts.push(choiceLabel(demoAfter().choices, st.demo.after));
  return parts.length ? `<p class="wiz-trail" data-testid="wiz-trail">${parts.map(esc).join(' · ')}</p>` : '';
}

const choicesHtml = (choices, current) => `<div class="choices" role="radiogroup">${choices.map((c) => `<button type="button" role="radio" aria-checked="${current === c.id}" class="choice${current === c.id ? ' on' : ''}" data-val="${esc(c.id)}" data-testid="choice-${esc(c.id)}"><strong>${esc(c.label)}</strong>${c.hint ? `<span>${esc(c.hint)}</span>` : ''}</button>`).join('')}</div>`;
const continueBtn = (label = 'Continue', small = '') => `<p class="wiz-err" data-testid="wiz-err" aria-live="polite"></p><button type="submit" class="btn btn-primary btn-block" data-testid="wiz-next"><span>${esc(label)}</span>${small ? `<small>${esc(small)}</small>` : ''}</button>`;

// Each step returns { q, help, body }.
function stepView(id) {
  if (id === 'what') return { q: 'What is coming down?', body: `<div class="tiles" data-testid="tiles">${DEMO_FLOW.what.map((w) => `<button type="button" class="tile${st.demo.what === w.id ? ' on' : ''}" data-val="${w.id}" data-testid="tile-${w.id}"><strong>${esc(w.label)}</strong><span>${esc(w.blurb)}</span></button>`).join('')}</div>` };
  if (id === 'size') { const s = demoSize(); return { q: s.ask, help: 'A rough answer is fine. We measure on site.', body: choicesHtml(s.choices, st.demo.size) }; }
  if (id === 'after') { const a = demoAfter(); return { q: a.ask, body: choicesHtml(a.choices, st.demo.after) }; }
  if (id === 'address') return {
    q: 'Where is the property?', help: 'So we know where the job is.',
    body: `<form class="wiz-form" data-testid="address-form" novalidate>${addressField()}${continueBtn()}</form>`,
  };
  if (id === 'timing') return { q: 'When do you want it done?', body: choicesHtml(LEAD_FORM.timing, st.lead.timing) };
  if (id === 'name') return { q: 'Who should we ask for?', body: `<form class="wiz-form" data-testid="name-form" novalidate><label>Your name<input type="text" name="name" data-testid="lead-name" autocomplete="name" value="${esc(st.lead.name)}"></label>${continueBtn()}</form>` };
  if (id === 'phone') return {
    q: 'What is the best number to reach you?', help: 'We only use it to set up the visit and send your price.',
    body: `<form class="wiz-form" data-testid="phone-form" novalidate><label>Mobile phone<input type="tel" inputmode="tel" name="phone" data-testid="lead-phone" autocomplete="tel" value="${esc(st.lead.phone)}"></label><label><span>Email <em>(optional)</em></span><input type="email" name="email" data-testid="lead-email" autocomplete="email" value="${esc(st.lead.email)}"></label>${continueBtn()}</form>`,
  };
  if (id === 'contact') return { q: 'How should we reach you?', body: choicesHtml(LEAD_FORM.contact, st.lead.contact) };
  // notes: the last screen, with the send button
  return {
    q: 'Anything we should know?', help: 'Optional. Gate codes, access, utilities, the best time to visit.',
    body: `<form class="wiz-form" data-testid="lead-form" novalidate>
      <label class="sr-only" for="lead-notes">Notes</label><textarea id="lead-notes" name="notes" rows="3" data-testid="lead-notes">${esc(st.lead.notes)}</textarea>
      <div class="summary" data-testid="lead-summary"><span>${esc(`Demolition: ${demoWhat() ? demoWhat().label : ''}`)}</span><strong>Fixed price in writing</strong></div>
      ${isProduction() ? '' : `<div class="not-sent" data-testid="not-sent-banner">${esc(STATUS.notSent)} — preview only</div>`}
      ${continueBtn(st.sending ? 'Sending…' : 'Book my free site visit', 'We call or text back fast')}
      <p class="small light">By sending this you agree ATLAS can call and text you about your request. We use your details only to set up the visit and send your price. No spam, no selling your info.</p>
    </form>`,
  };
}
function addressField() {
  return `<label for="addr">Property address</label>
    <div class="suggest"><input id="addr" type="text" name="address" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Start typing your address" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="addr-list" data-testid="address-input" value="${esc(st.address)}"><ul id="addr-list" class="suggest-list" role="listbox" data-testid="suggestions" hidden></ul></div>
    <p class="wiz-note">Pick your address from the list as you type. Not there? Type it out with the town.</p>`;
}

function cardHtml() {
  if (st.sent) {
    const ok = st.sent.sent;
    return `<div class="wiz wiz-done" data-testid="wizard" data-step="done">
      <h2>${ok ? 'Got it.' : isProduction() ? 'That did not send.' : 'Preview only.'}</h2>
      <div class="lead-saved" data-testid="${ok ? 'lead-sent' : 'lead-saved'}"><strong>${esc(st.sent.status)}</strong></div>
      <p>${ok ? 'We walk the property with you, mark out the work and put the scope and a fixed price in writing.' : isProduction() ? 'Your answers are still here. Try again, or call or text and we will take it from there.' : 'Forms only send on deployatlas.com. Nothing was transmitted.'}</p>
      <div class="btn-row"><a class="btn btn-primary" href="${BRAND.phoneHref}">Call ${esc(BRAND.phone)}</a><a class="btn btn-ghost light" href="${BRAND.smsHref}">Text us</a></div>
      <p class="wiz-alt">${ok ? '<button type="button" class="link" data-testid="start-over">Send another job</button>' : '<button type="button" class="link" data-testid="retry-send">Back to my answers</button>'}</p>
    </div>`;
  }
  const ids = steps(); const id = stepId(); const v = stepView(id);
  const n = st.step + 1, total = ids.length;
  return `<div class="wiz" data-testid="wizard" data-step="${esc(id)}">
      <div class="wiz-top">${st.step > 0 ? '<button type="button" class="link back-link" data-testid="wiz-back">‹ Back</button>' : '<span class="wiz-kicker">Demolition</span>'}<span class="wiz-count" data-testid="wiz-count">${n} of ${total}</span></div>
      <div class="wiz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}" aria-label="Progress"><i style="width:${Math.round((n / total) * 100)}%"></i></div>
      ${trail()}
      <div class="wiz-step">
        <h2 class="wiz-q" data-testid="wiz-q">${esc(v.q)}</h2>
        ${v.help ? `<p class="wiz-help">${esc(v.help)}</p>` : ''}
        ${v.body}
      </div>
      ${st.step === 0 ? `<p class="wiz-alt small light">Not sure? Call or text <a href="${BRAND.phoneHref}">${esc(BRAND.phone)}</a>.</p>` : ''}
    </div>`;
}

function renderCard(moved) {
  const card = $('#tool'); if (!card) return;
  delete card.dataset.busy;
  card.innerHTML = cardHtml();
  bindCard(card);
  if (moved) {
    const top = card.getBoundingClientRect().top;
    if (top < 60 || top > window.innerHeight * 0.45) card.scrollIntoView({ block: 'start', behavior: 'instant' });
    const first = $('.wiz-form input:not([type=hidden]), .wiz-form textarea', card);
    if (first && window.matchMedia('(min-width: 861px)').matches) { first.focus(); try { first.setSelectionRange(first.value.length, first.value.length); } catch (e) { /* not a text field */ } }
  }
}

function bindCard(card) {
  const err = (msg) => { const el = $('[data-testid=wiz-err]', card); if (el) el.textContent = msg; };
  const pickThen = (btn, fn) => { if (card.dataset.busy) return; card.dataset.busy = '1'; $$('.choice, .tile', card).forEach((b) => b.classList.toggle('on', b === btn)); fn(btn.dataset.val); setTimeout(next, 170); };
  $('[data-testid=wiz-back]', card)?.addEventListener('click', back);
  $('[data-testid=start-over]', card)?.addEventListener('click', resetAll);
  $('[data-testid=retry-send]', card)?.addEventListener('click', () => { st.sent = null; renderCard(true); });
  if (st.sent) return;
  const id = stepId();

  if (id === 'address') {
    const input = $('#addr', card); let picked = st.geocode && st.geocode.label === st.address ? st.geocode : null;
    attachSuggest(input, $('#addr-list', card), (s) => { picked = s ? { label: s.label, lon: s.lon, lat: s.lat, source: s.census ? 'U.S. Census Bureau geocoder' : 'address suggestion' } : null; });
    $('[data-testid=address-form]', card).addEventListener('submit', (e) => {
      e.preventDefault();
      const text = cleanAddress(input.value);
      if (text.length < 5) { err('Type the property address, or at least the street and town.'); return; }
      st.address = text; st.geocode = picked; next();
    });
    return;
  }
  if (id === 'what') { $$('.tile', card).forEach((b) => b.addEventListener('click', () => pickThen(b, (v) => { if (st.demo.what !== v) { st.demo.size = null; st.demo.after = null; } st.demo.what = v; }))); return; }
  if (id === 'size') { $$('.choice', card).forEach((b) => b.addEventListener('click', () => pickThen(b, (v) => { st.demo.size = v; }))); return; }
  if (id === 'after') { $$('.choice', card).forEach((b) => b.addEventListener('click', () => pickThen(b, (v) => { st.demo.after = v; }))); return; }
  if (id === 'timing') { $$('.choice', card).forEach((b) => b.addEventListener('click', () => pickThen(b, (v) => { st.lead.timing = v; }))); return; }
  if (id === 'contact') { $$('.choice', card).forEach((b) => b.addEventListener('click', () => pickThen(b, (v) => { st.lead.contact = v; }))); return; }
  if (id === 'name') {
    $('[data-testid=name-form]', card).addEventListener('submit', (e) => { e.preventDefault(); const v = e.target.name.value.trim(); if (v.length < 2) { err('Tell us who to ask for.'); return; } st.lead.name = v.slice(0, 120); next(); });
    return;
  }
  if (id === 'phone') {
    $('[data-testid=phone-form]', card).addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = e.target.phone.value.trim(), email = e.target.email.value.trim();
      if (phone.replace(/\D/g, '').length < 10) { err('Enter a 10-digit phone number.'); return; }
      if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err('That email does not look right. Fix it or leave it blank.'); return; }
      st.lead.phone = phone.slice(0, 40); st.lead.email = email.slice(0, 200); next();
    });
    return;
  }
  if (id === 'notes') {
    $('[data-testid=lead-form]', card).addEventListener('submit', (e) => { e.preventDefault(); st.lead.notes = e.target.notes.value.trim().slice(0, 2000); sendLead(); });
  }
}

// ---------------- the one Get my price submission ----------------
async function sendLead() {
  if (st.sending) return;
  const L = st.lead; const property = (st.geocode && st.geocode.label) || st.address;
  const timing = L.timing || LEAD_FORM.timing[0].id, contact = L.contact || LEAD_FORM.contact[0].id;
  const w = demoWhat(); const size = demoSize() && st.demo.size ? choiceLabel(demoSize().choices, st.demo.size) : ''; const after = st.demo.what !== 'other' && st.demo.after ? choiceLabel(demoAfter().choices, st.demo.after) : '';
  const fields = { path: 'demolition', name: L.name, phone: L.phone, email: L.email, contact, address: st.address, timing, notes: L.notes, service: `Demolition: ${w ? w.label : ''}`, what: st.demo.what, size, after, property, source_mode: 'answered questions' };
  const leads = { form_name: 'estimate_consultation', name: L.name, phone: L.phone, email: L.email, address: st.address, service: st.demo.what, message: [L.notes, size && `Size: ${size}`, after && `Finish: ${after}`].filter(Boolean).join(' | '), timeline: timing, contact_pref: contact, property };
  st.sending = true; renderCard(false);
  const d = await deliver(DELIVERY.forms.lead, fields, () => { if (window.atlasLeads) window.atlasLeads.send(leads); });
  st.sending = false; st.sent = d;
  if (d.sent) { track('consultation_submit', { lead_path: fields.path, service: fields.service }); track('generate_lead', { lead_path: fields.path, service: fields.service }); }
  renderCard(true);
}

// ---------------- general contact form (bottom of the page) ----------------
function bindContactForm() {
  const f = $('[data-testid=contact-form]'); if (!f) return;
  const out = $('[data-testid=contact-status]');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = (n) => (f.elements[n].value || '').trim();
    const name = val('name'), phone = val('phone'), email = val('email'), message = val('message');
    const say = (msg, state) => { out.textContent = msg; out.dataset.state = state; };
    if (name.length < 2) return say('Add your name.', 'error');
    if (phone.replace(/\D/g, '').length < 10 && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return say('Add a phone number or an email so we can get back to you.', 'error');
    if (message.length < 3) return say('Tell us a little about the job.', 'error');
    if (!f.elements.sms_consent.checked) return say('Check the box so we can call or text you back, or call us at (573) 234-6641.', 'error');
    say('Sending…', 'loading');
    const payload = { form: 'contact', source: 'contact-form', name, phone, email, service: '', location: '', message, sms_consent: 'yes', formSource: 'Get my price page', page: location.pathname, referrer: document.referrer || '', timestamp: new Date().toISOString() };
    const d = await deliver(DELIVERY.forms.contact, { name, phone, email, message, sms_consent: 'yes', source: 'Get my price page' }, () => {
      if (window.atlasLeads) window.atlasLeads.send(payload);
      fetch('https://oihevxbiwggnnwsplkwx.supabase.co/functions/v1/web-intake', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(() => {});
    });
    if (d.sent) { track('contact_submit', {}); f.reset(); say('Sent. We get back to you fast.', 'ok'); } else say(isProduction() ? STATUS.sendFailed : `${STATUS.notSent} — forms only send on deployatlas.com.`, 'error');
  });
}

// ---------------- landing ----------------
function renderLanding() {
  $('#app').innerHTML = `
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <h1>Get your price.</h1>
        <p class="lead">Tell us what is coming down, one question at a time. A free site visit puts the price in writing.</p>
        <ul class="ticks"><li>About two minutes, start to finish</li><li>A fixed price in writing after we walk it</li><li>We tear it out, haul it off and put the site back</li><li>Serving ${esc(BRAND.city)} and 45 minutes around</li></ul>
        <p class="talk">Rather talk it through? Call or text <a href="${BRAND.phoneHref}">${esc(BRAND.phone)}</a>.</p>
      </div>
      <div class="hero-card" id="tool" data-testid="hero-card"></div>
    </div>
  </section>
  <section class="band contact" id="contact" data-testid="contact"><div class="wrap contact-grid">
    <div>
      <h2 class="h-bebas">Talk to us</h2>
      <p class="lead">Have a question, or a job that does not fit the questions above? Send a message and we get back to you fast.</p>
      <dl class="contact-list">
        <div><dt>Call or text</dt><dd><a class="big" href="${BRAND.phoneHref}" data-testid="contact-call">${esc(BRAND.phone)}</a><br><a href="${BRAND.smsHref}" data-testid="contact-text">Send a text</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:${esc(BRAND.email)}" data-testid="contact-email">${esc(BRAND.email)}</a></dd></div>
        <div><dt>Office</dt><dd>${esc(BRAND.office)}</dd></div>
        <div><dt>Service area</dt><dd>${esc(BRAND.serviceArea)}</dd></div>
      </dl>
    </div>
    <form class="contact-form" data-testid="contact-form" novalidate>
      <h3>Send a message</h3>
      <div class="two"><label>Your name<input type="text" name="name" autocomplete="name" data-testid="contact-name"></label><label>Phone<input type="tel" name="phone" inputmode="tel" autocomplete="tel" data-testid="contact-phone"></label></div>
      <label><span>Email <em>(optional)</em></span><input type="email" name="email" autocomplete="email" data-testid="contact-email-input"></label>
      <label>How can we help?<textarea name="message" rows="4" data-testid="contact-message"></textarea></label>
      <label class="consent"><input type="checkbox" name="sms_consent" value="yes" data-testid="contact-consent"><span>I agree that ATLAS Demolition &amp; Site Work may contact me about my project by phone call and text message at the number I provided, including calls and texts placed with automated technology or an artificial or prerecorded voice. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of any purchase. Prefer not to agree? Call us at <a href="${BRAND.phoneHref}">${esc(BRAND.phone)}</a>. See our <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="/terms" target="_blank" rel="noopener">Terms</a>.</span></label>
      <button type="submit" class="btn btn-primary" data-testid="contact-send">Send message</button>
      <p class="form-status" data-testid="contact-status" aria-live="polite"></p>
    </form>
  </div></section>
  <section class="band alt"><div class="wrap">
    <h2 class="h-bebas">What happens after</h2>
    <ol class="steps">
      <li><strong>Tell us about the job.</strong> Call, text or answer a few questions online. It takes about two minutes.</li>
      <li><strong>Free site visit.</strong> We walk the property with you and put the scope and price in writing.</li>
      <li><strong>We do the work.</strong> We call 811 before we dig and send photo updates while we work.</li>
      <li><strong>Walkthrough.</strong> We walk the finished job with you and clean up before we leave.</li>
    </ol>
  </div></section>`;
  renderCard(false);
  bindContactForm();
}

// ---------------- boot ----------------
if (!isAllowedHostname(location.hostname)) {
  $('#app').innerHTML = `<div class="blocked" data-testid="blocked">This page only runs on deployatlas.com or a local preview. Current host: ${esc(location.hostname)}.</div>`;
} else {
  renderLanding();
  // "Get my price" in the top bar and the phone action bar: back to the questions, keeping any answers.
  $$('.action-bar a[href="#tool"], .topbar a[href="#tool"]').forEach((l) => l.addEventListener('click', (e) => {
    e.preventDefault();
    const card = $('#tool'); if (card) card.scrollIntoView({ block: 'start', behavior: 'instant' });
  }));
}
