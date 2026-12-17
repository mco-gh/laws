// The page is complete without this file. It adds filters, links that open a law, copy buttons and settings.
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

// Ignore case, accents and curly quotes when searching.
const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'").toLowerCase().replace(/\s+/g, ' ').trim();

const form = $('#filters');
const fields = ['q', 'topic', 'who', 'tier'];
// Search a law's words, not its buttons.
const textOf = (el) => fold([$('summary', el), ...$$('.law-body > :not(.law-foot), .sources', el)].map((part) => part.textContent).join(' '));
const laws = $$('.law').map((el) => ({ el, text: textOf(el) }));
const visible = () => laws.filter(({ el }) => !el.hidden).map(({ el }) => el);

// ── Filters
function apply() {
  const f = Object.fromEntries(fields.map((k) => [k, form.elements[k].value.trim()]));
  const words = fold(f.q).split(' ').filter(Boolean);
  for (const { el, text } of laws) {
    const d = el.dataset;
    el.hidden = !((!f.topic || d.topic === f.topic) && (!f.tier || d.tier === f.tier)
      && (!f.who || d.who.split(' ').includes(f.who)) && words.every((w) => text.includes(w)));
  }
  for (const g of $$('.topic')) g.hidden = !$('.law:not([hidden])', g);
  const shown = visible().length;
  const filtered = fields.some((k) => f[k]);
  $('#result').textContent = filtered ? `${shown} of ${laws.length} laws` : `${laws.length} laws`;
  $('#clear').hidden = !filtered;
  $('#empty').hidden = shown > 0;
  labelToggle();
  return f;
}

function save(f) {
  const p = new URLSearchParams(fields.filter((k) => f[k]).map((k) => [k, f[k]])).toString();
  history.replaceState(null, '', location.pathname + (p && `?${p}`) + location.hash);
}

function load() {
  const p = new URLSearchParams(location.search);
  for (const k of fields) {
    const field = form.elements[k];
    field.value = p.get(k) ?? '';
    if (field.selectedIndex === -1) field.value = '';
  }
  apply();
}

function labelToggle() {
  const v = visible();
  $('#toggle-all').textContent = v.length && v.every((el) => el.open) ? 'Close all' : 'Open all';
}

// Open the law a link points to, clearing filters that would hide it.
function openTarget() {
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!el?.matches('.law')) return;
  if (el.hidden) { form.reset(); save(apply()); }
  el.open = true;
  el.scrollIntoView();
  $('summary', el).focus({ preventScroll: true });
}

form.hidden = false;
form.addEventListener('input', () => save(apply()));
form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('reset', () => setTimeout(() => save(apply())));
$('#clear').addEventListener('click', () => $('#q').focus());
$('#toggle-all').addEventListener('click', () => {
  const open = $('#toggle-all').textContent === 'Open all';
  for (const el of visible()) el.open = open;
});
for (const { el } of laws) el.addEventListener('toggle', labelToggle);

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const href = a.getAttribute('href');
  if (href.startsWith('?')) { // a link that sets filters
    e.preventDefault();
    history.pushState(null, '', a.href);
    load();
    $('#laws').scrollIntoView();
    $('#topic').focus({ preventScroll: true });
  } else if (href === location.hash) { // the same law again: no hashchange fires
    openTarget();
  }
});
addEventListener('hashchange', openTarget);
addEventListener('popstate', load);

for (const b of $$('[data-copy]')) {
  b.hidden = false;
  b.addEventListener('click', async () => {
    const url = `${location.origin}${location.pathname}#${b.dataset.copy}`;
    try { await navigator.clipboard.writeText(url); } catch { prompt('Copy this link', url); return; }
    b.textContent = 'Copied';
    setTimeout(() => { b.textContent = 'Copy link'; }, 2000);
  });
}

load();
openTarget();

// Print every law in full, then put the page back.
let closed = [];
addEventListener('beforeprint', () => { closed = visible().filter((el) => !el.open); for (const el of closed) el.open = true; });
addEventListener('afterprint', () => { for (const el of closed) el.open = false; });

// ── Settings
const schemeMeta = $('meta[name="color-scheme"]');
const themeColor = () => { $('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor; };
for (const input of $$('#scheme input')) {
  input.checked = input.value === schemeMeta.content;
  input.addEventListener('change', () => {
    schemeMeta.content = input.value;
    try { localStorage.setItem('laws:scheme', input.value); } catch {}
    themeColor();
  });
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', themeColor);
themeColor();
// Browsers without `command` buttons
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  $('[commandfor="settings"]').addEventListener('click', () => $('#settings').showModal());
}
