/* ==========================================================================
   Screens A - onboarding, auth, home, discuss, themes, states, thread, chat, map
   ========================================================================== */
const ageDays = w => { const m = /(\d+)\s*(hour|day|week|month|year)/.exec(w || ''); if (!m) return /just/.test(w) ? 0 : 999; return +m[1] * ({ hour:.04, day:1, week:7, month:30, year:365 }[m[2]]); };
const ytThumb = id => `<div class="vthumb"><img src="${yt(id)}" alt="" loading="lazy" ${imgFail}><span class="play">${I('play')}</span></div>`;
const vcard = (v, full) => `<button class="vcard ${full ? 'full' : ''}" data-go="${webUrl('https://www.youtube.com/watch?v=' + v.id, v.t)}">${ytThumb(v.id)}<span class="vsrc">${I('youtube')} YouTube</span><div class="vbody"><h3>${esc(v.t)}</h3><div class="vby">${I('circle-user-round')} ${esc(v.src)}</div><div class="vfoot"><div class="tags">${v.th.slice(0, 2).map(themeTag).join('')}</div><span class="vwatch">Watch ${I('arrow-up-right')}</span></div></div></button>`;

/* ---------------------------- Splash / onboarding ---------------------------- */
R('/splash', () => ({
  cls: 'splash', html: `<h1 class="sp-word" aria-label="Indian Commoner"><span class="tl"><b class="ghost">Indian Commoner</b><b class="ty typing" id="spa"></b></span></h1>`,
  mount() {
    /* typewriter effect on a single line; the cursor keeps blinking at the end */
    const T = 'Indian Commoner', el = $('#spa'); let n = 0;
    const tick = () => { if (!document.getElementById('spa')) return; if (n < T.length) { el.textContent = T.slice(0, ++n); setTimeout(tick, 100); } };
    setTimeout(tick, 550);
    if (!EMBED || window.__fromLogout) { const lo = window.__fromLogout; window.__fromLogout = false; setTimeout(() => { if (location.hash.startsWith('#/splash')) replace(lo ? '/welcome' : (S.onboarded ? '/home' : '/onboarding')); }, 3400); }
  }
}));

const onbMap = () => {
  const X = lng => 14 + (lng - 68) / 30 * 232, Y = lat => 12 + (37.5 - lat) / 31.5 * 262;
  const poly = INDIA_OUTLINE.map(([la, ln]) => X(ln).toFixed(1) + ',' + Y(la).toFixed(1)).join(' ');
  const pins = STATES.slice(0, 9).map(st => { const x = X(st.lng), y = Y(st.lat), r = 9 + Math.sqrt(st.c) * 1.9; return `<g><circle cx="${x}" cy="${y}" r="${r + 4}" fill="#01796f" fill-opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${st.c > 9 ? '#015c54' : '#2a9d8f'}" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="${r > 14 ? 12 : 10}" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${st.c}</text></g>`; }).join('');
  return `<svg viewBox="0 0 260 290" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><polygon points="${poly}" fill="#fff" stroke="#9fcfc4" stroke-width="2" stroke-linejoin="round" style="filter:drop-shadow(0 18px 24px rgba(111,102,32,.28))"/>${pins}</svg>`;
};
const ONB = [
  { bg: 'linear-gradient(180deg,#f8f9f4 0%,#d9efeb 38%,#f2f8f4 100%)', h: 'Talk about the <em>commons</em>, in your language', p: 'Ask a question, share what you saw in the field, or describe a problem in your village - type, speak or attach photos.',
    art: () => `<img class="onb-photo" src="assets/img/hero-home.jpg" alt="Community members discussing the commons">` },
  { bg: 'linear-gradient(180deg,#f8f9f4 0%,#f5efcf 38%,#faf8ec 100%)', h: 'Explore conversations <em>by place</em>', p: 'See where commoners are talking - from Andhra Pradesh to Meghalaya - and open any state to read its discussions.',
    art: () => `<img class="onb-photo" src="assets/img/about-hero.jpg" style="object-position:30% center" alt="Community members by a lake">` },
  { bg: 'linear-gradient(180deg,#f8f9f4 0%,#dde9f7 38%,#f3f7fb 100%)', h: 'Learn from a <em>curated library</em>', p: 'Videos, podcasts, webinars, news and 30+ laws and regulations on commons - each tagged to the eight forum themes.',
    art: () => `<img class="onb-photo" src="assets/img/purpose-hero.jpg" style="object-position:58% center" alt="Villagers learning together">` }
];
R('/onboarding', (p, q) => {
  const i = Math.min(+(q.i || 0), 2), s = ONB[i];
  return { html: `<div class="appbar flat"><span class="sp"></span>${i < 2 ? '<button class="btn btn-ghost sm" data-go="/welcome">Skip</button>' : ''}</div>
    <div class="onb"><div class="art" style="background:${s.bg}"><div class="blob"></div><div class="illus">${s.art()}</div></div>
    <div class="txt"><h2>${s.h}</h2><p>${s.p}</p></div>
    <div class="dots">${[0, 1, 2].map(k => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
    <div class="foot">${i > 0 ? `<button class="ibtn" style="width:54px;height:54px" data-act="onb-prev" data-i="${i}" aria-label="Back">${I('arrow-left')}</button>` : ''}<button class="btn btn-primary block" style="height:54px" data-act="onb-next" data-i="${i}">${i < 2 ? 'Next' : 'Get started'} ${I('arrow-right')}</button></div></div>` };
});
ACT['onb-next'] = el => { const i = +el.dataset.i; if (i < 2) replace('/onboarding?i=' + (i + 1)); else go('/welcome'); };
ACT['onb-prev'] = el => replace('/onboarding?i=' + (+el.dataset.i - 1));

R('/welcome', () => ({
  cls: 'welcome', html: `<div class="wl2">
    <div class="wl2-top"><b>Indian Commoner</b><button class="wl2-lang" data-act="lang" aria-label="Language">${I('languages')} ${LANGS.find(l => l[0] === S.lang)[1]}</button></div>
    <div class="wl2-img"><img src="assets/img/hero-home.jpg" alt=""></div>
    <div class="wl2-txt"><h1>Security, Sustainability,<br>Sovereignty</h1>
      <p>A forum for people and organisations who care about the commons - our shared lands, waters, forests and knowledge.</p></div>
    <div class="wl2-btns">
      <button class="btn btn-light block" data-go="/login">Sign in with mobile or email</button>
      <button class="btn block wl2-ghost" data-go="/register">Create an account</button>
      <button class="wl2-guest" data-act="guest">Continue as guest ${I('arrow-right')}</button>
    </div></div>`
}));
ACT.guest = () => { S.onboarded = true; save(); tabTo('/home'); };

/* ---------------------------- Login / Register ---------------------------- */
function otpWire(root, onDone) {
  const boxes = $$('.otp input', root);
  boxes.forEach((b, i) => {
    b.addEventListener('input', () => { b.value = b.value.replace(/\D/g, '').slice(0, 1); b.classList.toggle('f', !!b.value); if (b.value && boxes[i + 1]) boxes[i + 1].focus(); onDone && onDone(boxes.every(x => x.value)); });
    b.addEventListener('keydown', e => { if (e.key === 'Backspace' && !b.value && boxes[i - 1]) boxes[i - 1].focus(); });
  });
}
const otpRow = (fill = '') => `<div class="otp">${[0, 1, 2, 3, 4, 5].map(i => `<input inputmode="numeric" maxlength="1" value="${fill[i] || ''}" class="${fill[i] ? 'f' : ''}" aria-label="Digit ${i + 1}">`).join('')}</div>`;
function signIn() { S.authed = true; S.onboarded = true; seedMine(); save(); toast('Signed in as ' + ME.name, 'badge-check'); tabTo('/home'); }
ACT.signin = signIn;

R('/login', (p, q) => {
  const otp = q.step === 'otp', email = q.m === 'email';
  return { html: bar('', '') + `<div class="scroll" style="padding:0 20px 28px">
    <span class="kicker">Secure access</span><h1 style="font-size:32px;letter-spacing:-.03em;margin:4px 0 6px">Sign in</h1>
    <p class="muted" id="lg-sub" style="margin-bottom:20px">${email ? 'Enter your email address' : 'Enter your mobile number'} and we’ll send you a one-time password.</p>
    <div class="seg" style="margin-bottom:18px"><button class="${email ? '' : 'on'}" data-act="lg-m" data-m="mobile">${I('smartphone')} Mobile</button><button class="${email ? 'on' : ''}" data-act="lg-m" data-m="email">${I('mail')} Email</button></div>
    <div class="field" id="lg-f">${email
      ? `<label>Email address</label><div class="inp">${I('mail')}<input id="lg-in" type="email" inputmode="email" placeholder="you@example.com" value="${otp ? 'priya@fes.org' : ''}"></div>`
      : `<label>Mobile number</label><div class="inp">${I('smartphone')}<span class="cc">+91</span><input id="lg-in" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" value="${otp ? '9876543210' : ''}"></div>`}</div>
    <button class="btn btn-primary block" id="lg-send" ${otp ? 'style="display:none"' : ''}>Send OTP</button>
    <div id="lg-otp" ${otp ? '' : 'hidden'}>
      <div class="field" style="margin-top:6px"><label>Enter the 6-digit code</label>${otpRow(otp && q.fill ? '4821' : '')}
        <p class="hint">Code sent to <b id="lg-to">${email ? 'priya@fes.org' : '+91 98765 43210'}</b>. <button class="kicker" style="color:var(--green)" data-act="resend">Resend OTP</button></p></div>
      <button class="btn btn-primary block" id="lg-verify">${I('shield-check')} Verify &amp; sign in</button>
      <p class="hint" style="text-align:center;margin-top:12px">Prototype: any 6 digits will sign you in.</p>
    </div>
    <div class="protobox"><div class="kicker">${I('flask-conical')} Prototype - sign in as</div><div class="seg" id="rolesw">${['Member', 'CRP', 'Moderator', 'Admin'].map(r => `<button class="${S.role === r ? 'on' : ''}" data-r="${r}">${r}</button>`).join('')}</div><p class="hint">Preview the app as different roles.</p></div>
    <p style="text-align:center;margin-top:22px;color:var(--muted)">New to Indian Commoner? <button class="kicker" style="color:var(--green);font-size:13px;text-transform:none;letter-spacing:0" data-go="/register">Create account</button></p></div>`,
    mount(v) {
      const inp = $('#lg-in', v), isEmail = email;
      if (!isEmail) inp.addEventListener('input', () => inp.value = inp.value.replace(/\D/g, '').slice(0, 10));
      $('#lg-send', v).onclick = () => {
        const ok = isEmail ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim()) : inp.value.length === 10;
        if (!ok) { inp.parentNode.classList.add('bad'); inp.focus(); return; }
        inp.parentNode.classList.remove('bad'); $('#lg-to', v).textContent = isEmail ? inp.value.trim() : '+91 ' + inp.value;
        $('#lg-otp', v).hidden = false; $('#lg-send', v).style.display = 'none'; $('.otp input', v).focus();
      };
      otpWire(v);
      const rs = $('#rolesw', v); rs.onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; S.role = b.dataset.r; $$('[data-r]', rs).forEach(x => x.classList.toggle('on', x === b)); };
      $('#lg-verify', v).onclick = () => { const b = $$('.otp input', v); if (b.every(x => x.value)) signIn(); else { b.find(x => !x.value).focus(); toast('Enter the 6-digit code', 'info'); } };
    } };
});
ACT['lg-m'] = el => replace('/login' + (el.dataset.m === 'email' ? '?m=email' : ''));
ACT.resend = () => toast('A new code was sent', 'send');

const TAKEN = ['admin', 'commoner', 'indiancommoner', 'ravisharma', 'priyasingh', 'amitkumar'];
R('/register', (p, q) => {
  const step = q.step || 'form';
  if (step === 'done') return { html: `<div style="flex:1;display:grid;place-items:center;text-align:center;padding:30px"><div><div class="ok-badge">${I('check')}</div><h1 style="font-size:28px;margin-bottom:8px">Account created</h1><p class="muted" style="margin-bottom:24px">Welcome to the forum, <b>Priya</b>.<br>Taking you to your profile…</p><button class="btn btn-primary" data-act="signin">Continue</button></div></div>`,
    mount() { if (!EMBED) setTimeout(() => { if (location.hash.includes('step=done')) signIn(); }, 2200); } };
  if (step === 'otp') return { html: bar('Verify', '') + `<div class="scroll" style="padding:0 20px 28px">
    <div style="display:flex;gap:14px;align-items:center;margin-bottom:22px"><span class="lic" style="width:54px;height:54px;border-radius:18px;background:var(--green-soft);color:var(--green);display:grid;place-items:center">${I('shield-check')}</span><div><h1 style="font-size:22px">Verify your mobile &amp; email</h1><p class="muted" style="font-size:13px">We sent a separate 6-digit code to each.</p></div></div>
    <div class="card pad-card" style="margin-bottom:12px"><div style="display:flex;gap:10px;align-items:center;margin-bottom:12px">${I('smartphone')}<div><b style="font:800 14px var(--serif)">Mobile OTP</b><div class="muted" style="font-size:12px">Sent to +91 98765 43210</div></div></div>${otpRow(q.fill ? '482193' : '')}</div>
    <div class="card pad-card" style="margin-bottom:16px"><div style="display:flex;gap:10px;align-items:center;margin-bottom:12px">${I('mail')}<div><b style="font:800 14px var(--serif)">Email OTP</b><div class="muted" style="font-size:12px">Sent to priya@fes.org</div></div></div>${otpRow(q.fill ? '73' : '')}</div>
    <button class="btn btn-primary block" id="rg-verify">Verify &amp; create account</button><button class="btn btn-ghost block" data-back style="margin-top:8px">Back to edit details</button></div>`,
    mount(v) { otpWire(v); $('#rg-verify', v).onclick = () => { if ($$('.otp input', v).every(x => x.value)) replace('/register?step=done'); else toast('Enter both 6-digit codes', 'info'); }; } };
  return { html: bar('Create account', '') + `<div class="scroll" style="padding:0 20px 30px">
    <p class="muted" style="margin-bottom:18px">Sign up to join discussions and contribute to the forum.</p>
    <div style="display:grid;grid-template-columns:1fr;gap:0"><div class="field"><label>First name</label><div class="inp"><input id="rg-f" placeholder="First name" value="${q.fill ? 'Priya' : ''}"></div></div><div class="field"><label>Last name</label><div class="inp"><input id="rg-l" placeholder="Last name" value="${q.fill ? 'Sharma' : ''}"></div></div></div>
    <div class="field"><label>Mobile number</label><div class="inp">${I('smartphone')}<span class="cc">+91</span><input id="rg-m" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" value="${q.fill ? '9876543210' : ''}"></div></div>
    <div class="field"><label>Email ID <span class="opt">(optional)</span></label><div class="inp">${I('mail')}<input id="rg-e" type="email" placeholder="you@example.com" value="${q.fill ? 'priya@fes.org' : ''}"></div><p class="hint">We’ll send a one-time code to your mobile. Add an email only if you also want it verified.</p></div>
    <div class="field"><label>User name</label><div class="inp">${I('at-sign')}<input id="rg-u" maxlength="24" placeholder="Created from your name" value="${q.fill ? 'priyasharma' : ''}"><span id="rg-us" style="font:800 12px var(--serif)"></span></div><p class="hint" id="rg-uh">Generated from your first and last name. Edit it to choose your own.</p><div class="chips" id="rg-sugs" style="padding:8px 0 0"></div></div>
    <div class="field"><label>Captcha</label><div class="cap-box"><canvas id="rg-cv" width="150" height="52"></canvas><button class="ibtn" id="rg-cn" aria-label="New captcha">${I('refresh-cw')}</button><div class="inp" style="flex:1;height:52px;padding:0 12px"><input id="rg-c" maxlength="5" placeholder="Type code" autocapitalize="characters"></div></div><p class="hint" id="rg-ch">Type the characters shown in the image.</p></div>
    <button class="btn btn-primary block" id="rg-go" style="margin-top:8px">Create account</button>
    <button class="btn btn-ghost block" data-go="/login" style="margin-top:6px">I already have an account</button></div>`,
    mount(v) {
      const f = $('#rg-f', v), l = $('#rg-l', v), u = $('#rg-u', v), us = $('#rg-us', v), uh = $('#rg-uh', v), sg = $('#rg-sugs', v), cv = $('#rg-cv', v), ci = $('#rg-c', v);
      let touched = !!u.value, code = '';
      const clean = t => (t || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const uniq = b => { if (!TAKEN.includes(b)) return b; for (let n = 2; n < 99; n++) if (!TAKEN.includes(b + n)) return b + n; return b; };
      const check = () => {
        const x = clean(u.value); sg.innerHTML = '';
        if (!x) { us.textContent = ''; return false; }
        if (x.length < 4) { us.textContent = 'Too short'; us.style.color = 'var(--red)'; uh.textContent = 'Use at least 4 letters or numbers.'; return false; }
        if (TAKEN.includes(x)) { us.textContent = 'Taken'; us.style.color = 'var(--red)'; uh.textContent = 'Already in use. Try one of these:'; sg.innerHTML = [uniq(x), uniq(x + '_' + clean(l.value)), uniq(x + '21')].map(s => `<button class="chip" data-s="${s}">${s}</button>`).join(''); return false; }
        us.textContent = 'Available'; us.style.color = 'var(--green)'; uh.textContent = 'Great - this user name is available.'; return true;
      };
      const auto = () => { if (!touched) { u.value = uniq(clean(f.value) + clean(l.value)).slice(0, 24); check(); } };
      f.oninput = l.oninput = auto; u.oninput = () => { touched = true; check(); };
      sg.onclick = e => { const b = e.target.closest('[data-s]'); if (b) { u.value = b.dataset.s; touched = true; check(); } };
      $('#rg-m', v).oninput = e => e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
      const cap = () => {
        const ch = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; code = ''; for (let i = 0; i < 5; i++) code += ch[Math.floor(Math.random() * ch.length)];
        const c = cv.getContext('2d'), w = cv.width, h = cv.height; c.clearRect(0, 0, w, h);
        const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#e6efe9'); g.addColorStop(1, '#f6f1e2'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 5; i++) { c.strokeStyle = `rgba(1,92,84,${.25 + Math.random() * .3})`; c.lineWidth = 1 + Math.random() * 1.4; c.beginPath(); c.moveTo(Math.random() * w, Math.random() * h); c.bezierCurveTo(Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h); c.stroke(); }
        const cols = ['#015c54', '#8a4410', '#2a4fa0', '#6b3fa3', '#b33a2b'];
        for (let i = 0; i < 5; i++) { c.save(); c.translate(16 + i * 27, h / 2 + (Math.random() * 8 - 4)); c.rotate((Math.random() - .5) * .6); c.font = '800 28px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = cols[i % 5]; c.fillText(code[i], 0, 0); c.restore(); }
        ci.value = '';
      };
      cap(); $('#rg-cn', v).onclick = () => { cap(); ci.focus(); };
      if (q.fill) { check(); ci.value = code; }
      $('#rg-go', v).onclick = () => {
        const bad = el => { el.closest('.inp').classList.add('bad'); el.focus(); };
        if (!f.value.trim()) return bad(f); if (!l.value.trim()) return bad(l);
        if ($('#rg-m', v).value.length !== 10) return bad($('#rg-m', v));
        if (!check()) return bad(u);
        if (ci.value.trim().toUpperCase() !== code) { $('#rg-ch', v).textContent = 'The characters did not match - try the new captcha.'; $('#rg-ch', v).classList.add('err'); cap(); return; }
        go('/register?step=otp');
      };
    } };
});

/* ---------------------------- Map helper ---------------------------- */
const INDIA_OUTLINE = [[34.6,74.0],[35.5,76.0],[35.6,77.8],[34.9,78.9],[33.0,79.2],[32.4,79.0],[31.0,79.0],[30.2,80.2],[30.1,81.0],[28.8,80.2],[28.2,81.2],[27.6,83.2],[27.4,84.8],[27.2,86.0],[26.4,87.5],[26.4,88.2],[27.3,88.1],[27.9,88.6],[27.7,89.0],[26.9,89.0],[26.7,90.0],[26.8,91.5],[27.1,92.4],[27.7,93.4],[28.3,94.9],[28.6,96.1],[28.3,97.0],[27.4,97.3],[27.0,96.2],[26.2,95.3],[25.3,94.7],[24.2,94.4],[23.4,93.9],[22.4,93.3],[22.0,92.9],[22.6,92.4],[23.7,91.9],[24.2,91.7],[25.1,92.0],[25.2,91.0],[25.2,90.2],[25.7,89.8],[26.2,89.7],[26.2,89.0],[25.5,88.5],[24.6,88.2],[23.8,88.6],[23.2,89.0],[22.1,89.0],[21.7,88.7],[21.5,87.1],[20.4,86.9],[19.5,85.6],[18.2,84.3],[17.3,83.1],[16.2,82.2],[15.7,80.9],[14.5,80.1],[13.2,80.3],[12.0,79.9],[10.8,79.9],[10.2,79.4],[9.3,79.3],[8.7,78.2],[8.1,77.5],[8.5,76.9],[9.6,76.3],[10.8,75.9],[12.0,75.2],[13.1,74.7],[14.8,74.1],[15.6,73.8],[16.8,73.3],[18.0,73.0],[19.0,72.8],[20.2,72.8],[21.2,72.7],[22.1,72.6],[21.7,72.0],[21.0,70.8],[20.8,70.3],[21.7,69.3],[22.3,69.0],[22.9,70.0],[23.2,70.2],[22.9,68.8],[23.6,68.2],[24.3,68.8],[24.8,70.2],[25.7,70.3],[26.7,70.0],[27.8,70.1],[28.2,70.6],[29.2,71.1],[29.9,71.9],[30.2,73.0],[30.9,74.2],[31.7,74.6],[32.3,75.2],[32.8,74.8],[33.5,74.2]];
function initMap(el, { interactive = true, onPick, onThread, focus, markers = true } = {}) {
  if (!window.L) { el.innerHTML = `<div class="empty" style="padding-top:60px"><div class="eic">${I('map')}</div><h3>Map needs a connection</h3></div>`; icons(); return null; }
  const map = L.map(el, { zoomControl: false, attributionControl: false, dragging: interactive, scrollWheelZoom: false, touchZoom: interactive, doubleClickZoom: interactive, boxZoom: false, keyboard: false, minZoom: 3, maxZoom: 14, zoomSnap: .5 }).setView(interactive ? [20.3, 80.5] : [21.8, 81.5], interactive ? 4.5 : 3);
  if (interactive) L.control.zoom({ position: 'topright', zoomInTitle: 'Zoom in', zoomOutTitle: 'Zoom out' }).addTo(map);
  // Real map tiles (Esri World Street Map). The schematic outline below sits underneath as an offline fallback.
  map.createPane('schem'); map.getPane('schem').style.zIndex = 150;
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Tiles © Esri' }).addTo(map);
  L.control.attribution({ prefix: false, position: 'bottomright' }).addTo(map);
  // India's official boundary: everything outside is softly dimmed and the border is drawn in the app's green, the same at every zoom.
  map.createPane('mask'); map.getPane('mask').style.zIndex = 250; map.getPane('mask').style.pointerEvents = 'none';
  const ringsLL = INDIA_RINGS.map(r => r.map(([x, y]) => [y, x]));
  L.polygon([[[-85, -180], [-85, 180], [85, 180], [85, -180]]].concat(ringsLL), { pane: 'mask', stroke: false, fillColor: '#f4f6ee', fillOpacity: .6, interactive: false }).addTo(map);
  L.polygon(ringsLL, { pane: 'mask', color: '#015c54', weight: 1.6, opacity: .9, fill: false, interactive: false, smoothFactor: 1 }).addTo(map);
  // Offline schematic base map: simplified India outline + graticule (no external tiles needed)
  for (let la = 5; la <= 40; la += 5) L.polyline([[la, 60], [la, 105]], { color: '#c9ddd6', weight: 1, dashArray: '2 5', interactive: false, pane: 'schem' }).addTo(map);
  for (let lo = 60; lo <= 105; lo += 5) L.polyline([[0, lo], [40, lo]], { color: '#c9ddd6', weight: 1, dashArray: '2 5', interactive: false, pane: 'schem' }).addTo(map);
  L.polygon(INDIA_OUTLINE, { color: '#7fb8ac', weight: 1.6, fillColor: '#dcece6', fillOpacity: 1, smoothFactor: 1.2, interactive: false, pane: 'schem' }).addTo(map);
  const ms = {};
  // Clusters are built from the real discussions, so each number equals the pins it breaks into when you zoom in.
  const SPLIT = 7, byState = {};
  if (markers) allThreads().forEach(t => { (byState[t.st] = byState[t.st] || []).push(t); });
  const clusters = L.layerGroup(), singles = L.layerGroup();
  (markers ? STATES : []).forEach(s => {
    const list = byState[s.n] || []; if (!list.length) return;
    const c = list.length, sz = Math.round(26 + Math.sqrt(c) * 5.2), st = { ...s, c };
    const m = L.marker([s.lat, s.lng], { icon: L.divIcon({ className: '', iconSize: [sz, sz], html: `<div class="pin-ic" style="width:${sz}px;height:${sz}px;${c > 9 ? 'background:#015c54' : c > 3 ? 'background:#01796f' : 'background:#2a9d8f'}">${c}</div>` }) }).addTo(clusters);
    m.on('click', () => { onPick && onPick(st); map.flyTo([s.lat, s.lng], c > 1 ? SPLIT + .5 : 6, { duration: .6 }); });
    ms[s.n] = m;
    // each discussion gets its own spot around the state centre (stable positions, spread out like a sunflower)
    list.forEach((t, i) => {
      const r = c === 1 ? 0 : .26 * Math.sqrt(i + .6), ang = i * 2.399963 + s.lat;
      const pos = [s.lat + r * Math.sin(ang) * .9, s.lng + r * Math.cos(ang)];
      const th = THEME[t.th] || THEME.others, col = th.color || '#01796f';
      const pm = L.marker(pos, { icon: L.divIcon({ className: '', iconSize: [34, 42], iconAnchor: [17, 40], html: `<div class="tpin" style="--pc:${col}"><i>${I('message-circle')}</i></div>` }) }).addTo(singles);
      pm.on('click', () => { onThread && onThread(t); });
    });
  });
  const sync = () => { const z = map.getZoom(), many = z >= SPLIT; if (many) { map.hasLayer(clusters) && map.removeLayer(clusters); map.hasLayer(singles) || map.addLayer(singles); } else { map.hasLayer(singles) && map.removeLayer(singles); map.hasLayer(clusters) || map.addLayer(clusters); } };
  if (markers) { map.on('zoomend', () => { sync(); icons(); }); sync(); }
  setTimeout(() => { map.invalidateSize(); if (focus) { const s = STATES.find(x => x.n === focus); if (s) map.setView([s.lat, s.lng], 6); } }, 80);
  return map;
}
function threadCard(host, t) {
  const th = THEME[t.th] || THEME.others;
  host.classList.remove('hide');
  host.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div style="min-width:0"><span class="tag" style="--tags:${th.soft};--tagc:${th.color}">${esc(th.short || th.name)}</span><h3 style="margin-top:8px;font-size:15.5px;line-height:1.35">${esc(t.t)}</h3><div class="sub" style="margin:4px 0 0">${esc(t.st)} · ${esc(t.by)} · ${esc(t.when)}</div></div><button class="ibtn" data-act="map-all" aria-label="Close">${I('x')}</button></div><div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-primary block" data-go="/thread/${t.id}">Open discussion</button></div>`;
  icons();
}
function mapCard(host, s, map) {
  host.classList.toggle('hide', !s); if (!s) { host.innerHTML = ''; return; }
  host.innerHTML = s
    ? `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div><h3>${esc(s.n)}</h3><div class="sub" style="margin-bottom:0">${s.c} ${s.c === 1 ? 'discussion' : 'discussions'} · tap pins to explore</div></div><button class="ibtn" data-act="map-all" aria-label="Show all">${I('x')}</button></div><div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-primary block" data-go="/state/${encodeURIComponent(s.n)}">View discussions</button></div>`
    : `<h3>Meet commoners across the country</h3><div class="sub">${STATES.length} states · ${STATES.reduce((a, b) => a + b.c, 0)} discussions. Tap a pin to see its conversations.</div><div class="hscroll" style="padding:0;margin:0 -2px">${STATES.slice(0, 8).map(x => `<button class="chip" data-pick="${esc(x.n)}">${esc(x.n)} <b style="color:var(--green)">${x.c}</b></button>`).join('')}</div>`;
  icons();
}

/* ---------------------------- Topics list (shared) ---------------------------- */
function fnorm(F) { F.themes = F.themes || (F.theme ? [F.theme] : []); F.subs = F.subs || (F.sub ? [F.sub] : []); F.states = F.states || (F.state ? [F.state] : []); F.act = F.act || ''; return F; }
const fcount = F => F.themes.length + F.subs.length + F.states.length + (F.act ? 1 : 0) + (F.sort !== 'recent' ? 1 : 0);
function topicsBlock(id, F) {
  fnorm(F);
  return `<div class="pad" style="margin-bottom:12px;display:flex;gap:10px"><div class="search" style="flex:1">${I('search')}<input id="${id}-q" placeholder="Search discussions - plain language works" value="${esc(F.q || '')}"></div><button class="ibtn" style="width:46px;height:46px" id="${id}-fb" aria-label="Filter">${I('sliders-horizontal')}<span class="dot hide" id="${id}-fn" style="top:-2px;right:-2px"></span></button></div>
    <div class="pad"><div class="tcards" id="${id}-list"></div></div>`;
}
function topicsWire(root, id, F) {
  fnorm(F);
  const ACTD = { '1': 1, '7': 7, '30': 30, '365': 365 };
  const draw = () => {
    let a = allThreads().filter(t => (!F.themes.length || F.themes.includes(t.th)) && (!F.states.length || F.states.includes(t.st)) && (!F.subs.length || F.subs.includes(t.sub)) && (!F.act || ageDays(t.when) <= ACTD[F.act]) && (!F.q || (t.t + ' ' + t.by + ' ' + t.st).toLowerCase().includes(F.q.toLowerCase())));
    if (F.sort === 'replies') a.sort((x, y) => y.r - x.r); else if (F.sort === 'unanswered') a = a.filter(t => t.r === 0); else a.sort((x, y) => ageDays(x.when) - ageDays(y.when));
    if (S.authed) a = a.filter(t => t.mine).concat(a.filter(t => !t.mine));   // the signed-in member's own posts come first
    const L = $('#' + id + '-list', root);
    L.innerHTML = a.length ? a.map(trow2).join('') : `<div class="empty"><div class="eart">${EMPTY_SEARCH_ART}</div><h3>No discussions found</h3><p>Try a different filter or search. Start the conversation yourself.</p><button class="btn btn-primary" data-chat>${I('message-circle-more')} Chat with us</button></div>`;
    const n = fcount(F), dot = $('#' + id + '-fn', root); dot.classList.toggle('hide', !n); icons();
  };
  $('#' + id + '-q', root).oninput = e => { F.q = e.target.value; draw(); };
  $('#' + id + '-fb', root).onclick = () => {
    const open = { th: true, sub: false, st: false };
    const all = allThreads();
    const body = () => {
      const subs = THEMES.filter(t => F.themes.includes(t.key)).flatMap(t => (t.subs || []).map(x => x[0]));
      const states = STATES.map(x => x.n).sort((x, y) => all.filter(t => t.st === y).length - all.filter(t => t.st === x).length);
      const cb = (g, v, label, c, on) => `<button class="li check ${on ? 'on' : ''}" style="padding:11px 4px" data-g="${g}" data-v="${esc(v)}"><span class="bx">${I('check')}</span><span class="lt"><b style="font-weight:600">${esc(label)}</b></span><span class="ct">${c}</span></button>`;
      const rd = (g, v, label, on) => `<button class="li check radio ${on ? 'on' : ''}" style="padding:11px 4px" data-g="${g}" data-v="${v}"><span class="bx">${I('check')}</span><span class="lt"><b style="font-weight:600">${label}</b></span></button>`;
      const more = (k, n) => n > 6 ? `<button class="kicker" style="color:var(--green);padding:8px 4px;text-transform:none;font-size:13px" data-more="${k}">${open[k] ? 'Show less' : 'Show all ' + n}</button>` : '';
      const lim = (k, arr) => open[k] ? arr : arr.slice(0, 6);
      return `<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="display:flex;align-items:center;gap:8px">${I('sliders-horizontal')} Filter ${fcount(F) ? `<span class="rolepill" style="background:var(--green);color:#fff;min-width:22px;text-align:center">${fcount(F)}</span>` : ''}</h2><button class="kicker" style="color:var(--green)" data-reset>Reset</button></div>
        <div class="grp-h" style="padding:16px 0 4px">Theme</div><div>${THEMES.map(t => cb('th', t.key, t.name, all.filter(x => x.th === t.key).length, F.themes.includes(t.key))).join('')}</div>
        ${subs.length ? `<div class="grp-h" style="padding:16px 0 4px;border-top:1px solid var(--line);margin-top:10px">Sub-theme</div><div>${lim('sub', subs).map(n => cb('sub', n, n, all.filter(x => x.sub === n).length, F.subs.includes(n))).join('')}${more('sub', subs.length)}</div>` : ''}
        <div class="grp-h" style="padding:16px 0 4px;border-top:1px solid var(--line);margin-top:10px">State or district</div><div>${lim('st', states).map(n => cb('st', n, n, all.filter(x => x.st === n).length, F.states.includes(n))).join('')}${more('st', states.length)}</div>
        <div class="grp-h" style="padding:16px 0 4px;border-top:1px solid var(--line);margin-top:10px">Activity</div><div>${[['', 'Any time'], ['1', 'Last 24 hours'], ['7', 'Last 7 days'], ['30', 'Last 30 days'], ['365', 'This year']].map(([v, l]) => rd('act', v, l, F.act === v)).join('')}</div>
        <div class="grp-h" style="padding:16px 0 4px;border-top:1px solid var(--line);margin-top:10px">Sort by</div><div>${[['recent', 'Recent'], ['replies', 'Most replies'], ['unanswered', 'Unanswered']].map(([v, l]) => rd('so', v, l, F.sort === v)).join('')}</div>
        <div class="acts"><button class="btn btn-primary block" data-close>Show results</button></div>`;
    };
    sheet('<div id="fx"></div>', s => {
      const fx = $('#fx', s), paint = () => { fx.innerHTML = body(); icons(); draw(); };
      const tog = (arr, v) => { const i = arr.indexOf(v); i < 0 ? arr.push(v) : arr.splice(i, 1); };
      fx.onclick = e => {
        if (e.target.closest('[data-reset]')) { F.themes = []; F.subs = []; F.states = []; F.act = ''; F.sort = 'recent'; return paint(); }
        const m = e.target.closest('[data-more]'); if (m) { open[m.dataset.more] = !open[m.dataset.more]; return paint(); }
        const b = e.target.closest('[data-g]'); if (!b) return; const g = b.dataset.g, v = b.dataset.v;
        if (g === 'th') tog(F.themes, v); else if (g === 'sub') tog(F.subs, v); else if (g === 'st') tog(F.states, v); else if (g === 'act') F.act = v; else if (g === 'so') F.sort = v;
        if (g === 'th') F.subs = F.subs.filter(x => THEMES.filter(t => F.themes.includes(t.key)).some(t => (t.subs || []).some(y => y[0] === x)));
        paint();
      };
      paint();
    });
  };
  draw();
}

/* ---------------------------- Home ---------------------------- */
R('/home', () => {
  const first = S.authed ? ME.name.split(' ')[0] : 'Commoner';
  return { tab: 'home', black: true, html: `<div class="scroll under-tab"><div class="dtop">${rootBar()}
    <div class="hello"><h1>The Promise of the <em>Commons</em></h1><p>Conversations on shared lands, waters, forests and knowledge - across India.</p></div>
    <div class="figs"><div class="hscroll">${FIGURES.map((f, i) => `<button class="fig" data-act="fig" data-i="${i}"><div class="fp"><img src="${f.img}" alt="${esc(f.n)}" loading="lazy" ${imgFail}></div><b>${esc(f.n)}</b><small>${esc(f.d)}</small></button>`).join('')}</div></div></div>
    <div class="hero"><img class="hbg" src="assets/img/hero-home.jpg" alt="" ${imgFail}><h2>Security, Sustainability, Sovereignty</h2>
      <p>A forum for individuals and organisations interested in the state of common pool resources.</p>
      <div class="row"><button class="btn btn-light" data-tab="/discuss">${I('messages-square')} Join the forum</button><button class="btn hbtn" data-chat>${I('message-circle-more')} Chat</button></div>
      <div class="hstats"><div><b>${THREADS.length}</b><span>Discussions</span></div><div><b>${THEMES.length}</b><span>Themes</span></div><div><b>${STATES.length}</b><span>States</span></div></div></div>
    <div class="sect"><div class="quick">
      <button class="qa" data-go="/resources?k=podcasts"><span class="qi q3">${I('podcast')}</span>Podcasts</button>
      <button class="qa" data-go="/resources?k=webinars"><span class="qi q1">${I('monitor-play')}</span>Webinars</button>
      <button class="qa" data-go="/resources?k=videos"><span class="qi q2">${I('circle-play')}</span>Videos</button>
      <button class="qa" data-go="/resources?k=newsfeed"><span class="qi q5">${I('newspaper')}</span>Newsfeed</button>
      <button class="qa" data-go="/resources?k=laws"><span class="qi q4">${I('scale')}</span>Laws</button></div></div>
    <div class="sect"><div class="sect-h"><h2>Recent topics</h2></div>
      <div class="tcards tch">${['santhals', 'khasi', 'revegetation', 'horizon', 'gbbc'].map(id => trow2(THREAD[id])).join('')}</div>
      <div class="pad"><button class="btn btn-outline block" style="margin-top:6px" data-tab="/discuss">Go to forum ${I('arrow-right')}</button></div></div>
    <div class="sect"><div class="sect-h"><h2>Learn about the commons</h2></div><div class="hscroll">
      <button class="infocard" data-go="/about/commons"><div class="ip"><img src="assets/img/ic-panel-what.jpg" alt=""></div><div class="it"><h3>What Are Commons</h3><p>We live in a world today where it has become intuitive to think of property as something owned and controlled by individuals, corporate bodies and governments.</p><span class="go">Read more ${I('arrow-right')}</span></div></button>
      <button class="infocard" data-go="/about/commoner"><div class="ip"><img src="assets/img/ic-panel-who.jpg" alt=""></div><div class="it"><h3>Who Is a Commoner</h3><p>While the significance and impact of common property institutions is most prominent amongst communities living in rural areas…</p><span class="go">Read more ${I('arrow-right')}</span></div></button>
      <button class="infocard" data-go="/quiz"><div class="ip"><img src="assets/img/ic-panel-third.jpg" alt=""></div><div class="it"><h3>Take a test! Are you a commoner?</h3><p>Answer seven quick questions to discover how connected you are to the commons - and what kind of commoner you are.</p><span class="go">Take the test ${I('arrow-right')}</span></div></button>
      </div></div>
    <div class="sect"><div class="minimap"><div class="mm" id="mm"></div><div class="mc"><h3>Meet Commoners <em>all over the Country</em></h3><p>Tap your state to see the discussions and join conversations on commons in India.</p>
      <div style="display:flex;gap:8px"><button class="btn btn-primary" data-tab="/discuss?t=map">${I('map-pinned')} Open map</button>${S.authed ? '' : `<button class="btn btn-outline" data-go="/register">Join us</button>`}</div></div></div></div>
    <div class="partners"><div class="logos"><img src="assets/img/cense-logo.png" alt="CenSE - Centre for Social Ecology"><img src="assets/img/fes-logo.svg" alt="Foundation for Ecological Security"></div><p>CC-BY 4.0 License. Indian Commoner.</p></div></div>`,
    mount(v) { initMap($('#mm', v), { interactive: false }); } };
});
ACT.fig = el => { const f = FIGURES[+el.dataset.i]; sheet(`<div style="display:flex;gap:16px;align-items:center;margin-bottom:12px"><div style="width:96px;height:120px;border-radius:18px;overflow:hidden;background:#cfd6c8;flex:none"><img src="${f.img}" style="width:100%;height:100%;object-fit:cover;filter:grayscale(1)" alt=""></div><div><span class="kicker">${f.d}</span><h2 style="margin-top:4px">${esc(f.n)}</h2></div></div><p style="color:var(--ink-2);font-size:15px;line-height:1.6">${esc(f.r)}</p><div class="acts"><button class="btn btn-outline block" data-close>Close</button></div>`); };

/* ---------------------------- Discuss ---------------------------- */
R('/discuss', (p, q) => {
  const t = q.t || 'latest', F = { theme: q.theme || '', state: q.state || '', sort: 'recent', q: '', sub: '' };
  return { tab: 'discuss', html: `<div class="pagetitle dtitle"><div><h1>Discuss</h1><p>${allThreads().length} conversations across India</p></div><button class="btn btn-primary sm" data-chat>${I('plus')} Start</button></div>
    <div class="pad" style="margin-bottom:12px"><div class="seg" id="dseg">${[['latest', 'list', 'List view'], ['map', 'map-pinned', 'Map view']].map(([id, ic, n]) => `<button data-t="${id}" class="${t === id ? 'on' : ''}">${I(ic)} ${n}</button>`).join('')}</div></div>
    <div class="scroll under-tab ${t === 'themes' ? '' : 'hide'}" data-pane="themes">
      <div class="tgrid">${THEMES.map(th => `<button class="tcard imgbox" style="--tc:${th.color};--tc2:${th.color}88" data-go="/discuss/theme/${th.key}">${th.img ? `<img src="${th.img}" alt="" loading="lazy" ${imgFail}>` : ''}<span class="ti">${I(th.icon)}</span><div class="cap"><b>${esc(th.name)}</b><small>${I('message-square')} ${THREADS.filter(x => x.th === th.key).length} discussions</small></div></button>`).join('')}</div>
      <div class="pad" style="margin-top:18px"><button class="card pad-card" style="display:flex;gap:14px;align-items:center;width:100%;text-align:left;background:linear-gradient(135deg,#f6f3e1,#fff)" data-chat><span class="lic" style="width:46px;height:46px;border-radius:16px;background:var(--gold);color:#fff;display:grid;place-items:center">${I('message-circle-more')}</span><div style="flex:1"><b style="font:800 15px var(--serif);display:block">Don’t see your topic?</b><span class="muted" style="font-size:13px">Chat with us and we’ll place it in the right theme.</span></div>${I('chevron-right')}</button></div></div>
    <div class="scroll under-tab ${t === 'latest' ? '' : 'hide'}" data-pane="latest">${topicsBlock('dl', F)}</div>
    <div class="mapwrap ${t === 'map' ? '' : 'hide'}" data-pane="map"><div id="map"></div><div class="maplegend" id="mlg"></div></div>`,
    mount(v) {
      topicsWire(v, 'dl', F);
      let map = null; const lg = $('#mlg', v);
      const over = on => { const tb = $('#tabbar'); tb && tb.classList.toggle('over', on); }; const showMap = () => { over(true); if (map) { setTimeout(() => map.invalidateSize(), 50); return; } mapCard(lg, null); map = initMap($('#map', v), { onPick: s => mapCard(lg, s), onThread: t => threadCard(lg, t) }); };
      lg.onclick = e => { const b = e.target.closest('[data-pick]'); if (b && map) { const s = STATES.find(x => x.n === b.dataset.pick); mapCard(lg, s); map.flyTo([s.lat, s.lng], 6, { duration: .6 }); } };
      ACT['map-all'] = () => { mapCard(lg, null); map && map.flyTo([20.5, 80.5], 4.5, { duration: .6 }); };
      $('#dseg', v).onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; $$('#dseg button', v).forEach(x => x.classList.toggle('on', x === b)); $$('[data-pane]', v).forEach(pn => pn.classList.toggle('hide', pn.dataset.pane !== b.dataset.t)); over(false); if (b.dataset.t === 'map') showMap(); };
      if (t === 'map') showMap();
    } };
});

R('/topics', (p, q) => {
  const F = { theme: q.theme || '', state: q.state || '', sub: q.sub || '', sort: 'recent', q: '' };
  const th = THEME[F.theme];
  return { html: bar(F.sub || (th ? th.short : 'All discussions'), `<button class="ibtn" data-chat aria-label="Start a discussion">${I('plus')}</button>`) + `<div class="scroll">${topicsBlock('tp', F)}</div>`, mount(v) { topicsWire(v, 'tp', F); } };
});

R('/discuss/theme/:key', p => {
  const t = THEME[p.key]; if (!t) return { html: bar('Theme') };
  const list = THREADS.filter(x => x.th === t.key), subbed = S.subs.has(t.key);
  const lit = t.lit.map(i => LITERATURE[i]), pods = t.pods.map(i => PODCASTS[i]), vids = t.videos.map(id => VIDEOS.find(v => v.id === id));
  return { html: `<div class="scroll" style="padding-bottom:30px">
    <div class="imgbox" style="height:250px;--tc:${t.color};--tc2:${t.color}88">${t.img ? `<img src="${t.img}" alt="" ${imgFail}>` : ''}
      <div style="position:absolute;left:16px;top:10px;z-index:3"><button class="ibtn glass" data-back>${I('chevron-left')}</button></div>
      <div style="position:absolute;right:16px;top:10px;z-index:3;display:flex;gap:8px"><button class="ibtn glass" data-act="share">${I('share-2')}</button></div>
      <div class="cap" style="padding:0 18px 18px"><span class="tag" style="--tags:rgba(255,255,255,.92);--tagc:${t.color}">${I(t.icon)} Forum theme</span><h1 style="font-size:28px;line-height:1.1;margin-top:10px;letter-spacing:-.03em">${esc(t.name)}</h1></div></div>
    <div class="prose" style="padding-top:16px"><p style="font:700 16px/1.55 var(--serif);color:var(--ink-2);margin-bottom:10px">${esc(t.lead)}</p><p class="clamp" id="th-tx" style="font-size:14.5px;margin-bottom:6px">${t.text.map(esc).join(' ')}</p><button class="more kicker" style="color:var(--green);text-transform:none;letter-spacing:0;font-size:13px" data-act="th-more">Read more</button></div>
    <div class="pad" style="display:flex;gap:10px;margin-top:14px"><button class="btn btn-primary" style="flex:1" data-chat>${I('plus')} Start a discussion</button><button class="btn ${subbed ? 'btn-sent' : 'btn-outline'}" data-act="sub" data-k="${t.key}">${I(subbed ? 'bell-ring' : 'bell')} ${subbed ? 'Subscribed' : 'Subscribe'}</button></div>
    ${t.subs.length ? `<div class="sect"><div class="sect-h"><h2>Sub-thematic areas</h2></div><div class="hscroll">${t.subs.map(([n, f]) => `<button class="subcard" data-go="/topics?theme=${t.key}&sub=${encodeURIComponent(n)}">${imgBox(U + f, `style="--tc:${t.color};--tc2:${t.color}88"`)}<b>${esc(n)}</b></button>`).join('')}</div></div>` : ''}
    <div class="sect"><div class="sect-h"><h2>Discussions</h2><button class="more" data-go="/topics?theme=${t.key}">View all ${I('arrow-right')}</button></div><div class="pad"><div class="list">${list.length ? list.slice(0, 4).map(trow).join('') : `<div class="empty"><div class="eic">${I('messages-square')}</div><h3>No discussions yet</h3><p>Be the first to start a conversation in this theme.</p></div>`}</div></div></div>
    ${vids.length ? `<div class="sect"><div class="sect-h"><h2>Videos</h2><button class="more" data-go="/resources?k=videos">View all ${I('arrow-right')}</button></div><div class="hscroll">${vids.map(v => vcard(v)).join('')}</div></div>` : ''}
    ${pods.length ? `<div class="sect"><div class="sect-h"><h2>Podcasts</h2><button class="more" data-go="/resources?k=podcasts">View all ${I('arrow-right')}</button></div><div class="pad"><div class="list">${pods.map(x => resRow(x, 'podcast', PODCASTS.indexOf(x), 'mic')).join('')}</div></div></div>` : ''}</div>` };
});
ACT['th-more'] = el => { const p = $('#th-tx'); p.classList.toggle('clamp'); el.textContent = p.classList.contains('clamp') ? 'Read more' : 'Show less'; };
ACT.sub = el => { if (!needAuth('Sign in to subscribe to themes')) return; const k = el.dataset.k; S.subs.has(k) ? S.subs.delete(k) : S.subs.add(k); save(); const on = S.subs.has(k); el.className = 'btn ' + (on ? 'btn-sent' : 'btn-outline'); el.innerHTML = I(on ? 'bell-ring' : 'bell') + (on ? ' Subscribed' : ' Subscribe'); icons(); toast(on ? 'You’ll be notified of new discussions' : 'Unsubscribed', on ? 'bell-ring' : 'bell-off'); };

/* ---------------------------- State ---------------------------- */
R('/state/:name', p => {
  const s = STATES.find(x => x.n === p.name) || { n: p.name, c: 0 }, list = THREADS.filter(t => t.st === s.n);
  return { html: bar('', `<button class="ibtn" data-go="/map" aria-label="Map">${I('map-pinned')}</button>`) + `<div class="scroll">
    <div class="pagetitle"><span class="kicker">Topic tag</span><h1>${esc(s.n)}</h1><p>${s.c} ${s.c === 1 ? 'item' : 'items'} tagged to this state</p></div>
    <div class="pad" style="margin-bottom:6px"><button class="btn btn-primary block" data-chat>${I('plus')} Start a topic in ${esc(s.n)}</button></div>
    <div class="sect" style="margin-top:14px"><div class="pad"><div class="list">${list.length ? list.map(trow).join('') : `<div class="empty"><div class="eic">${I('map-pin')}</div><h3>Topics load from the live forum</h3><p>${s.c} discussions are tagged to ${esc(s.n)}. This design shows Andhra Pradesh in full.</p></div>`}</div></div></div>
    <div class="sect"><div class="sect-h"><h2>Browse other states</h2></div><div class="chips" style="flex-wrap:wrap;overflow:visible">${STATES.filter(x => x.n !== s.n).map(x => `<button class="chip" data-go="/state/${encodeURIComponent(x.n)}">${esc(x.n)} <b style="color:var(--green)">${x.c}</b></button>`).join('')}</div></div></div>` };
});
R('/map', () => ({ tab: 'discuss', html: bar('Map exploration', `<button class="ibtn" data-tab="/discuss" aria-label="List">${I('list')}</button>`) + `<div class="mapwrap"><div id="map"></div><div class="maplegend" id="mlg"></div></div>`,
  mount(v) { const tb = $('#tabbar'); tb && tb.classList.add('over'); const lg = $('#mlg', v); mapCard(lg, null); const map = initMap($('#map', v), { onPick: s => mapCard(lg, s), onThread: t => threadCard(lg, t) }); lg.onclick = e => { const b = e.target.closest('[data-pick]'); if (b && map) { const s = STATES.find(x => x.n === b.dataset.pick); mapCard(lg, s); map.flyTo([s.lat, s.lng], 6, { duration: .6 }); } }; ACT['map-all'] = () => { mapCard(lg, null); map && map.flyTo([20.5, 80.5], 4.5, { duration: .6 }); }; } }));

/* ---------------------------- Thread ---------------------------- */
const GBBC_REPLY = { by: 'Wijay', when: 'December 25, 2024', text: 'The author shares their experience participating in the Great Backyard Bird Count (GBBC) through an internship at the Foundation of Ecological Security (FES), highlighting the connection between birds and the health of commons. They reflect on how rural Andhra Pradesh’s cultural landscape helps preserve bird species, emphasising the need to protect both birds and the ecosystems they inhabit.' };
const skel = n => Array.from({ length: n }, () => `<div class="cm"><span class="avatar" style="background:#e8ebe0"></span><div class="cb"><div style="height:11px;width:36%;border-radius:6px;background:#e8ebe0;margin-top:3px"></div><div style="height:10px;width:92%;border-radius:6px;background:#eef0e6;margin-top:11px"></div><div style="height:10px;width:70%;border-radius:6px;background:#eef0e6;margin-top:7px"></div></div></div>`).join('');
/* Sample replies (placeholder) so threads with a reply count never look empty */
const REPLY_POOL = {
  governing: ['In our village the gram sabha passed a resolution, but it took repeated visits to the block office before anything moved. A written record made all the difference.', 'Has anyone tried approaching the panchayat secretary together as a group? Joint applications seem to get noticed faster.', 'The rules are clear on paper, the gap is in enforcement. Documenting each step helps when you need to escalate.'],
  conversion: ['The same thing happened near us. The land was recorded as common but quietly allotted for a project. Check the revenue records first.', 'Please keep dated photographs. When we filed a complaint, those were the first thing the officials asked for.', 'Local news coverage helped us a lot, and so did writing to the district collector with signatures from the whole village.'],
  micro: ['We noticed the same changes in the last few years. Elders in the village link it to the loss of the old water channels.', 'Small community-led repairs worked for us: native species, plus a simple grazing rotation agreed by everyone.', 'Would be useful to share what the forest department said when you reported it.'],
  culture: ['These practices are tied to specific places. Recording the stories with the elders before they are lost is the first step.', 'Our community keeps a sacred grove too. A shared register of the grove and its customs helped us protect it.', 'Thank you for raising this. Is there a local group that documents such sites?'],
  livelihoods: ['For many families this income is seasonal but essential. Any rule change should be discussed with the collectors directly.', 'Women in our self-help group sell value-added produce. The harder part is a fair price, not the harvest.', 'It would help to compare how neighbouring villages handle access and sharing of the harvest.'],
  gender: ['Women are often the ones who know the common lands best, yet are missing from the decision meetings. That needs to change.', 'In our village a women-only meeting before the gram sabha made sure their concerns were actually raised.', 'Thank you for sharing. Seed and food knowledge held by women deserves proper documentation.'],
  power: ['Access is shaped by who speaks in the room. Making the agenda public ahead of the meeting changed the discussion for us.', 'Has anyone filed a Right to Information request on this? It sometimes surfaces records people did not know existed.', 'Collective action matters. A single complaint rarely moves things, but a village-wide one usually does.'],
  others: ['Thank you for starting this discussion. It would be good to hear from others who have faced something similar.', 'We had a similar experience in our area and found it helpful to first talk to people who had been through it.', 'Please share any updates here so others can learn from what works.']
};
function sampleReplies(t) {
  const pool = REPLY_POOL[t.th] || REPLY_POOL.others, n = Math.min(t.r, 3), age = ageDays(t.when);
  let h = 0; for (const c of t.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const names = MEMBERS.map(m => m.n).filter(x => x && x !== t.by);
  const whens = [['1 day ago', 1], ['2 days ago', 2], ['4 days ago', 4], ['1 week ago', 7], ['2 weeks ago', 14], ['1 month ago', 30], ['2 months ago', 60], ['1 year ago', 365], ['2 years ago', 730]].filter(w => w[1] <= Math.max(1, age));
  return Array.from({ length: n }, (_, i) => ({ by: names[(h + i * 7) % names.length], when: (whens[(whens.length - 1 - i * 2 > 0 ? whens.length - 1 - i * 2 : 0)] || ['1 day ago'])[0], text: pool[(h + i) % pool.length] }));
}
function repliesFor(t) { return (t.id === 'gbbc' ? [GBBC_REPLY] : sampleReplies(t)).concat(S.replies[t.id] || []); }
R('/thread/:id', (p, q) => {
  const t = findThread(p.id); if (!t) return { html: bar('Discussion') + `<div class="empty"><div class="eic">${I('search-x')}</div><h3>Discussion not found</h3><button class="btn btn-primary" data-back>Go back</button></div>` };
  const th = THEME[t.th] || THEME.others, reps = repliesFor(t), liked = !!S.liked[t.id], total = t.r + (S.replies[t.id] || []).length, mine = t.by === 'You';
  const anon = q.anon === '1';
  return { html: bar('Discussion', shareBtn) + `<div class="scroll" id="th-sc" style="padding-bottom:20px">
    <div class="post"><div class="ph">${av(t.by)}<div><b>${esc(t.by)}</b><span>Topic author · ${esc(t.when)}</span></div></div>
      <div class="pq">${esc(t.t)}</div>${t.body ? `<p style="margin-top:10px;font-size:15px;line-height:1.6;color:var(--ink-2)">${esc(t.body)}</p>` : ''}
      ${t.id === 'gbbc' ? `<div class="ai-card"><div class="ah">${I('sparkles')} Platform Assistant · background</div><p>The Great Backyard Bird Count (GBBC) is an annual citizen-science event in which volunteers count the birds they see over a few days each February and report them online, helping build a picture of bird populations around the world.</p><p>On this thread, a reply describes taking part in the count through an internship at the Foundation of Ecological Security (FES), and reflects on how birds are connected to the health of commons.</p><p class="fine">Context added by the platform - not written by ${esc(t.by)}.</p></div>` : ''}
      <div class="tags" style="margin-top:14px">${themeTag(t.th)}${t.st ? `<button class="tag" style="--tags:#01796f;--tagc:#fff" data-go="/state/${encodeURIComponent(t.st)}">${I('map-pin')} ${esc(t.st)}</button>` : ''}${t.sub ? `<span class="tag">${esc(t.sub)}</span>` : ''}</div>
      <div class="pfoot"><div class="acts"><button class="act ${liked ? 'on' : ''}" data-act="like" data-id="${t.id}">${I('heart')}<span>${liked ? 1 : 0}</span></button><span class="act">${I('message-square')} <span id="rc">${total + (S.replies[t.id] && t.id !== 'gbbc' ? 0 : 0)}</span></span><span class="act">${I('users')} ${t.v + (S.replies[t.id] ? 1 : 0)}</span>${mine ? '' : `<button class="act ${(S.following || []).includes(t.id) ? 'on' : ''}" data-act="follow-t" data-id="${t.id}" style="width:auto;gap:6px;padding:0 12px">${I((S.following || []).includes(t.id) ? 'bell-ring' : 'bell')} <span style="font:800 13px var(--serif)">${(S.following || []).includes(t.id) ? 'Following' : 'Follow'}</span></button>`}</div>
      <div class="acts">${mine ? `<button class="act" data-act="del-thread" data-id="${t.id}" style="color:var(--red)" aria-label="Delete thread" title="Delete thread">${I('trash-2')}</button>` : `<button class="act" data-act="report">${I('flag')}</button>`}</div></div></div>
    <div class="sect" style="margin-top:20px"><div class="sect-h"><h2>Replies</h2><span class="muted" style="font-size:13px">${total}</span></div>
      <div class="pad"><div class="list" id="cm-list">${reps.map(replyHtml).join('')}${!reps.length && t.r === 0 ? `<div class="empty" style="padding:26px 22px"><div class="eic" style="width:60px;height:60px">${I('message-circle-plus')}</div><h3 style="font-size:16px">No replies yet</h3><p style="font-size:13.5px">${esc(t.by)} opened this topic but no one has replied - be the first commoner to add what you know.</p></div>` : ''}${t.r > reps.length - (S.replies[t.id] || []).length && t.id !== 'gbbc' ? `<div class="muted" style="padding:12px 16px;font-size:13px;text-align:center;border-top:1px solid var(--line)">+ ${t.r - Math.min(t.r, 3)} more ${t.r - Math.min(t.r, 3) === 1 ? 'reply' : 'replies'} in this thread</div>` : ''}</div></div></div>
    <div class="sect"><div class="pad"><div class="card pad-card"><div class="kicker" style="margin-bottom:8px">Where this sits</div>
      <div class="kv"><span>Theme</span><span><button data-go="/discuss/theme/${t.th}" style="color:var(--green);font-weight:800">${esc(th.name)}</button></span></div>
      ${t.sub ? `<div class="kv"><span>Sub-theme</span><span>${esc(t.sub)}</span></div>` : ''}
      <div class="kv"><span>Language</span><span>${esc(t.lang || 'English')}</span></div>
      ${t.st ? `<div class="kv"><span>Place</span><span>${esc(t.st)}</span></div>` : ''}
      <div class="kv"><span>Status</span><span class="tag" style="--tags:#01796f;--tagc:#fff">Open</span></div>
      <div style="margin-top:10px"><div class="muted" style="font:800 12px var(--serif);margin-bottom:8px">Voices in this thread</div><div class="avstack">${[t.by].concat(reps.map(r => r.by)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 5).map(n => av(n, 'sm')).join('')}</div></div></div></div></div></div>
    ${S.authed ? `<div class="composer-dock" id="dock"><div id="rctx"></div><div class="att" id="att"></div>
      <div class="cbar"><button class="cbtn" data-act="attach" aria-label="Attach">${I('paperclip')}</button><button class="cbtn" data-act="photo" aria-label="Photo">${I('camera')}</button><textarea id="rtx" rows="1" placeholder="Add to this discussion…">${esc(q.draft || '')}</textarea><button class="cbtn" id="mic" aria-label="Record">${I('mic')}</button><button class="cbtn send" id="rsend" aria-label="Post">${I('send')}</button></div>
      </div>`
      : `<div class="composer-dock" style="padding-bottom:30px"><button class="btn btn-primary block" data-act="login-reply">${I('log-in')} Sign in to reply</button></div>`}`,
    mount(v) {
      if (!S.authed) { ACT['login-reply'] = () => needAuth('Sign in to reply to this topic'); return; }
      const tx = $('#rtx', v), list = $('#cm-list', v); let atts = [], rl = 'English', replyTo = '', anonOn = anon;
      const grow = () => { tx.style.height = 'auto'; tx.style.height = Math.min(tx.scrollHeight, 96) + 'px'; }; tx.oninput = grow;
      const drawAtt = () => { $('#att', v).innerHTML = atts.map((a, i) => `<span>${I(a.i)}${esc(a.l)}<button data-rm="${i}" style="display:grid">${I('x')}</button></span>`).join(''); icons(); };
      $('#att', v).onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { atts.splice(+b.dataset.rm, 1); drawAtt(); } };
      ACT.attach = () => { atts.push({ i: 'file-text', l: 'field-notes.pdf · 240 KB' }); drawAtt(); };
      ACT.photo = () => { atts.push({ i: 'image', l: 'IMG_2041.jpg' }); drawAtt(); };
      ACT.rlang = () => sheet(`<h2>Reply language</h2><div class="lsw">${LANGS.map(([n]) => `<button class="${rl === n ? 'on' : ''}" data-l="${n}"><span>${n}</span></button>`).join('')}</div>`, s => $$('[data-l]', s).forEach(b => b.onclick = () => { rl = b.dataset.l; $('#rl', v).textContent = rl; closeSheet(); }));
      const an = $('#anon', v); if (an) an.onclick = e => { anonOn = !anonOn; e.currentTarget.classList.toggle('on', anonOn); };
      let rec = null; $('#mic', v).onclick = () => { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast('Voice dictation isn’t available here', 'mic-off'); return; } if (rec) { rec.stop(); return; } rec = new SR(); rec.lang = 'en-IN'; rec.interimResults = true; $('#mic', v).classList.add('rec'); rec.onresult = ev => { tx.value = [...ev.results].map(r => r[0].transcript).join(' '); grow(); }; rec.onend = () => { rec = null; $('#mic', v).classList.remove('rec'); }; rec.start(); };
      ACT['reply-to'] = el => { replyTo = el.dataset.who; $('#rctx', v).innerHTML = `<div class="note" style="margin-bottom:8px;align-items:center;justify-content:space-between;background:var(--green-soft);border-color:var(--green-line);color:var(--green-d)"><span>${I('corner-up-left')} Replying to <b>${esc(replyTo)}</b></span><button data-act="rt-x">${I('x')}</button></div>`; icons(); tx.focus(); };
      ACT['rt-x'] = () => { replyTo = ''; $('#rctx', v).innerHTML = ''; };
      $('#rsend', v).onclick = () => {
        const text = tx.value.trim(); if (!text && !atts.length) { toast('Write a reply or attach a file first', 'info'); tx.focus(); return; }
        const r = { by: anonOn ? 'Anonymous' : 'You', when: 'just now', text: (replyTo ? '@' + replyTo + ' ' : '') + (text || '(attachment)') };
        (S.replies[t.id] = S.replies[t.id] || []).push(r); save();
        $$('.empty,.cm .avatar[style*="e8ebe0"]', list).forEach(x => (x.closest('.cm') || x).remove());
        list.insertAdjacentHTML('beforeend', replyHtml(r)); icons();
        tx.value = ''; grow(); atts = []; drawAtt(); replyTo = ''; $('#rctx', v).innerHTML = ''; $('#rc', v).textContent = +$('#rc', v).textContent + 1; toast('Your reply was posted', 'check');
        const sc = $('#th-sc', v); sc.scrollTop = sc.scrollHeight;
      };
      if (q.reply) setTimeout(() => ACT['reply-to']({ dataset: { who: t.by } }), 30);
    } };
});
function replyHtml(r) { return `<div class="cm">${av(r.by, 'sm')}<div class="cb"><div class="ch"><b>${esc(r.by)}</b> · ${esc(r.when)}</div><div class="ct">${esc(r.text)}</div><div style="display:flex;gap:4px;margin-top:6px"><button class="act" style="height:28px;padding:0 8px" data-act="rlike">${I('heart')}<span>0</span></button>${r.by !== 'Anonymous' ? `<button class="act" style="height:28px;padding:0 8px" data-act="reply-to" data-who="${esc(r.by)}">${I('corner-up-left')} Reply</button>` : ''}<button class="act" style="height:28px;padding:0 8px;margin-left:auto" data-act="report" aria-label="Report comment">${I('flag')}</button></div></div></div>`; }
ACT['follow-t'] = el => { if (!needAuth('Sign in to follow discussions')) return; const id = el.dataset.id; S.following = S.following || []; const i = S.following.indexOf(id); i < 0 ? S.following.push(id) : S.following.splice(i, 1); save(); const on = i < 0; el.classList.toggle('on', on); el.innerHTML = I(on ? 'bell-ring' : 'bell') + ' <span style="font:800 13px var(--serif)">' + (on ? 'Following' : 'Follow') + '</span>'; icons(); toast(on ? 'You will get updates on this discussion' : 'Stopped following', 'bell'); };
ACT.rlike = el => { const on = el.classList.toggle('on'); el.querySelector('span').textContent = on ? 1 : 0; };
ACT.like = el => { if (!needAuth('Sign in to like this thread')) return; const id = el.dataset.id; S.liked[id] = !S.liked[id]; save(); el.classList.toggle('on', !!S.liked[id]); el.querySelector('span').textContent = S.liked[id] ? 1 : 0; };
ACT['del-thread'] = el => confirmSheet({ title: 'Delete this thread?', text: 'This removes your thread and all replies on it from the Discussion forum. This can’t be undone.', ok: 'Delete thread', danger: true, onOk: () => { S.myThreads = S.myThreads.filter(x => x.id !== el.dataset.id); save(); toast('Thread deleted', 'trash-2'); tabTo('/discuss?t=latest'); } });
ACT.report = () => {
  if (!needAuth('Sign in to report content')) return;
  const rs = ['Abusive or harassing language', 'Spam or promotional content', 'Off-topic for this theme', 'Duplicate of an existing discussion', 'Misinformation about law or policy', 'Shares someone’s private information', 'Other'];
  sheet(`<span class="kicker">Moderation</span><h2>Report this content</h2><p class="sub">Reports go to the moderation queue. You’ll be told what was decided.</p>
    <div class="list" id="rp">${rs.map((r, i) => `<button class="li" data-i="${i}"><span class="lt"><b style="font-weight:700">${r}</b></span><span class="bx" style="width:22px;height:22px;border-radius:50%;border:2px solid var(--line-2);display:grid;place-items:center"></span></button>`).join('')}</div>
    <div class="field" style="margin-top:14px"><label>Anything the moderator should know? <span class="opt">(optional)</span></label><div class="inp ta"><textarea placeholder="Add context…" style="min-height:64px"></textarea></div></div>
    <div class="acts"><button class="btn btn-primary block" id="rp-go">Submit report</button></div>`,
    s => { $$('#rp .li', s).forEach(b => b.onclick = () => { $$('#rp .bx', s).forEach(x => { x.style.background = ''; x.style.borderColor = ''; x.innerHTML = ''; }); const x = $('.bx', b); x.style.background = 'var(--green)'; x.style.borderColor = 'var(--green)'; x.innerHTML = '<i data-lucide="check" style="width:13px;height:13px;color:#fff"></i>'; icons(); }); $('#rp-go', s).onclick = () => { const sel = $$('#rp .li', s).findIndex(x => $('.bx', x).style.background); S.reports = S.reports || []; S.reports.unshift({ id: Date.now(), ty: 'Reported item', t: (document.title || 'Reported content'), by: 'You', why: sel >= 0 ? rs[sel] : 'Other', when: 'Just now', st: 'Pending', log: '' }); save(); closeSheet(); toast('Report submitted to moderators', 'flag'); }; });
};

/* ---------------------------- Chat with us ---------------------------- */
R('/chat', (p, q) => {
  const demo = q.demo === '1';
  return { html: bar('Chat with us') + `
    <div class="convo" id="cv">${demo ? '' : `<div class="convo-empty" id="ce"><div class="ce">${I('sparkles', '')}</div><h2>What’s on your mind?</h2><p>Ask a question, share what you saw in the field, or describe a problem your village is facing. Write, speak or attach photos - in your own language.</p>
      <div class="sugg">${['Our village handpumps run dry every summer - where has the groundwater gone?', 'Women have no say in how the village commons are managed', 'Lantana is choking our grazing grounds. What can we do?'].map(s => `<button data-q="${esc(s)}">${I('sparkles')}<span>${esc(s)}</span></button>`).join('')}</div></div>`}</div>
    <div class="composer-dock"><div class="att" id="catt"></div><div class="cbar"><button class="cbtn" data-act="cplus" aria-label="Add">${I('plus')}</button><textarea id="ctx" rows="1" placeholder="Ask or describe a problem…"></textarea><button class="cbtn" id="cmic" aria-label="Record voice">${I('mic')}</button><button class="cbtn send" id="csend" aria-label="Send">${I('send')}</button></div></div>`,
    mount(v) {
      const cv = $('#cv', v), tx = $('#ctx', v); let n = 0, atts = [];
      const grow = () => { tx.style.height = 'auto'; tx.style.height = Math.min(tx.scrollHeight, 96) + 'px'; }; tx.oninput = grow;
      const scrollEnd = () => cv.scrollTop = cv.scrollHeight;
      ACT.cplus = () => sheet(`<h2>Add to your message</h2><div class="list" style="margin-top:12px">${[['paperclip', 'Attach a file', 'file-text', 'field-notes.pdf'], ['camera', 'Add a photo', 'image', 'IMG_2041.jpg'], ['video', 'Add a video', 'video', 'pond-clip.mp4'], ['map-pin', 'Add a location', 'map-pin', 'Current location']].map(([i, l, ai, an]) => `<button class="li" data-ai="${ai}" data-an="${an}"><span class="lic">${I(i)}</span><span class="lt"><b>${l}</b></span></button>`).join('')}</div><p class="hint" style="margin-top:10px">Uploads up to 25 MB · media is compressed for low bandwidth</p>`,
        s => $$('[data-ai]', s).forEach(b => b.onclick = () => { atts.push({ i: b.dataset.ai, l: b.dataset.an }); $('#catt', v).innerHTML = atts.map(a => `<span>${I(a.i)}${esc(a.l)}</span>`).join(''); icons(); closeSheet(); }));
      $$('.sugg button', v).forEach(b => b.onclick = () => { tx.value = b.dataset.q; grow(); tx.focus(); });
      let rec = null; $('#cmic', v).onclick = () => { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast('Voice dictation isn’t available here', 'mic-off'); return; } if (rec) { rec.stop(); return; } rec = new SR(); rec.lang = 'en-IN'; rec.interimResults = true; $('#cmic', v).classList.add('rec'); rec.onresult = ev => { tx.value = [...ev.results].map(r => r[0].transcript).join(' '); grow(); }; rec.onend = () => { rec = null; $('#cmic', v).classList.remove('rec'); }; rec.start(); };
      const SUGGEST = {
        water: 'Start with simple records: note the water level in the village well or pond at the same time each week (a marked stick or rope works), and write down when handpumps or tanks run dry. Share the readings in the gram sabha - a written record helps when you ask the panchayat or the water department to act, and shows whether the fall is seasonal or getting worse.',
        conversion: 'Start by checking whether the land is recorded as common (gauchar, gomal, panchayat or forest land) in the revenue records. Written complaints with dates and photos, filed with the gram sabha and the block office, give you something to escalate if the change goes ahead.',
        culture: 'Record the place, its stories and who looks after it, with the elders, in writing and with photographs. A documented sacred site or tradition is easier to protect, and to defend if it is threatened.',
        micro: 'Note what has changed (water, species, grazing) and when, and talk to elders about how the area used to be managed. Small steps agreed by the community, such as grazing rotation or native planting, often work before any formal process.',
        governing: 'A written gram sabha resolution is the strongest first step - a verbal agreement is easy to dispute later, while a resolution gives the village standing to act and to escalate if needed. Keep copies and the date of every meeting.',
        livelihoods: 'List who depends on the resource and for what (fuel, fodder, harvest, income), then raise it in the gram sabha so access and sharing rules are agreed openly and written down.',
        gender: 'Make sure women’s voices are heard before decisions are taken - a separate women’s meeting ahead of the gram sabha, with their points put on the agenda, often changes the outcome.',
        power: 'Find out who decides and which records or orders apply, and consider an RTI request for them. A collective application signed by many families usually gets noticed faster than a single complaint.',
        others: 'Share as much detail as you can - the place, who is affected and what has been tried - so others who have faced something similar can respond.'
      };
      /* "Create a New Thread": thread card (theme / sub-theme / language) -> location (current / search / pin) -> created */
      function pickSub(th, text) {
        const subs = (THEME[th].subs || []).map(x => x[0]); if (!subs.length) return '';
        const w = text.toLowerCase();
        if (th === 'livelihoods' && /water|income|food|ration|harvest|wage|job/.test(w)) return 'Security and Subsistence';
        return subs.find(nm => nm.toLowerCase().split(/\W+/).some(x => x.length > 4 && w.includes(x))) || subs[0];
      }
      const fmtCoord = (la, ln) => Math.abs(la).toFixed(4) + '° ' + (la >= 0 ? 'N' : 'S') + ', ' + Math.abs(ln).toFixed(4) + '° ' + (ln >= 0 ? 'E' : 'W');
      const nearestState = (la, ln) => STATES.reduce((m, x) => ((x.lat - la) ** 2 + (x.lng - ln) ** 2 < (m.lat - la) ** 2 + (m.lng - ln) ** 2 ? x : m), STATES[0]);
      function startCreate(state) {
        state.sub = pickSub(state.th, state.text);
        const cid = 'k' + (++n); let place = null, thread = null, mode = 'options', pin = null, marker = null, pmap = null;
        const subsOf = () => (THEME[state.th].subs || []).map(x => x[0]);
        const opts = (arr, cur) => arr.map(o => `<option ${o === cur ? 'selected' : ''}>${esc(o)}</option>`).join('');
        const crumbs = () => `<div class="crumbs"><span>Thread</span>${I('chevron-right')}<span class="on">${esc(THEME[state.th].short)}</span>${state.sub ? I('chevron-right') + `<span class="on">${esc(state.sub)}</span>` : ''}${I('chevron-right')}<span class="${place ? 'on' : ''}">${place ? esc(place.st) : 'Location'}</span>${I('chevron-right')}<span>Conversation</span></div>`;
        const card1 = () => `<div class="stepc"><div class="sk">${I('folder-plus')} New thread created</div>
          <div class="sr"><span class="sl">Theme</span><select data-sel="th">${opts(THEMES.map(t => t.name), THEME[state.th].name)}</select></div>
          ${subsOf().length ? `<div class="sr"><span class="sl">Sub-theme</span><select data-sel="sub">${opts(subsOf(), state.sub)}</select></div>` : ''}
          <div class="sr"><span class="sl">Language <em class="auto">Detected automatically</em></span><select data-sel="lang">${opts(LANGS.map(l => l[0]), state.lang)}</select></div>
          <p class="snote">This conversation seems to be related to ${esc(THEME[state.th].name)}${state.sub ? ' › ' + esc(state.sub) : ''}.</p></div>`;
        const locBody = () => {
          if (place && mode === 'options') return `<div class="locbox">${I('map-pin')}<div><p><b>Location:</b> ${esc(place.label)}</p>${place.lat !== undefined ? `<p><b>Coordinates:</b> ${fmtCoord(place.lat, place.lng)}</p>` : ''}</div><button class="chgl" data-loc="change">Change</button></div>`;
          return `<h3 class="sq">Where is this taking place?</h3>
            <div class="sbtns"><button data-loc="here" class="${mode === 'pin' ? '' : ''}">${I('locate-fixed')} Use Current Location</button><button data-loc="search">${I('search')} Search Location</button><button data-loc="pin" class="${mode === 'pin' ? 'act' : ''}">${I('map')} Drop a Pin</button></div>
            ${mode === 'pin' ? `<div class="pinmap" id="${cid}-map"></div><div class="pinrow"><span>Tap the map to drop a pin; drag it to fine-tune.</span><button class="usepin" data-loc="usepin" disabled>Use this pin</button></div>` : ''}
            ${thread ? '' : '<button class="skip" data-loc="skip">Skip for now</button>'}`;
        };
        const card2 = () => `<div class="stepc" id="${cid}-loc"><div class="sk">${I('map-pin')} Next · Location</div><div class="lb">${locBody()}</div><div class="crumbs-wrap">${crumbs()}</div></div>`;
        cv.insertAdjacentHTML('beforeend', `<div class="bub me">Create a New Thread</div><div id="${cid}">${card1()}</div>${card2()}`);
        icons(); scrollEnd();
        const root = $('#' + cid, v), loc = $('#' + cid + '-loc', v);
        const drawLoc = () => {
          $('.lb', loc).innerHTML = locBody(); $('.crumbs-wrap', loc).innerHTML = crumbs(); icons();
          if (mode === 'pin') setTimeout(() => {
            const el = $('#' + cid + '-map', loc); if (!el) return;
            pmap = initMap(el, { markers: false }); if (!pmap) return; pmap.invalidateSize(); pmap.fitBounds([[6.5, 67.5], [36.5, 98]], { animate: false }); marker = null; pin = null;
            const place_ = ll => { pin = ll; if (marker) marker.setLatLng(ll); else { marker = L.marker(ll, { draggable: true, icon: L.divIcon({ className: '', iconSize: [28, 36], iconAnchor: [14, 34], html: '<div class="dropin"></div>' }) }).addTo(pmap); marker.on('dragend', () => { pin = marker.getLatLng(); }); } const u = $('.usepin', loc); if (u) u.disabled = false; };
            pmap.on('click', e => place_(e.latlng));
            scrollEnd();
          }, 60);
        };
        const refreshCard1 = () => { root.innerHTML = card1(); $('.crumbs-wrap', loc).innerHTML = crumbs(); icons(); if (thread) { thread.th = state.th; thread.sub = state.sub || undefined; thread.lang = state.lang; save(); } };
        root.onchange = e => {
          const el = e.target.closest('[data-sel]'); if (!el) return;
          if (el.dataset.sel === 'th') { state.th = THEMES.find(t => t.name === el.value).key; state.sub = pickSub(state.th, state.text); }
          else if (el.dataset.sel === 'sub') state.sub = el.value;
          else state.lang = el.value;
          refreshCard1();
        };
        const confirmPlace = pl => {
          place = pl; mode = 'options'; state.st = pl ? pl.st : '';
          if (!thread) {
            thread = { id: 'my' + Date.now(), t: state.text.length > 110 ? state.text.slice(0, 107) + '…' : state.text, body: state.text.length > 110 ? state.text : '', by: 'You', th: state.th, sub: state.sub || undefined, st: state.st, r: 0, v: 1, when: 'just now', mine: 1, lang: state.lang };
            S.myThreads.unshift(thread); save();
            drawLoc();
            cv.insertAdjacentHTML('beforeend', `<div class="okcard"><span class="okic">${I('check')}</span><div class="okt"><b>Your thread is created</b><p>It is saved with its theme, language and location, and appears at the top of the Discussion Forum.</p></div><button class="btn btn-primary" data-go="/discuss">Go to Discussion Forum ${I('arrow-right')}</button></div>`);
            icons(); scrollEnd();
          } else { thread.st = state.st; save(); drawLoc(); }
        };
        const byState = (x, label) => ({ st: x.n, label: label || (x.n + ', India'), lat: x.lat, lng: x.lng });
        loc.onclick = e => {
          const b = e.target.closest('[data-loc]'); if (!b || b.disabled) return; const k = b.dataset.loc;
          if (k === 'here') { toast('Using your current location', 'locate-fixed'); confirmPlace({ st: 'Karnataka', label: 'Bengaluru, Karnataka, India', lat: 12.9716, lng: 77.5946 }); }
          else if (k === 'skip') { confirmPlace(null); }
          else if (k === 'change') { mode = 'options'; place = null; drawLoc(); }
          else if (k === 'pin') { mode = 'pin'; drawLoc(); }
          else if (k === 'usepin') { if (!pin) return; const x = nearestState(pin.lat, pin.lng); confirmPlace({ st: x.n, label: 'Near ' + x.n + ', India', lat: pin.lat, lng: pin.lng }); }
          else if (k === 'search') sheet(`<h2>Search location</h2><div class="search" style="margin:12px 0 10px">${I('search')}<input id="locq" placeholder="Search state or district"></div><div class="list" id="locl" style="max-height:46vh;overflow:auto"></div>`, sh => {
            const draw = () => { const q = ($('#locq', sh).value || '').toLowerCase(); $('#locl', sh).innerHTML = STATES.filter(x => x.n.toLowerCase().includes(q)).map(x => `<button class="li" data-s="${esc(x.n)}"><span class="lt"><b>${esc(x.n)}</b></span></button>`).join(''); $$('[data-s]', sh).forEach(bt => bt.onclick = () => { closeSheet(); confirmPlace(byState(STATES.find(x => x.n === bt.dataset.s))); }); };
            $('#locq', sh).oninput = draw; draw(); });
        };
      }
      function reply(text) {
        const th = classifyTheme(text), lang = detectLang(text), st = detectState(text), id = 'c' + (++n);
        const words = text.toLowerCase().match(/[a-z]{4,}/g) || [];
        const scored = THREADS.map(t => ({ t, s: words.filter(w => t.t.toLowerCase().includes(w)).length + (t.th === th ? 1 : 0) + (st && t.st === st ? .5 : 0) })).sort((a, b) => b.s - a.s || b.t.r - a.t.r);
        const matches = scored.filter(x => x.s > 0).slice(0, 3).map(x => x.t);
        const strong = scored.length && scored[0].s >= 1.5;
        const water = /water|pond|well|handpump|groundwater|tank|borewell|river|lake/i.test(text);
        const tip = SUGGEST[water ? 'water' : th] || SUGGEST.others;
        const fund = water ? 'The relevant records or officials are approached in writing, and the work itself is usually fundable through existing schemes like MGNREGA, the watershed programme, or Jal Jeevan Mission, rather than needing new money from scratch.' : '';
        /* related resources: keyword + theme match across the library */
        const lib = [].concat(
          PODCASTS.map((x, i) => ({ x, k: 'Podcast', ic: 'mic', go: '/res/podcast/' + i })), WEBINARS.map((x, i) => ({ x, k: 'Webinar', ic: 'monitor-play', go: '/res/webinar/' + i })),
          LITERATURE.map((x, i) => ({ x, k: 'Literature', ic: 'book-open', go: '/res/literature/' + i })), NEWS.map((x, i) => ({ x, k: 'News article', ic: 'newspaper', go: '/res/news/' + i })));
        const res = lib.map(r => ({ r, s: words.filter(w => r.x.t.toLowerCase().includes(w)).length * 2 + ((r.x.th || []).includes(th) ? 1 : 0) })).filter(o => o.s > 0).sort((a, b) => b.s - a.s).slice(0, 2).map(o => o.r);
        const place = matches.find(m => m.st);
        const state = { th, st, lang, text };
        const tbl = `<div class="bub bot" id="${id}"><div class="who">${I('sparkles')} Platform Assistant</div>
          <p>${strong ? 'Thanks for sharing this. Here is a starting point.' : 'This hasn’t come up in a way the existing keyword matches on this platform recognise, but most commons problems share a similar shape underneath the specifics.'}</p>
          <p>${esc(tip)}</p>${fund ? `<p>${esc(fund)}</p>` : ''}${matches.length ? '<p>A few related threads are already on the forum - see below.</p>' : ''}
          <div class="qacts"><button data-qa="reply">${I('corner-up-left')} Reply</button><button data-qa="helpful">${I('check')} Helpful</button><button data-qa="listen">${I('volume-2')} Listen</button></div><button class="btn btn-primary block pcta" data-post>${I('message-square-plus')} Create a New Thread</button></div>
          ${matches.length ? `<div class="bub bot rel"><div class="kicker">Related thread${matches.length > 1 ? 's' : ''} already on the forum:</div>${matches.map(m => `<button class="match rt" data-go="/thread/${m.id}"><span class="ri">${I('message-square')}</span><span class="rx"><b>${esc(m.t)}</b><small>by ${esc(m.by)}${m.st ? ' · ' + esc(m.st) : ''}</small></span>${I('chevron-right')}</button>`).join('')}
            ${place ? `<button class="maplink" data-go="/map">${I('map-pin')} Explore ${esc(place.st)} on the map</button>` : ''}
            ${res.length ? `<div class="kicker" style="margin-top:16px">${res.length} related resource${res.length > 1 ? 's' : ''}:</div>${res.map(r => `<div class="rr"><span class="ri">${I(r.ic)}</span><span class="rx"><b>${esc(r.x.t)}</b><small>${r.k}</small></span><button class="open" data-go="${r.go}">Open</button></div>`).join('')}` : ''}</div>` : ''}`;
        cv.insertAdjacentHTML('beforeend', tbl); icons(); scrollEnd();
        const box = $('#' + id, v);
        /* typing effect: the answer is written out, then the actions and related items appear */
        { const paras = [...box.querySelectorAll(':scope > p')], full = paras.map(x => x.textContent), tail = [...box.querySelectorAll('.qacts,.pcta')], rel = box.nextElementSibling && box.nextElementSibling.classList.contains('rel') ? box.nextElementSibling : null;
          const hide = els => els.forEach(e => e && (e.style.visibility = 'hidden'));
          const show = els => els.forEach(e => e && (e.style.visibility = ''));
          if (!EMBED || QS.get('type') === '1') {
            paras.forEach(x => { x.textContent = ''; x.style.minHeight = '0'; }); hide(tail); if (rel) rel.style.display = 'none';
            const caret = document.createElement('span'); caret.className = 'tcaret';
            let pi = 0, ci = 0;
            const tick = () => {
              if (!document.body.contains(box)) return;
              if (pi >= paras.length) { caret.remove(); show(tail); if (rel) rel.style.display = ''; scrollEnd(); return; }
              const txt = full[pi]; ci = Math.min(txt.length, ci + 3);
              paras[pi].textContent = txt.slice(0, ci); paras[pi].appendChild(caret);
              if (ci >= txt.length) { pi++; ci = 0; }
              scrollEnd(); setTimeout(tick, 16);
            };
            tick();
          }
        }
        box.onclick = e => {
          const qa = e.target.closest('[data-qa]');
          if (qa) {
            if (qa.dataset.qa === 'reply') { tx.focus(); }
            else if (qa.dataset.qa === 'helpful') { qa.classList.toggle('on'); if (qa.classList.contains('on')) toast('Thanks for the feedback', 'check'); }
            else if (qa.dataset.qa === 'listen') { if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(box.querySelectorAll('p')[1].textContent); u.lang = 'en-IN'; speechSynthesis.speak(u); } catch (er) {} } else toast('Listening isn’t available here', 'volume-x'); }
            return;
          }
          const ed = e.target.closest('[data-edit]');
          if (ed && ed.dataset.edit === 'th') sheet(`<h2>Choose a theme</h2><p class="sub">The assistant picked one - change it if it doesn’t fit.</p><div class="list">${THEMES.map(t => `<button class="li" data-k="${t.key}"><span class="lic" style="background:${t.soft};color:${t.color}">${I(t.icon)}</span><span class="lt"><b>${esc(t.name)}</b></span>${state.th === t.key ? I('check', 'chev') : ''}</button>`).join('')}</div>`, s => $$('[data-k]', s).forEach(b => b.onclick = () => { state.th = b.dataset.k; $('[data-edit=th]', box).innerHTML = esc(THEME[state.th].short) + ' ' + I('pencil'); icons(); closeSheet(); }));
          if (ed && ed.dataset.edit === 'st') sheet(`<h2>Where is this?</h2><p class="sub">Add a state so people nearby can find it.</p><div class="list">${STATES.map(s => `<button class="li" data-s="${esc(s.n)}"><span class="lt"><b>${esc(s.n)}</b></span>${state.st === s.n ? I('check', 'chev') : ''}</button>`).join('')}</div>`, s => $$('[data-s]', s).forEach(b => b.onclick = () => { state.st = b.dataset.s; $('[data-edit=st]', box).innerHTML = esc(state.st) + ' ' + I('pencil'); icons(); closeSheet(); }));
          if (e.target.closest('[data-post]')) { startCreate(state); return; }
        };
      }
      const send = () => {
        const text = tx.value.trim(); if (!text && !atts.length) return;
        const ce = $('#ce', v); if (ce) ce.remove();
        cv.insertAdjacentHTML('beforeend', `<div class="bub me">${esc(text)}${atts.length ? `<div style="margin-top:6px;opacity:.9;font-size:12.5px">${atts.map(a => '📎 ' + esc(a.l)).join('<br>')}</div>` : ''}</div><div class="bub bot" id="typ" style="padding:0"><span class="typing"><i></i><i></i><i></i></span></div>`);
        tx.value = ''; grow(); atts = []; $('#catt', v).innerHTML = ''; scrollEnd();
        setTimeout(() => { const ty = $('#typ', v); if (ty) ty.remove(); reply(text || 'Photo shared'); }, 900);
      };
      $('#csend', v).onclick = send;
      if (demo) { tx.value = 'Our village handpumps run dry every summer - where has the groundwater gone? Please help, Rajasthan'; send(); }
    } };
});
