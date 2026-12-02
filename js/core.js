/* ==========================================================================
   Core runtime: state, router, sheets, helpers
   ========================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const I = (n, c = '') => `<i data-lucide="${n}"${c ? ` class="${c}"` : ''}></i>`;
const icons = () => { try { window.lucide && lucide.createIcons(); } catch (e) {} };
const QS = new URLSearchParams(location.search);
const EMBED = QS.has('embed');

/* ---------- App state (persisted outside embed mode) ---------- */
const S = {
  authed: false, role: 'Member', lang: 'English',
  subs: new Set(['governing', 'culture', 'livelihoods']),
  friends: new Set(['Wijay', 'Khanjan']), requests: new Set(),
  liked: {}, saved: new Set(), read: new Set(), cleared: false,
  myThreads: [], replies: {}, dms: {}, submissions: JSON.parse(JSON.stringify(typeof SUBMISSIONS !== 'undefined' ? SUBMISSIONS : [])),
  settings: { push:1, notifyReplies:1, notifyFollowed:1, notifyNew:1, notifyMod:1, notifyFriends:1, notifyUploads:1, showFriends:1, showActivity:1, showDirectory:1, wifiOnly:1, freq:'instant' },
  offline: [], outbox: [
    { id: 1, t: 'Field note: pond desilting at Anantapur', k: 'Story', st: 'done', when: 'Yesterday' },
    { id: 2, t: 'Photo: village sacred grove', k: 'Image', st: 'failed', when: '2 h ago' },
    { id: 3, t: 'Comment on the handpumps thread', k: 'Comment', st: 'pending', when: 'Just now' }
  ], convos: [
    { id: 1, t: 'Our village handpumps run dry every summer', when: '2 days ago', draft: false },
    { id: 2, t: 'Lantana is choking our grazing grounds', when: 'Last week', draft: false },
    { id: 3, t: 'Women have no say in how the commons are managed', when: 'Saved draft', draft: true }
  ], following: [], reports: [
    { id: 1, ty: 'Comment', t: '“This is all nonsense, ignore the gram sabha.”', by: 'Ravi K.', why: 'Abusive or harassing language', when: '1 h ago', st: 'Pending', log: '' },
    { id: 2, ty: 'Discussion', t: 'Buy cheap fodder online - click here', by: 'promo_bot', why: 'Spam or promotional content', when: 'Yesterday', st: 'Pending', log: '' },
    { id: 3, ty: 'Comment', t: 'Share your phone number and address here', by: 'Anita R.', why: 'Shares someone’s private information', when: '3 days ago', st: 'Under review', log: '' }
  ],
  onboarded: false
};
const KEY = 'ic-mobile-v2';
const roleLabel = r => ({ Member: 'Registered User', CRP: 'Community Resource Person', Moderator: 'Moderator', Admin: 'Admin User' })[r] || r;
function seedMine() { if (S.authed && !S.seededMine) { S.seededMine = 1; S.myThreads = JSON.parse(JSON.stringify(SEED_MINE)).concat(S.myThreads); } }
function load() {
  if (EMBED) {
    S.authed = QS.get('auth') === '1';
    if (QS.get('role')) S.role = QS.get('role');
    if (QS.get('lang')) S.lang = QS.get('lang');
    seedMine();
    return;
  }
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (!o) return;
    Object.assign(S, o, { settings: Object.assign({}, S.settings, o.settings || {}),  subs:new Set(o.subs), friends:new Set(o.friends), requests:new Set(o.requests), saved:new Set(o.saved), read:new Set(o.read) });
  } catch (e) {}
  seedMine();
}
function save() {
  if (EMBED) return;
  try { localStorage.setItem(KEY, JSON.stringify({ ...S, subs:[...S.subs], friends:[...S.friends], requests:[...S.requests], saved:[...S.saved], read:[...S.read] })); } catch (e) {}
}
load();

/* ---------- Translations (tab bar + greeting only — demo of multilingual shell) ---------- */
const LANGS = [['English','EN','English'],['हिन्दी','HI','Hindi'],['ಕನ್ನಡ','KN','Kannada'],['తెలుగు','TE','Telugu']];
const TR = {
  'English': { home:'Home', discuss:'Discuss', chat:'Chat', resources:'Resources', community:'Community', hi:'Namaste' },
  'हिन्दी': { home:'होम', discuss:'चर्चा', chat:'चैट', resources:'संसाधन', community:'समुदाय', hi:'नमस्ते' },
  'ಕನ್ನಡ': { home:'ಮುಖಪುಟ', discuss:'ಚರ್ಚೆ', chat:'ಚಾಟ್', resources:'ಸಂಪನ್ಮೂಲ', community:'ಸಮುದಾಯ', hi:'ನಮಸ್ಕಾರ' },
  'తెలుగు': { home:'హోమ్', discuss:'చర్చ', chat:'చాట్', resources:'వనరులు', community:'సంఘం', hi:'నమస్కారం' }
};
const T = k => (TR[S.lang] || TR.English)[k] || TR.English[k];

/* ---------- Helpers ---------- */
const TINTS = ['#2f6f68','#a0674a','#3f7a8c','#7a4fa3','#9a7b1c','#c2416b','#2f6fb0','#3d8a4f','#5b6470'];
const tint = n => { let h = 0; for (const c of String(n)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return TINTS[h % TINTS.length]; };
const ini = n => { const p = String(n).trim().split(/\s+/); return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); };
const avMe = (cls = '') => `<span class="avatar ${cls} pimg"><img src="assets/img/avatar-me.svg" alt="${esc(ME.name)}"></span>`;
/* the signed-in member ('You' or their own name) always shows their profile photo, like the profile page */
const av = (n, cls = '') => n === 'Anonymous'
  ? `<span class="avatar ${cls}" style="background:#6b6e62">?</span>`
  : (n === 'You' || n === ME.name) ? avMe(cls)
  : `<span class="avatar ${cls}" style="background:linear-gradient(135deg,${tint(n)},${tint(n)}cc)">${esc(ini(n))}</span>`;
const MARK = `<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><g style="mix-blend-mode:multiply"><circle cx="15" cy="16" r="10" fill="#01796f"/><circle cx="26" cy="16" r="10" fill="#a89c50"/><circle cx="20.5" cy="26" r="10" fill="#2a9d8f"/></g></svg>`;
const themeTag = k => { const t = THEME[k] || THEME.others; return `<span class="tag" style="--tags:${t.soft};--tagc:${t.color}">${esc(t.short)}</span>`; };
const toKey = n => (THEMES.find(t => t.name === n || t.short === n) || THEME.others).key;
const allThreads = () => S.myThreads.concat(THREADS);
const findThread = id => allThreads().find(t => t.id === id);
const lvl = l => l ? `<span class="lv">${l}</span>` : '';
const imgFail = `onerror="this.remove()"`;

function trow(t) {
  const th = THEME[t.th] || THEME.others;
  return `<button class="trow" data-go="/thread/${t.id}">
    ${av(t.by)}
    <div class="tx">
      <div class="thead"><div class="tags">${themeTag(t.th)}${t.mine ? '<span class="tag" style="--tags:#e6f3f1;--tagc:#015c54">Yours</span>' : ''}</div><div class="st"><b>${t.r}</b><span>${t.r === 1 ? 'Reply' : 'Replies'}</span></div></div>
      <h3>${esc(t.t)}</h3>
      ${t.ai ? `<div class="ai-snip"><b>${I('sparkles')} Platform Assistant</b>The Great Backyard Bird Count is an annual citizen-science event where volunteers count birds they see and report them online.</div>` : ''}
      <div class="meta"><span>by <b>${esc(t.by)}</b></span>${t.st ? `<span class="dot"></span><span>${I('map-pin')} ${esc(t.st)}</span>` : ''}<span class="dot"></span><span>${esc(t.when)}</span></div>
    </div>
  </button>`;
}

/* Empty-state illustration: a village pond scene seen through a magnifier */
const EMPTY_REPORTS_ART = `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="No reports">
  <ellipse cx="120" cy="156" rx="104" ry="12" fill="#e6f3f1"/>
  <circle cx="120" cy="88" r="76" fill="#eef6f3"/>
  <circle cx="190" cy="48" r="13" fill="#f3e9ab"/>
  <path d="M30 140c18-24 44-32 68-24 16 6 26 4 42-6 22-14 52-10 76 30z" fill="#cde8e1"/>
  <path d="M12 154c26-18 58-20 86-10 26 9 50 4 76-8 22-10 46-6 58 18z" fill="#8ccbbf"/>
  <rect x="38" y="116" width="7" height="30" rx="3" fill="#8a6a45"/>
  <circle cx="41" cy="106" r="18" fill="#2a9d8f"/><circle cx="30" cy="116" r="11" fill="#01796f"/><circle cx="53" cy="115" r="11" fill="#2a9d8f"/>
  <rect x="196" y="122" width="5" height="22" rx="2.5" fill="#8a6a45"/>
  <circle cx="198.5" cy="116" r="12" fill="#01796f"/>
  <path d="M120 38l36 13v28c0 24-15 41-36 49-21-8-36-25-36-49V51z" fill="#fff" stroke="#015c54" stroke-width="6" stroke-linejoin="round"/>
  <path d="M104 86l12 12 22-25" fill="none" stroke="#a89c50" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M70 40q5-6 10 0M82 30q4-5 8 0" stroke="#015c54" fill="none" stroke-width="2" stroke-linecap="round"/>
  <path d="M168 24v8M164 28h8M60 82v8M56 86h8" stroke="#a89c50" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;
const EMPTY_SEARCH_ART = `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nothing found">
  <ellipse cx="120" cy="156" rx="104" ry="12" fill="#e6f3f1"/>
  <circle cx="120" cy="88" r="76" fill="#eef6f3"/>
  <circle cx="66" cy="54" r="13" fill="#f3e9ab"/>
  <path d="M30 140c18-24 44-32 68-24 16 6 26 4 42-6 22-14 52-10 76 30z" fill="#cde8e1"/>
  <path d="M12 154c26-18 58-20 86-10 26 9 50 4 76-8 22-10 46-6 58 18z" fill="#8ccbbf"/>
  <rect x="50" y="108" width="7" height="32" rx="3" fill="#8a6a45"/>
  <circle cx="53" cy="98" r="19" fill="#2a9d8f"/><circle cx="41" cy="109" r="12" fill="#01796f"/><circle cx="66" cy="108" r="12" fill="#2a9d8f"/>
  <rect x="94" y="120" width="5" height="22" rx="2.5" fill="#8a6a45"/>
  <circle cx="96.5" cy="114" r="12" fill="#01796f"/>
  <ellipse cx="124" cy="146" rx="30" ry="7" fill="#7fb8d8"/>
  <path d="M108 146h16M126 148h12" stroke="#fff" stroke-width="1.8" opacity=".75" stroke-linecap="round"/>
  <path d="M96 52q5-6 10 0M110 42q4-5 8 0" stroke="#015c54" fill="none" stroke-width="2" stroke-linecap="round"/>
  <circle cx="152" cy="94" r="31" fill="#fff" fill-opacity=".82" stroke="#015c54" stroke-width="7"/>
  <path d="M175 117l27 27" stroke="#015c54" stroke-width="11" stroke-linecap="round"/>
  <text x="152" y="107" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="900" font-size="36" fill="#a89c50">?</text>
  <path d="M206 48v10M201 53h10M30 92v8M26 96h8" stroke="#a89c50" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;
function trow2(t) {
  const sn = t.snip ? t.snip : t.ai ? 'The Great Backyard Bird Count (GBBC) is an annual citizen-science event in which volunteers count the birds they see over a few days each February and report them online, helping build a picture of bird…' : '';
  const v = t.v || 1, th = THEME[t.th] || THEME.others;
  return `<button class="tcardx" style="--tc:${th.color}" data-go="/thread/${t.id}">
    <div class="tc-h">${av(t.mine ? ME.name : t.by)}<div class="tc-who"><b>@${esc(String(t.mine ? ME.name : t.by).toLowerCase().replace(/\s+/g, '_'))}</b><small>${t.st ? esc(t.st) + ' · ' : ''}${esc(t.when)}</small></div></div>
    <h3>${esc(t.t)}</h3>
    ${sn ? `<p class="tc-sn"><b>${I('sparkles')} Platform Assistant</b> ${esc(sn)}</p>` : ''}
    <div class="tags">${themeTag(t.th)}${t.sub ? `<span class="tag">${esc(t.sub)}</span>` : ''}${t.mine ? '<span class="tag" style="--tags:#e6f3f1;--tagc:#015c54">New · via Chat with us</span>' : ''}</div>
    <div class="tc-f"><span class="tc-s">${I('message-square')} <b>${t.r}</b> ${t.r === 1 ? 'reply' : 'replies'}</span><span class="tc-s">${I('users-round')} <b>${v}</b> ${v === 1 ? 'voice' : 'voices'}</span>${I('chevron-right', 'tc-go')}</div>
  </button>`;
}
const imgBox = (src, extra = '', inner = '') => `<div class="imgbox" ${extra}>${src ? `<img src="${src}" alt="" loading="lazy" ${imgFail}>` : ''}${inner}</div>`;

/* ---------- Toast & sheets ---------- */
let toastT;
function toast(msg, ic = 'check') {
  const t = $('#toast'); t.innerHTML = I(ic) + esc(msg); icons();
  t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
}
function sheet(html, onOpen) {
  const o = $('#overlay');
  o.innerHTML = `<div class="sheet" role="dialog"><div class="grab"></div>${html}</div>`;
  icons(); requestAnimationFrame(() => o.classList.add('open'));
  if (onOpen) onOpen($('.sheet', o));
}
function closeSheet() { const o = $('#overlay'); o.classList.remove('open'); }
function needAuth(msg = 'Sign in to join the conversation') {
  if (S.authed) return true;
  sheet(`<div class="center"><div class="modal-ic">${I('lock-keyhole')}</div><h2>${esc(msg)}</h2><p class="sub">Create a free account or sign in with a one-time password sent to your mobile.</p></div>
    <div class="acts"><button class="btn btn-primary block" data-go="/login" data-close>${I('log-in')} Sign in</button><button class="btn btn-outline block" data-go="/register" data-close>Create account</button><button class="btn btn-ghost block" data-close>Not now</button></div>`);
  return false;
}
function confirmSheet({ title, text, ok = 'Confirm', danger, icon = 'trash-2', onOk }) {
  sheet(`<div class="center cf"><div class="modal-ic ${danger ? 'red' : ''}">${I(icon)}</div><h2>${esc(title)}</h2><p class="sub">${esc(text)}</p></div>
    <div class="acts cfrow"><button class="btn btn-outline" data-close>Cancel</button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="cf-ok">${esc(ok)}</button></div>`,
    s => $('#cf-ok', s).onclick = () => { closeSheet(); onOk && onOk(); });
}
function langSheet() {
  sheet(`<h2>Language</h2><p class="sub">Choose your interface language. Posts can be written and read in any of these.</p>
    <div class="lsw">${LANGS.map(([n, c, en]) => `<button class="${S.lang === n ? 'on' : ''}" data-lang="${n}"><span>${n}</span><small>${en}${S.lang === n ? ' · selected' : ''}</small></button>`).join('')}</div>`,
    s => $$('[data-lang]', s).forEach(b => b.onclick = () => { S.lang = b.dataset.lang; save(); closeSheet(); renderTabs(); render(true); toast('Language set to ' + S.lang, 'languages'); }));
}

/* ---------- Bars ---------- */
const unreadCount = () => S.authed ? notifs().filter(n => !S.read.has(n.id)).length : 0;
function rootBar() {
  const n = unreadCount();
  return `<div class="appbar">
    <button class="avbtn ${S.authed ? 'pav' : 'guest'}" data-go="/me" aria-label="Account">${S.authed ? '<span class="avatar"><img src="assets/img/avatar-me.svg" alt="' + esc(ME.name) + '"></span>' : I('user-round')}</button>
    <button class="brand" data-tab="/home"><b>Indian Commoner</b></button>
    <button class="ibtn" data-go="/search" aria-label="Search">${I('search')}</button>
    <button class="ibtn" data-go="/notifications" aria-label="Notifications">${I('bell')}${n ? `<span class="dot">${n}</span>` : ''}</button>
    
  </div>`;
}
const bar = (title, right = '', left = `<button class="ibtn" data-back aria-label="Back">${I('chevron-left')}</button>`) =>
  `<div class="appbar">${left}<div class="ttl">${esc(title)}</div>${right || '<span style="width:40px;flex:none"></span>'}</div>`;
const shareBtn = `<button class="ibtn" data-act="share" aria-label="Share">${I('share-2')}</button>`;

/* ---------- Router ---------- */
const routes = [];
function R(pattern, fn) {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '$');
  routes.push({ re, keys, fn });
}
let stack = [], nav = { dir: 'init' };
function setHash(p) { if (location.hash === '#' + p) render(); else location.hash = '#' + p; }
function go(p) { nav = { dir: 'push' }; setHash(p); }
function tabTo(p) { nav = { dir: 'tab' }; setHash(p); }
function replace(p) { nav = { dir: 'replace' }; setHash(p); }
function back(fb) {
  if (stack.length > 1) { stack.pop(); nav = { dir: 'back' }; setHash(stack[stack.length - 1]); }
  else { nav = { dir: 'tab' }; setHash(fb || '/home'); }
}
const TAB_FOR = { home:0, discuss:1, resources:3, community:4 };
function renderTabs(active) {
  const tb = $('#tabbar'); if (!tb) return;
  const items = [['home','house'],['discuss','messages-square'],['chat','message-circle-more'],['resources','library-big'],['community','users-round']];
  tb.innerHTML = items.map(([k, ic]) => k === 'chat'
    ? `<button class="tab fab" data-chat aria-label="Chat with us"><div class="fb">${I(ic)}</div></button>`
    : `<button class="tab ${active === k ? 'on' : ''}" data-tab="/${k}">${I(ic)}<span>${T(k)}</span></button>`).join('');
  tb.classList.remove('over'); icons(); tb.dataset.active = active || '';
}
function render(force) {
  const cur = location.hash.slice(1) || '/splash';
  if (!force) {
    if (nav.dir === 'push') { if (stack[stack.length - 1] !== cur) stack.push(cur); }
    else if (nav.dir === 'replace') stack[Math.max(stack.length - 1, 0)] = cur;
    else if (nav.dir !== 'back') stack = [cur];
  }
  const dir = nav.dir; nav = { dir: 'init' };
  const [path, qs] = cur.split('?'); const q = Object.fromEntries(new URLSearchParams(qs || ''));
  let match = null, params = {};
  for (const r of routes) { const m = path.match(r.re); if (m) { match = r; r.keys.forEach((k, i) => params[k] = decodeURIComponent(m[i + 1])); break; } }
  if (!match) { match = { fn: () => ({ html: bar('Not found') + `<div class="empty"><div class="eic">${I('compass')}</div><h3>We couldn’t find that page</h3><p>The screen you opened doesn’t exist.</p><button class="btn btn-primary" data-tab="/home">Go home</button></div>` }) }; params = {}; }
  closeSheet();
  const res = match.fn(params, q) || {};
  const view = document.createElement('div');
  view.className = 'view' + (dir === 'push' ? ' enter' : dir === 'back' ? ' fade' : ' fade');
  if (res.cls) view.classList.add(res.cls);
  view.innerHTML = res.html || '';
  const scr = $('#screen'); scr.innerHTML = ''; scr.appendChild(view);
  const tb = $('#tabbar');
  tb.classList.toggle('hide', !res.tab);
  if (res.tab && tb.dataset.active !== res.tab) renderTabs(res.tab);
  document.querySelector('.statusbar').classList.toggle('hide', false);
  document.querySelector('.statusbar').classList.toggle('on-black', !!res.black);
  document.querySelector('.statusbar').classList.toggle('dark', res.cls === 'splash');
  document.querySelector('.statusbar').classList.toggle('on-white', res.cls === 'welcome');
  { const sb = document.querySelector('.statusbar'); sb.style.background = ''; sb.style.color = ''; }
  icons();
  if (res.mount) res.mount(view, q, params);
  const sc = $('.scroll', view); if (sc) sc.scrollTop = 0;
  const SCR = +QS.get('scroll') || 0;   // design-board helper: open a screen scrolled down
  if (SCR && !window._scrolled && sc) { window._scrolled = 1; setTimeout(() => sc.scrollTop = SCR, 350); }
}
window.addEventListener('hashchange', () => render());

/* ---------- Global event delegation ---------- */
const ACT = {};
document.addEventListener('click', e => {
  const d = $('#device'); if (!d.contains(e.target)) return;
  if (e.target.id === 'overlay') { closeSheet(); return; }
  const el = e.target.closest('[data-go],[data-tab],[data-back],[data-act],[data-close],[data-chat],[data-sheet]');
  if (!el) return;
  if (el.hasAttribute('data-close')) closeSheet();
  if (el.dataset.chat !== undefined) { e.preventDefault(); if (S.authed) go('/chat'); else needAuth('Sign in to chat with us'); return; }
  if (el.dataset.go) { go(el.dataset.go); return; }
  if (el.dataset.tab) { tabTo(el.dataset.tab); return; }
  if (el.hasAttribute('data-back')) { back(el.dataset.back || undefined); return; }
  if (el.dataset.act && ACT[el.dataset.act]) ACT[el.dataset.act](el, e);
});
ACT.share = () => toast('Link copied to clipboard', 'link');
ACT.lang = () => langSheet();

/* ---------- Boot ---------- */
function fitDevice() {   // scale the phone frame to the browser window on desktop
  const s = Math.min(1, (innerHeight - 24) / 892, (innerWidth - 24) / 440);
  document.documentElement.style.setProperty('--fit', Math.max(.4, s).toFixed(3));
}
function boot() {
  fitDevice(); addEventListener('resize', fitDevice);
  const clock = $('.statusbar .time'); if (clock) clock.textContent = '9:41';
  if (EMBED) document.body.classList.add('embed');
  if (!EMBED && !S.authed) { window.__fromLogout = !!S.onboarded; location.hash = '#/splash'; }   // signed-out visitors always start from the splash
  else if (!location.hash) location.hash = (EMBED || S.onboarded) ? '#/home' : '#/splash';
  render();
  const SH = QS.get('sheet');   // design-board helper: open a bottom sheet on load
  if (SH) setTimeout(() => {
    if (SH === 'lang') langSheet();
    else if (SH === 'report') ACT.report();
    else if (SH === 'gate') needAuth('Sign in to reply to this topic');
    else if (SH === 'lawfilter') { const b = $('#lw-f'); b && b.click(); }
    else if (SH === 'attach') ACT.cplus && ACT.cplus();
  }, 700);
}
