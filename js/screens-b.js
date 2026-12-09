/* ==========================================================================
   Screens B - resources, community, profile, notifications, account, admin, about
   ========================================================================== */
const KINDS = [['podcasts','Podcasts','podcast'],['webinars','Webinars','monitor-play'],['videos','Videos','circle-play'],['newsfeed','Newsfeed','newspaper'],['laws','Laws and Regulations','scale']];
const KIND_D = { podcasts: 'Listen to conversations on commons', webinars: 'Watch recorded sessions and talks', videos: 'Watch videos on commons', newsfeed: 'Latest news on commons in India', laws: 'Browse laws, acts and policies' };
const RES_ICON = { podcast:['podcast','#e8f0fa','#2f6fb0'], webinar:['monitor-play','#f1eaf7','#7a4fa3'], literature:['book-open','#f6f3e1','#9a7b1c'], news:['newspaper','#e6f3f1','#01796f'], law:['scale','#f6f3e1','#9a7b1c'] };
function resRow(x, kind, idx) {
  if (kind === 'news') {
    const NS = { 'Mongabay India': ['#e1f1ec', '#015c54', 'leaf'], 'Down To Earth': ['#f6efcb', '#7a6a1e', 'globe'] }, [nb, nc, ni] = NS[x.src] || ['#dde9f7', '#2f6fb0', 'newspaper'];
    return `<button class="nws" data-go="${x.url ? webUrl(x.url, x.t) : `/res/${kind}/${idx}`}"><div class="nws-top"><span class="nws-src" style="--nb:${nb};--nc:${nc}"><i>${I(ni)}</i>${esc(x.src || 'News')}</span><span class="nws-date">${I('calendar')}${esc(x.date || '')}</span></div><h3>${esc(x.t)}</h3><div class="nws-go">Read article ${I('arrow-up-right')}</div></button>`;
  }
  const [ic, bg, c] = RES_ICON[kind] || RES_ICON.news;
  return `<button class="rescard" data-go="${x.url ? webUrl(x.url, x.t) : `/res/${kind}/${idx}`}"><div style="flex:1;min-width:0"><h3>${esc(x.t)}</h3><div class="tags">${(x.th || []).slice(0, 3).map(themeTag).join('')}</div>${x.src ? `<div class="rm">${esc([x.date, x.src].filter(Boolean).join(' · '))}</div>` : ''}</div></button>`;
}
const lawRow = (x, i) => `<button class="lawcard" data-go="${x.url ? webUrl(x.url, x.t) : `/res/law/${i}`}"><div style="flex:1;min-width:0"><h3>${esc(x.t)}</h3><div class="tags"><span class="tag" style="--tags:#e6f3f1;--tagc:#015c54">${esc(x.region)}</span><span class="tag">${esc(x.subject)}</span><span class="tag" style="--tags:#f6f3e1;--tagc:#6f6620">${esc(x.type)}</span></div></div></button>`;

/* ---------------------------- Resources ---------------------------- */
R('/resources', (p, q) => {
  const k = KIND_D[q.k] ? q.k : 'podcasts', lv = q.lv || '', LF = { region: [], subject: [], type: [] };
  const hasLv = false;
  return { tab: 'resources', html: `<div class="pagetitle" style="padding:14px 16px 10px"><h1>Resources</h1><p>Curated media, news and law on the commons.</p></div>
    <div class="chips" id="rk">${KINDS.map(([id, n, ic]) => `<button class="chip ${k === id ? 'on' : ''}" data-k="${id}">${I(ic)} ${n}</button>`).join('')}</div>
    ${hasLv ? `<div class="chips" id="rl" style="padding-top:8px">${[['', 'All levels'], ['beginner', 'Beginner'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced']].map(([id, n]) => `<button class="chip ${lv === id ? 'on' : ''}" data-lv="${id}" style="height:32px;font-size:12px">${n}</button>`).join('')}</div>` : ''}
    ${k === 'laws' ? `<div class="pad" style="margin-top:8px;display:flex;gap:10px"><div class="search" style="flex:1">${I('search')}<input id="lw-q" placeholder="Search laws and policies"></div><button class="ibtn" style="width:46px;height:46px" id="lw-f" aria-label="Filter">${I('sliders-horizontal')}<span class="dot hide" id="lw-n" style="top:-2px;right:-2px"></span></button></div>` : ''}
    <div class="scroll under-tab" style="padding-top:12px" id="rs"></div>`,
    mount(v) {
      const rs = $('#rs', v);
      $('#rk', v).onclick = e => { const b = e.target.closest('[data-k]'); if (b) replace('/resources?k=' + b.dataset.k); };
      const rl = $('#rl', v); if (rl) rl.onclick = e => { const b = e.target.closest('[data-lv]'); if (b) replace('/resources?k=' + k + (b.dataset.lv ? '&lv=' + b.dataset.lv : '')); };
      const f = a => lv ? a.filter(x => x.lv === lv) : a;
      const empty = t => `<div class="empty"><div class="eic">${I('inbox')}</div><h3>Nothing here yet</h3><p>${t}</p></div>`;
      if (k === 'videos') rs.innerHTML = `<div class="stack">${VIDEOS.map(v => vcard(v, 1)).join('')}</div>` + share('videos');
      if (k === 'podcasts') { const a = f(PODCASTS); rs.innerHTML = `<div class="pad"><div class="list">${a.length ? a.map(x => resRow(x, 'podcast', PODCASTS.indexOf(x))).join('') : empty('No podcasts at this level.')}</div></div>` + share('podcasts'); }
      if (k === 'webinars') { const a = f(WEBINARS); rs.innerHTML = `<div class="pad"><div class="list">${a.length ? a.map(x => resRow(x, 'webinar', WEBINARS.indexOf(x))).join('') : empty('No webinars at this level.')}</div></div>`; }
      if (k === 'literature') { const a = f(LITERATURE); rs.innerHTML = `<div class="pad"><div class="list">${a.length ? a.map(x => resRow(x, 'literature', LITERATURE.indexOf(x))).join('') : empty('No literature at this level.')}</div></div>`; }
      if (k === 'newsfeed') { const a = f(NEWS); rs.innerHTML = `<div class="pad"><div class="list">${a.length ? a.map(x => resRow(x, 'news', NEWS.indexOf(x))).join('') : empty('No articles at this level.')}</div></div>
        <div class="pad" style="margin-top:18px"><div class="card pad-card" style="background:linear-gradient(135deg,#014a43,#01796f);color:#fff;border:0"><h3 style="font-size:19px">Have a report or article <span style="color:#e2dba8">to share?</span></h3><p style="opacity:.9;font-size:13.5px;margin:6px 0 14px">If you’ve come across a report or article on commons worth sharing with fellow commoners, add it - it’ll appear right here for the whole community.</p><button class="btn btn-light" data-act="submit-link">${I(S.authed ? 'plus' : 'log-in')} ${S.authed ? 'Submit a link' : 'Sign in to submit a link'}</button></div></div>`; }
      if (k === 'laws') {
        const draw = () => { const qv = ($('#lw-q', v).value || '').toLowerCase(); const a = LAWS.map((x, i) => [x, i]).filter(([x]) => (!LF.region.length || LF.region.includes(x.region)) && (!LF.subject.length || LF.subject.includes(x.subject)) && (!LF.type.length || LF.type.includes(x.type)) && (!qv || x.t.toLowerCase().includes(qv)));
          rs.innerHTML = `<div class="pad"><div class="muted" style="font-size:12.5px;margin:0 2px 8px">${a.length} laws, policies and notifications</div><div class="list">${a.length ? a.map(([x, i]) => lawRow(x, i)).join('') : empty('No laws match these filters.')}</div></div>`;
          const n = LF.region.length + LF.subject.length + LF.type.length; const d = $('#lw-n', v); d.classList.toggle('hide', !n); d.textContent = n; icons(); };
        $('#lw-q', v).oninput = draw; draw();
        $('#lw-f', v).onclick = () => sheet(`<div style="display:flex;justify-content:space-between;align-items:center"><h2>Filter laws</h2><button class="kicker" style="color:var(--green)" id="lf-clr">Clear all</button></div>${['region', 'subject', 'type'].map(g => `<div class="grp-h" style="padding-left:0">${g}</div><div class="list">${LAW_FACETS[g].map(o => `<button class="li check ${LF[g].includes(o) ? 'on' : ''}" style="padding:12px 16px" data-g="${g}" data-o="${esc(o)}"><span class="bx">${I('check')}</span><span class="lt"><b style="font-weight:700">${esc(o)}</b></span><span class="ct">${LAWS.filter(x => x[g] === o).length}</span></button>`).join('')}</div>`).join('')}<div class="acts"><button class="btn btn-primary block" data-close>Show results</button></div>`,
          s => { $$('[data-g]', s).forEach(b => b.onclick = () => { const a = LF[b.dataset.g], o = b.dataset.o, i = a.indexOf(o); i < 0 ? a.push(o) : a.splice(i, 1); b.classList.toggle('on'); draw(); }); $('#lf-clr', s).onclick = () => { LF.region = []; LF.subject = []; LF.type = []; $$('.check', s).forEach(x => x.classList.remove('on')); draw(); }; });
      }
      icons();
    } };
});
const share = k => `<div class="pad" style="margin-top:18px"><div class="card pad-card"><div style="display:flex;gap:14px;align-items:center"><span class="lic" style="width:46px;height:46px;border-radius:16px;background:var(--gold-soft);color:var(--gold-d);display:grid;place-items:center">${I('mail')}</span><div style="flex:1"><b style="font:800 15px var(--serif);display:block">Have a video or podcast to share?</b><span class="muted" style="font-size:12.5px">Videos up to 30 min · podcasts up to 15 min.</span></div></div><a class="btn btn-outline block" style="margin-top:12px" href="mailto:admin@indiancommoner.org">${I('mail')} admin@indiancommoner.org</a></div></div>`;
ACT['submit-link'] = () => { if (needAuth('Sign in to submit a link')) go('/submit'); };


/* In-app web viewer: Resources links open inside the app instead of a new tab */
const webUrl = (u, t) => '/web?u=' + encodeURIComponent(u) + '&t=' + encodeURIComponent(t || '');
const embedUrl = u => { const m = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/); return m ? `https://www.youtube.com/embed/${m[1]}?rel=0&playsinline=1` : u; };
R('/web', (p, q) => {
  const u = q.u || '', t = q.t || 'Resource';
  if (!/^https?:\/\//i.test(u)) return { html: bar('Resource') + '<div class="empty"><h3>Link not available</h3></div>' };
  const host = u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
  return { cls: 'webv', html: bar(host, `<a class="ibtn" href="${esc(u)}" target="_blank" rel="noopener noreferrer" aria-label="Open in browser">${I('external-link')}</a>`) + `<div class="webbox">
    <div class="webload" id="webload"><span class="spin"></span><b>Opening ${esc(host)}…</b></div>
    <div class="webfail" id="webfail" hidden><div class="eic">${I('globe')}</div><h3>${esc(host)} can’t be shown inside the app</h3><p>Some sites don’t allow being embedded. You can read it in your browser instead.</p><a class="btn btn-primary" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${I('external-link')} Open in browser</a></div>
    <iframe id="webfr" src="${esc(embedUrl(u))}" title="${esc(t)}" referrerpolicy="no-referrer" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div>`,
    mount(v) { const fr = $('#webfr', v), ld = $('#webload', v), fl = $('#webfail', v); if (!fr) return;
      let done = false; fr.addEventListener('load', () => { done = true; ld.hidden = true; });
      setTimeout(() => { if (!done) { ld.hidden = true; fl.hidden = false; fr.style.visibility = 'hidden'; } }, 9000); } };
});

const RES_SET = { podcast: PODCASTS, webinar: WEBINARS, literature: LITERATURE, news: NEWS, law: LAWS };
R('/res/:kind/:i', p => {
  const x = RES_SET[p.kind][+p.i]; if (!x) return { html: bar('Resource') };
  const [ic, bg, c] = RES_ICON[p.kind], key = p.kind + p.i, saved = S.saved.has(key), host = x.url ? x.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : '';
  const name = { podcast: 'Podcast', webinar: 'Webinar', literature: 'Literature', news: 'News article', law: 'Law & regulation' }[p.kind];
  return { html: bar(name, shareBtn) + `<div class="scroll"><div class="pad" style="padding-top:8px">
    <div class="ric" style="width:68px;height:68px;border-radius:22px;background:${bg};color:${c};display:grid;place-items:center;margin-bottom:16px"><i data-lucide="${ic}" style="width:32px;height:32px"></i></div>
    <h1 style="font-size:24px;line-height:1.2;letter-spacing:-.025em">${esc(x.t)}</h1>
    <div class="tags dtags" style="margin:14px 0">${p.kind === 'law' ? `<span class="tag" style="--tags:#e6f3f1;--tagc:#015c54">${esc(x.region)}</span><span class="tag">${esc(x.subject)}</span><span class="tag" style="--tags:#f6f3e1;--tagc:#6f6620">${esc(x.type)}</span>` : (x.th || []).map(k => `<button class="tag" data-go="/discuss/theme/${k}" style="--tags:${THEME[k].soft};--tagc:${THEME[k].color}">#${esc(THEME[k].name)}</button>`).join('')}${lvl(x.lv)}</div>
    ${p.kind === 'news' ? `<p class="muted" style="margin-bottom:16px">${esc(x.date)} · ${esc(x.src)}</p><div class="note" style="margin-bottom:16px">${I('info')}<span>The article text belongs to its original publisher, so it opens on ${esc(x.src)}.</span></div>` : ''}
    <div class="card pad-card" style="margin-bottom:16px">${host ? `<div class="kv"><span>Source</span><span>${esc(host)}</span></div>` : ''}<div class="kv"><span>Type</span><span>${name}</span></div><div class="kv"><span>Author / source</span><span>${esc(x.by || x.src || host || 'Indian Commoner')}</span></div><div class="kv"><span>Language</span><span>${esc(x.lang || 'English')} <button style="color:var(--green);font-weight:800;margin-left:6px" data-act="noop">Other versions</button></span></div>${x.lv ? `<div class="kv"><span>Level</span><span style="text-transform:capitalize">${x.lv}</span></div>` : ''}${x.date ? `<div class="kv"><span>Published</span><span>${esc(x.date)}</span></div>` : ''}</div>
    <div style="display:grid;gap:10px"><button class="btn btn-primary block" ${x.url ? `data-go="${webUrl(x.url, x.t)}"` : 'data-act="noop"'}>${I(p.kind === 'podcast' ? 'headphones' : 'globe')} ${p.kind === 'podcast' ? 'Listen' : p.kind === 'law' ? 'Open document' : 'Read article'}</button>
    <button class="btn ${saved ? 'btn-sent' : 'btn-outline'} block" data-act="save" data-key="${key}">${I(saved ? 'bookmark-check' : 'bookmark')} ${saved ? 'Saved' : 'Save for later'}</button>
    <button class="btn ${(S.offline || []).includes(key) ? 'btn-sent' : 'btn-outline'} block" data-act="dl" data-key="${key}">${I((S.offline || []).includes(key) ? 'circle-check' : 'download')} ${(S.offline || []).includes(key) ? 'Available offline' : 'Download for offline'}</button>
    <button class="btn btn-ghost block" data-act="report">${I('flag')} Report this resource</button></div>
    ${(() => { const rel = RES_SET[p.kind].map((y, j) => [y, j]).filter(([y, j]) => j !== +p.i).slice(0, 3); return rel.length ? `<div class="kicker" style="margin:24px 2px 10px">Related resources</div><div class="list">${rel.map(([y, j]) => `<button class="li" data-go="${y.url ? webUrl(y.url, y.t) : '/res/' + p.kind + '/' + j}"><span class="lic">${I(ic)}</span><span class="lt"><b style="font-weight:700">${esc(y.t)}</b><small>${name}</small></span>${I('chevron-right', 'chev')}</button>`).join('')}</div>` : ''; })()}
    </div></div>` };
});
ACT.dl = el => { if (!needAuth('Sign in to download resources')) return; const k = el.dataset.key; S.offline = S.offline || []; const i = S.offline.indexOf(k); i < 0 ? S.offline.push(k) : S.offline.splice(i, 1); save(); const on = i < 0; el.className = 'btn block ' + (on ? 'btn-sent' : 'btn-outline'); el.innerHTML = I(on ? 'circle-check' : 'download') + (on ? ' Available offline' : ' Download for offline'); icons(); toast(on ? 'Saved for offline use' : 'Removed from offline', 'download'); };
ACT.noop = (el, e) => { e.preventDefault(); toast('Link not available in this design', 'info'); };
ACT.save = el => { if (!needAuth('Sign in to save resources')) return; const k = el.dataset.key; S.saved.has(k) ? S.saved.delete(k) : S.saved.add(k); save(); const on = S.saved.has(k); el.className = 'btn block ' + (on ? 'btn-sent' : 'btn-outline'); el.innerHTML = I(on ? 'bookmark-check' : 'bookmark') + (on ? ' Saved' : ' Save for later'); icons(); toast(on ? 'Saved to your library' : 'Removed', 'bookmark'); };

R('/video/:id', p => {
  const v = VIDEOS.find(x => x.id === p.id); if (!v) return { html: bar('Video') };
  return { html: bar('Video', shareBtn) + `<div class="scroll"><button class="vthumb" style="display:block;width:100%;border:0;padding:0;border-radius:0" data-go="${webUrl('https://www.youtube.com/watch?v=' + v.id, v.t)}" aria-label="Play video"><img src="${yt(v.id)}" alt="" ${imgFail}><span class="play" style="width:64px;height:64px;margin:-32px 0 0 -32px">${I('play')}</span></button>
    <div class="pad" style="padding-top:16px"><h1 style="font-size:21px;line-height:1.25;letter-spacing:-.02em">${esc(v.t)}</h1><div class="src" style="display:flex;gap:6px;align-items:center;color:var(--muted-2);margin:8px 0 12px;font-size:13px">${I('youtube')} ${esc(v.src)}</div>
      <div class="tags dtags" style="margin-bottom:16px">${v.th.map(k => `<button class="tag" data-go="/discuss/theme/${k}" style="--tags:${THEME[k].soft};--tagc:${THEME[k].color}">#${esc(THEME[k].name)}</button>`).join('')}</div>
      <div style="display:flex;gap:10px"><button class="btn btn-primary" style="flex:1" data-go="${webUrl('https://www.youtube.com/watch?v=' + v.id, v.t)}">${I('play')} Watch video</button><button class="ibtn" style="width:50px;height:50px" data-act="save" data-key="video${v.id}">${I('bookmark')}</button></div></div>
    <div class="sect"><div class="sect-h"><h2>More videos</h2></div><div class="hscroll">${VIDEOS.filter(x => x.id !== v.id).slice(0, 5).map(x => vcard(x)).join('')}</div></div></div>` };
});

/* ---------------------------- Community ---------------------------- */
const mfriendBtn = n => S.friends.has(n) ? `<button class="btn btn-outline sm" data-act="friend" data-n="${esc(n)}">${I('check')} Following</button>` : `<button class="btn btn-primary sm" data-act="friend" data-n="${esc(n)}">${I('user-plus')} Follow</button>`;
const mcardHtml = m => `<div class="mcard"><button style="display:flex;gap:12px;align-items:center;flex:1;min-width:0;text-align:left" data-go="/member/${encodeURIComponent(m.n)}">${av(m.n)}<div class="mt"><b>${esc(m.n)}</b><small>${esc(m.h)}</small></div></button><span data-fb="${esc(m.n)}">${mfriendBtn(m.n)}</span></div>`;
ACT.friend = el => {
  if (!needAuth('Sign in to follow members')) return; const n = el.dataset.n;
  S.friends.has(n) ? S.friends.delete(n) : S.friends.add(n); save();
  $$(`[data-fb="${CSS.escape(n)}"]`).forEach(x => x.innerHTML = mfriendBtn(n)); icons(); toast(S.friends.has(n) ? 'You are now following ' + n : 'Unfollowed ' + n, 'user-plus');
};
function teamHtml(key) { return `<div class="stack">${TEAM[key].map((m, i) => `<article class="pcard"><div class="pp"><img src="${m[3]}" alt="${esc(m[0])}" loading="lazy" ${imgFail}></div><div class="pb"><h3>${esc(m[0])}</h3><span class="role">${esc(m[1])}</span><p class="cl">${esc(m[2])}</p>${m[2].length > 120 ? `<button class="more" data-act="exp">Read more</button>` : ''}</div></article>`).join('')}</div>`; }
ACT.exp = el => { const p = el.previousElementSibling; p.classList.toggle('cl'); el.textContent = p.classList.contains('cl') ? 'Read more' : 'Show less'; };

/* 20 real members + sample members so the list can page up to 179 (placeholder profiles) */
let _allM = null;
function allMembers() {
  if (_allM) return _allM;
  const F = ['Meera','Kiran','Suresh','Pooja','Arjun','Deepa','Mohan','Nisha','Vikram','Radha','Sanjay','Geeta','Harish','Lata','Prakash','Usha','Naveen','Savita','Rohan','Tara','Imran','Fatima','Joseph','Mary','Gurpreet','Lalit','Bhavna','Dinesh','Kavita','Manoj'];
  const L = ['rao','nair','das','patel','singh','kumar','reddy','joshi','gowda','menon','yadav','mishra','bose','iyer','sharma'];
  const out = MEMBERS.slice(); let i = 0;
  while (out.length < 179) { const f = F[i % F.length], l = L[(i * 7 + (i / F.length | 0)) % L.length]; out.push({ n: f + (i >= F.length ? ' ' + l[0].toUpperCase() + l.slice(1) : ''), h: '@' + f.toLowerCase() + l + (i >= F.length ? i : '') }); i++; }
  return (_allM = out);
}
R('/community', (p, q) => {
  const k = q.k || 'members', tm = q.team || 'core';
  return { tab: 'community', html: `<div class="pagetitle" style="padding:14px 16px 10px"><h1>Community</h1></div>
    <div class="pad" style="margin-bottom:12px"><div class="seg"><button class="${k === 'members' ? 'on' : ''}" data-go="/community?k=members" data-act="rep">${I('users-round')} Members</button><button class="${k === 'team' ? 'on' : ''}" data-go="/community?k=team" data-act="rep">${I('badge-check')} IC Team</button></div></div>
    ${k === 'members'
      ? `<div class="pad" style="margin-bottom:10px"><div class="search">${I('search')}<input id="mq" placeholder="Search members…"></div></div><div class="chips" style="padding-bottom:10px">${['Last active', 'Alphabetical', 'Newest'].map((n, i) => `<button class="chip ${i ? '' : 'on'}" data-ord>${n}</button>`).join('')}</div><div class="scroll under-tab"><div class="pad"><div class="muted" id="mcount" style="font-size:12.5px;margin:0 2px 8px">Viewing 1 – 20 of 179 active members</div><div class="list" id="ml">${MEMBERS.map(mcardHtml).join('')}</div><button class="btn btn-outline block" style="margin-top:14px;display:flex;gap:10px;align-items:center;justify-content:center" data-act="more-m"><span>Load more members</span></button></div></div>`
      : `<div class="chips" style="padding-bottom:12px">${[['core', 'Core / Operations'], ['dev', 'Development'], ['advisory', 'Advisory Board']].map(([id, n]) => `<button class="chip ${tm === id ? 'on' : ''}" data-go="/community?k=team&team=${id}" data-act="rep">${n}</button>`).join('')}</div><div class="scroll under-tab">${teamHtml(tm)}</div>`}`,
    mount(v) {
      if (!$('#ml', v)) return;
      const ord = () => ($$('[data-ord].on', v)[0] || {}).textContent || 'Last active', STEP = 20;
      let n = STEP;
      const draw = () => {
        const t = (($('#mq', v) || {}).value || '').toLowerCase(), o = ord();
        let a = allMembers().filter(m => (m.n + m.h).toLowerCase().includes(t));
        if (o === 'Alphabetical') a.sort((x, y) => x.n.localeCompare(y.n)); if (o === 'Newest') a.reverse();
        const shown = a.slice(0, n), more = $('[data-act="more-m"]', v), cnt = $('#mcount', v);
        $('#ml', v).innerHTML = shown.map(mcardHtml).join('') || `<div class="empty"><h3>No members found</h3></div>`;
        if (cnt) cnt.textContent = a.length ? `Viewing 1 – ${shown.length} of ${a.length} active members` : '';
        if (more) { more.hidden = shown.length >= a.length; more.innerHTML = '<span>Load more members</span>'; more.disabled = false; }
        icons();
      };
      const mq = $('#mq', v); if (mq) mq.oninput = () => { n = STEP; draw(); };
      $$('[data-ord]', v).forEach(b => b.onclick = () => { $$('[data-ord]', v).forEach(x => x.classList.toggle('on', x === b)); n = STEP; draw(); });
      const more = $('[data-act="more-m"]', v);
      if (more) more.onclick = e => { e.stopImmediatePropagation(); more.disabled = true; more.innerHTML = '<span class="spin" style="width:18px;height:18px;border-width:2px"></span> Loading…'; setTimeout(() => { n += STEP; const sc = $('.scroll', v), y = sc.scrollTop; draw(); sc.scrollTop = y; }, 500); };
      draw();
    } };
});
ACT.rep = (el, e) => { /* handled by data-go replace */ };
document.addEventListener('click', e => { const el = e.target.closest('[data-act="rep"]'); if (el && el.dataset.go) { e.stopImmediatePropagation(); replace(el.dataset.go); } }, true);
ACT['more-m'] = () => toast('Page 2 of 10', 'chevrons-down');
R('/team', (p, q) => ({ html: bar('IC Team') + `<div class="chips" style="padding-bottom:12px">${[['core', 'Core / Operations'], ['dev', 'Development'], ['advisory', 'Advisory Board']].map(([id, n]) => `<button class="chip ${(q.team || 'core') === id ? 'on' : ''}" data-act="rep" data-go="/team?team=${id}">${n}</button>`).join('')}</div><div class="scroll">${teamHtml(q.team || 'core')}</div>` }));

/* seeded, deterministic sample profile content (public profiles carry no real data in the web prototype either) */
function rng(name) { let h = 0; for (const c of name) h = (h * 41 + c.charCodeAt(0)) >>> 0; let s = (h || 1) % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647, (s - 1) / 2147483646); }
const LOCS = ['India', 'Rajasthan, India', 'Karnataka, India', 'Odisha, India', 'Maharashtra, India', 'Uttarakhand, India', 'Andhra Pradesh, India', 'Madhya Pradesh, India'];
const ABOUTS = ['Interested in community-led management of shared natural resources.', 'Follows discussions on village commons and local governance.', 'Here to learn from others working on commons issues across India.', 'Occasional contributor to the forum and resource library.', 'Curious about how different states handle common land and water.'];
const POSTS = ['Shared a thought on the Discussion forum.', 'Replied to a thread in the Discussion forum.', 'Posted a question under Chat with us.', 'Commented on a resource in the Resources section.', 'Joined a new discussion thread.'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function mediaTabs(r, own) {
  const tn = [['photos', 'image', 'Photo', '#01796f'], ['videos', 'film', 'Clip', '#a89c50'], ['audios', 'volume-2', 'Voice note', '#2a9d8f'], ['files', 'file', 'Document', '#8f8440']];
  return `<div class="chips" id="mt" style="padding-top:14px">${tn.map(([k, ic, , ], i) => `<button class="chip ${i ? '' : 'on'}" data-m="${k}">${I(ic)} ${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>${own ? `<div class="pad"><button class="upz" data-act="upload"><span class="uic">${I('upload')}</span><span><b>Upload to your media</b><small>Photos, videos, audio and files up to 25 MB</small></span></button></div>` : ''}<div style="height:6px"></div>${tn.map(([k, ic, lb, col], i) => `<div class="mgrid" data-mp="${k}" ${i ? 'hidden' : ''} style="grid-template-columns:repeat(3,1fr);gap:8px">${Array.from({ length: 3 + Math.floor(r() * 4) }, (_, j) => `<div class="mt-tile" style="background:${col}${['', 'dd', 'bb'][j % 3]}">${I(ic)}<span>${lb} ${j + 1}</span></div>`).join('')}</div>`).join('')}`;
}
R('/member/:name', p => {
  const n = p.name, r = rng(n), friend = S.friends.has(n);
  const last = n.includes(' ') ? n.split(' ').slice(1).join(' ') : '-', loc = LOCS[Math.floor(r() * LOCS.length)], since = MONTHS[Math.floor(r() * 12)] + ' ' + (2019 + Math.floor(r() * 7)), about = ABOUTS[Math.floor(r() * ABOUTS.length)];
  const pool = MEMBERS.filter(m => m.n !== n), fr = pool.sort(() => r() - .5).slice(0, 8), posts = POSTS.slice().sort(() => r() - .5).slice(0, 3);
  return { html: `<div class="scroll" id="pf">
    <div class="cover"><div style="position:absolute;left:16px;top:10px;z-index:2"><button class="ibtn glass" data-back>${I('chevron-left')}</button></div></div>
    <div class="idrow">${av(n, 'lg')}<div style="padding-bottom:6px"><h1>${esc(n)}</h1><span class="status">Offline</span></div></div>
    <div class="pad" style="display:flex;gap:10px;margin:16px 0 4px"><button class="btn ${friend ? 'btn-outline' : 'btn-primary'} sm" style="flex:1;height:44px" data-act="pf-friend" data-n="${esc(n)}">${friend ? I('check') + ' Following' : I('user-plus') + ' Follow'}</button><button class="btn btn-outline sm" style="height:44px" data-act="rep-user" data-n="${esc(n)}" aria-label="Report member">${I('flag')}</button></div>
    <div class="tabs" id="pt"><button class="on" data-t="info">${I('info')} Info</button><button data-t="friends">Following <span class="bd">${fr.length}</span></button><button data-t="posts">Posts</button><button data-t="media">Media <span class="bd">14</span></button></div>
    <div id="pp"><div data-p="info" class="pad" style="padding-top:14px">${[['About', [['user', 'Name', esc(n)], ['map-pin', 'Location', loc], ['calendar', 'Member since', since]]]].map(([h, rows]) => `<div class="pgrp"><div class="pgh">${h}</div><div class="pcard">${rows.map(([ic, l, v]) => `<div class="pinf"><span class="pic">${I(ic)}</span><div><small>${l}</small><b>${v}</b></div></div>`).join('')}</div></div>`).join('')}<div class="pgrp"><div class="pgh">Bio</div><div class="pcard"><div class="pinf"><span class="pic">${I('quote')}</span><div><b style="font-weight:700">${esc(about)}</b></div></div></div></div></div>
    <div data-p="friends" hidden><div class="list" style="margin:14px 16px 0">${fr.map(m => `<div class="mcard"><button style="display:flex;gap:12px;align-items:center;flex:1;text-align:left" data-go="/member/${encodeURIComponent(m.n)}">${av(m.n)}<div class="mt"><b>${esc(m.n)}</b><small>${esc(m.h)}</small></div></button><span data-fb="${esc(m.n)}">${mfriendBtn(m.n)}</span></div>`).join('')}</div></div>
    <div data-p="posts" hidden class="pad" style="padding-top:14px"><div class="list">${posts.map(t => `<div class="li"><span class="lic">${I('message-square')}</span><span class="lt"><b style="font-weight:700">${esc(t)}</b><small>${['2 days ago', '1 week ago', '1 month ago'][Math.floor(r() * 3)]}</small></span></div>`).join('')}</div></div>
    <div data-p="media" hidden>${mediaTabs(r)}</div></div>
    <p class="hint" style="text-align:center;padding:20px 30px">Sample profile details - public profiles on the live forum are mostly bare.</p></div>`,
    mount(v) { profileTabs(v); } };
});
function profileTabs(v) {
  const pt = $('#pt', v); if (pt) pt.onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; $$('button', pt).forEach(x => x.classList.toggle('on', x === b)); $$('[data-p]', v).forEach(x => x.hidden = x.dataset.p !== b.dataset.t); };
  const mt = $('#mt', v); if (mt) mt.onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; $$('.chip', mt).forEach(x => x.classList.toggle('on', x === b)); $$('[data-mp]', v).forEach(x => x.hidden = x.dataset.mp !== b.dataset.m); };
}
ACT['pf-friend'] = el => {
  if (!needAuth('Sign in to follow members')) return; const n = el.dataset.n;
  S.friends.has(n) ? S.friends.delete(n) : S.friends.add(n); save(); render(true); toast(S.friends.has(n) ? 'You are now following ' + n : 'Unfollowed ' + n, 'user-plus');
};
ACT['rep-user'] = el => { if (!needAuth('Sign in to report')) return; sheet(`<h2>Report ${esc(el.dataset.n)}</h2><p class="sub">Tell moderators what is wrong with this profile.</p><div class="list" style="margin-top:12px">${['Spam or fake profile', 'Inappropriate content', 'Harassment', 'Other'].map(r => `<button class="li" data-v="${r}"><span class="lic">${I('flag')}</span><span class="lt"><b>${r}</b></span></button>`).join('')}</div>`, s => $$('[data-v]', s).forEach(x => x.onclick = () => { closeSheet(); toast('Report sent to moderators', 'flag'); })); };


/* ---------------------------- Notifications ---------------------------- */
function notifs() {
  if (!S.authed || S.cleared) return [];
  const when = ['2 h ago', 'Yesterday', '2 days ago', '3 days ago', '4 days ago'];
  const out = ['handpumps', 'overgrazing', 'grove', 'mgnrega', 'tank'].map(id => THREAD[id]).filter(t => S.subs.has(t.th)).map((t, i) => ({ id: 'n-' + t.id, ic: 'message-square', th: t.th, title: 'New discussion in ' + THEME[t.th].short, sub: t.t, when: when[i], go: '/thread/' + t.id }));
  out.push({ id: 'n-fr', ic: 'user-plus', th: 'x', title: 'Wijay started following you', sub: 'You will see each other’s contributions', when: '3 days ago', go: '/member/Wijay' });
  out.push({ id: 'n-up', ic: 'badge-check', th: 'ok', title: 'A moderator approved your resource', sub: 'Your newsfeed link is now live', when: '1 week ago', go: '/resources?k=newsfeed' });
  return out;
}
R('/notifications', (p, q) => {
  const f = q.f || 'all', all = notifs(), un = all.filter(n => !S.read.has(n.id)), list = f === 'unread' ? un : all;
  const bg = n => n.th === 'x' ? ['#dde9f7', '#2f6fb0'] : n.th === 'ok' ? ['#e6f3e8', '#2d7a3e'] : [THEME[n.th].soft, THEME[n.th].color];
  return { html: bar('Notifications', S.authed && all.length ? `<button class="ibtn" data-act="n-menu">${I('more-horizontal')}</button>` : '') + (!S.authed
    ? `<div class="empty" style="margin-top:50px"><div class="eic">${I('bell-ring')}</div><h3>Sign in to see your notifications</h3><p>Notifications come from the themes you subscribe to in your profile.</p><button class="btn btn-primary" data-go="/login">Sign in</button></div>`
    : `<div class="pad" style="margin-bottom:12px"><div class="seg"><button class="${f === 'all' ? 'on' : ''}" data-act="rep" data-go="/notifications">All <span class="counter">${all.length}</span></button><button class="${f === 'unread' ? 'on' : ''}" data-act="rep" data-go="/notifications?f=unread">Unread <span class="counter">${un.length}</span></button></div></div>
    <div class="scroll"><div class="pad">${list.length ? `<div class="list">${list.map(n => { const [b, c] = bg(n); return `<button class="nrow ${S.read.has(n.id) ? '' : 'unread'}" data-act="n-open" data-id="${n.id}" data-go="${n.go}"><span class="nic" style="--ns:${b};--nc:${c}">${I(n.ic)}</span><div style="flex:1;min-width:0"><b>${esc(n.title)}</b><small style="display:block;margin:2px 0">${esc(n.sub)}</small><small>${n.when}</small></div></button>`; }).join('')}</div>` : `<div class="empty"><div class="eic">${I('bell')}</div><h3>${f === 'unread' ? 'You’re all caught up' : 'No notifications'}</h3><p>New discussions in the themes you subscribe to will show up here.</p></div>`}
    </div></div>`) };
});
ACT['n-open'] = el => { S.read.add(el.dataset.id); save(); };
ACT['n-menu'] = () => sheet(`<h2>Notifications</h2><div class="list" style="margin-top:12px"><button class="li" data-v="r"><span class="lic">${I('check-check')}</span><span class="lt"><b>Mark all as read</b></span></button><button class="li danger" data-v="c"><span class="lic">${I('trash-2')}</span><span class="lt"><b>Clear all</b></span></button></div>`, s => { $('[data-v=r]', s).onclick = () => { notifs().forEach(n => S.read.add(n.id)); save(); closeSheet(); render(true); }; $('[data-v=c]', s).onclick = () => { S.cleared = true; save(); closeSheet(); render(true); }; });

/* ---------------------------- Account hub ---------------------------- */
const li = (ic, t, s, go, extra = '') => `<button class="li ${extra}" data-go="${go}"><span class="lic">${I(ic)}</span><span class="lt"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${I('chevron-right', 'chev')}</button>`;
R('/me', () => {
  const mod = ['Moderator', 'Admin'].includes(S.role);
  return { html: bar('Account', '') + `<div class="scroll" style="padding-bottom:40px">
    ${S.authed
      ? `<div class="acct-hero">${avMe('lg')}<div class="ah-t"><h2>${ME.name}</h2><span class="ah-mail">${ME.email}</span><span class="rolepill">${roleLabel(S.role)}</span></div></div>`
      : `<div class="acct-hero" style="flex-direction:column;align-items:flex-start;gap:12px"><div><h2>Join the conversation</h2><span>Sign in to post, reply, subscribe to themes and message friends.</span></div><div style="display:flex;gap:10px;width:100%"><button class="btn btn-light" style="flex:1" data-go="/login">Sign in</button><button class="btn" style="flex:1;border:1.5px solid rgba(255,255,255,.55);color:#fff" data-go="/register">Create account</button></div></div>`}
    ${S.authed ? `<div class="grp-h">My account</div><div class="pad"><div class="list">${li('user', 'My profile', 'Info, following, posts and media', '/profile')}${S.role === 'CRP' ? li('sprout', 'Contribute field knowledge', 'Stories, local knowledge, case studies', '/contribute') : ''}${li('plus-circle', 'Submit a resource', 'Share a link with the community', '/submit')}${li('refresh-cw', 'Offline & sync', S.outbox.filter(o => o.st !== 'done').length + ' waiting to sync', '/offline')}${li('settings', 'Account settings', 'Notifications, privacy, password', '/settings')}</div></div>` : ''}
    ${mod ? `<div class="grp-h">Moderation</div><div class="pad"><div class="list">${li('flag', 'Reported content', (S.reports || []).filter(x => x.st === 'Pending' || x.st === 'Under review').length + ' reports waiting', '/reports')}</div></div>` : ''}
    <div class="grp-h">About</div><div class="pad"><div class="list">${li('info', 'About Indian Commoner', 'Purpose, team and information', '/about')}${li('book-open', 'What are commons', '', '/about/commons')}${li('users', 'Who is a commoner', '', '/about/commoner')}${li('target', 'Purpose of the Indian Commoner', '', '/about/purpose')}${li('badge-check', 'IC Team', 'Core, development and advisory', '/team')}${li('clipboard-check', 'Take a test! Are you a commoner?', '', '/quiz')}</div></div>
    <div class="grp-h">App</div><div class="pad"><div class="list"><button class="li" data-act="lang"><span class="lic">${I('languages')}</span><span class="lt"><b>Language</b><small>${S.lang}</small></span>${I('chevron-right', 'chev')}</button>${li('mail', 'Contact us', 'admin@indiancommoner.org', '/contact')}${li('file-text', 'Terms of use', '', '/terms')}${li('lock', 'Privacy policy', '', '/privacy')}</div></div>
    ${S.authed ? `<div class="pad" style="margin-top:20px"><button class="btn btn-outline block" style="color:var(--red);border-color:#f3c9d1" data-act="signout">${I('log-out')} Sign out</button></div>` : ''}
    <div class="partners" style="padding-top:22px"><div class="logos"><img src="assets/img/cense-logo.png" alt=""><img src="assets/img/fes-logo.svg" alt=""></div><p>Indian Commoner · CC-BY 4.0 License</p></div></div>`,
    mount() {} };
});
ACT.signout = () => confirmSheet({ title: 'Sign out?', text: 'You can sign back in any time with a one-time password.', ok: 'Sign out', icon: 'log-out', onOk: () => { S.authed = false; S.role = 'Member'; save(); window.__fromLogout = true; tabTo('/splash'); } });

R('/saved', () => { const items = [...S.saved].map(k => { const m = /^(\D+)(\d+)$/.exec(k); return m && RES_SET[m[1]] ? [m[1], +m[2]] : null; }).filter(Boolean);
  return { html: bar('Saved resources') + `<div class="scroll"><div class="pad">${items.length ? `<div class="list">${items.map(([k, i]) => resRow(RES_SET[k][i], k, i)).join('')}</div>` : `<div class="empty"><div class="eic">${I('bookmark')}</div><h3>Nothing saved yet</h3><p>Tap “Save for later” on any resource to keep it here.</p><button class="btn btn-primary" data-tab="/resources">Browse resources</button></div>`}</div></div>` }; });

R('/profile', (p, q) => {
  if (!S.authed) return { html: bar('My profile') + `<div class="empty" style="margin-top:50px"><div class="eic">${I('lock')}</div><h3>Sign in to view your profile</h3><button class="btn btn-primary" data-go="/login">Sign in</button></div>` };
  const r = rng('Priya Sharma'), fr = [...S.friends].map(n => MEMBERS.find(m => m.n === n) || { n, h: '@' + n.toLowerCase() });
  return { html: `<div class="scroll"><div class="cover pcover ${coverCls()}" id="mycover" style="${coverCss()}"><div style="position:absolute;left:16px;top:10px;z-index:2"><button class="ibtn glass" data-back>${I('chevron-left')}</button></div><div style="position:absolute;right:16px;top:10px;z-index:2"><button class="ibtn glass" data-act="banner" aria-label="Change banner">${I('pencil')}</button></div></div>
    <div class="idrow">${avMe('lg')}<div style="padding-bottom:6px;flex:1;min-width:0"><h1>${ME.name}</h1><span class="status role">${roleLabel(S.role)}</span></div></div>
    <div class="pmeta"><span>${I('map-pin')} ${ME.loc}</span><span>${I('briefcase')} ${ME.desig}</span><span>${I('building-2')} ${ME.org}</span></div>
    <div class="pad"><div class="pstats"><button data-pt="friends"><b>${fr.length}</b><span>Following</span></button><button data-pt="posts"><b>${S.myThreads.length}</b><span>Posts</span></button><button data-go="/saved"><b>${S.saved.size}</b><span>Saved</span></button></div></div>
    <div class="tabs" id="pt" style="margin-top:14px"><button class="on" data-t="info">${I('info')} Info</button><button data-t="friends">Following <span class="bd">${fr.length}</span></button><button data-t="posts">Posts <span class="bd">${S.myThreads.length}</span></button><button data-t="media">Media</button></div>
    <div id="pp"><div data-p="info" class="pad" style="padding-top:14px">${[['Contact', [['mail', 'Email', ME.email], ['smartphone', 'Phone', ME.phone], ['map-pin', 'Location', ME.loc]]], ['Work', [['building-2', 'Organization', ME.org], ['briefcase', 'Designation', ME.desig]]]].map(([h, rows]) => `<div class="pgrp"><div class="pgh">${h}</div><div class="pcard">${rows.map(([ic, l, v]) => `<div class="pinf"><span class="pic">${I(ic)}</span><div><small>${l}</small><b>${v}</b></div></div>`).join('')}</div></div>`).join('')}<button class="btn btn-primary block" style="margin-top:6px" data-go="/edit-profile">${I('pencil')} Edit profile</button></div>
    <div data-p="friends" hidden>${fr.length ? `<div class="list" style="margin:14px 16px 0">${fr.map(m => `<div class="mcard"><button style="display:flex;gap:12px;align-items:center;flex:1;text-align:left" data-go="/member/${encodeURIComponent(m.n)}">${av(m.n)}<div class="mt"><b>${esc(m.n)}</b><small>${esc(m.h)}</small></div></button><span data-fb="${esc(m.n)}">${mfriendBtn(m.n)}</span></div>`).join('')}</div>` : `<div class="empty"><div class="eic">${I('users')}</div><h3>Not following anyone yet</h3><p>Follow members from the community to see their updates.</p><button class="btn btn-primary" data-tab="/community">Browse members</button></div>`}</div>
    <div data-p="posts" hidden class="pad" style="padding-top:14px">${S.myThreads.length ? `<div class="tcards">${S.myThreads.map(trow2).join("")}</div>` : `<div class="empty"><div class="eic">${I('message-square')}</div><h3>No threads yet</h3><p>Start a conversation with Chat with us and it will appear here.</p><button class="btn btn-primary" data-chat>${I('message-circle-more')} Chat with us</button></div>`}</div>
    <div data-p="media" hidden>${mediaTabs(r, true)}</div></div></div>`, mount(v) { profileTabs(v); if (q.t) { const tt = $('#pt [data-t="' + q.t + '"]', v); tt && tt.click(); } $$('[data-pt]', v).forEach(b => b.onclick = () => { const t = $('#pt [data-t="' + b.dataset.pt + '"]', v); if (t) t.click(); }); } };
});
ACT.upload = () => toast('Choose files to upload (up to 25 MB)', 'upload');
ACT.cover = () => toast('Cover image picker', 'image');
/* Profile banner: library + upload from phone */
const BANNERS = [
  /* a real photograph, then the forum's own banner illustrations (same ones as the web profile): [id, name, full image, small image] */
  ['hills', 'Green hills', 'assets/img/governing-hero.jpg', 'assets/img/governing-hero.jpg'],
  ['lake', 'Lake and hills', 'banner-01'], ['forest', 'Forest', 'banner-02'], ['bloom', 'Wildflowers', 'banner-03'], ['coast', 'Coast', 'banner-04'], ['village', 'Village', 'banner-05'],
  ['woods', 'Woodland', 'banner-09'], ['reflect', 'Reflections', 'banner-11'], ['leaves', 'Leaves', 'banner-13'], ['mist', 'Misty hills', 'banner-14'], ['contour', 'Contours', 'banner-12']
].map(([id, name, full, thumb]) => {
  const f = thumb ? full : 'assets/img/banners/' + full + '.jpg', t = thumb || 'assets/img/banners/card/' + full + '.jpg';
  const css = u => "url('" + u + "') center/cover no-repeat, #5f8a63";
  return [id, name, css(f), css(t)];
});
const coverBg = () => { const c = S.cover; if (c && c.t === 'img') return `url('${c.src}') center/cover no-repeat, ${BANNERS[0][2]}`; const b = BANNERS.find(x => x[0] === (c && c.id)); return b ? b[2] : ''; };
const coverCss = () => 'background:' + (coverBg() || BANNERS[0][2]);
const coverCls = () => 'cv-img';
ACT.banner = () => {
  let pick = S.cover ? { ...S.cover } : { t: 'lib', id: BANNERS[0][0] };
  const bgOf = c => c.t === 'img' ? `url('${c.src}') center/cover no-repeat, ${BANNERS[0][2]}` : (BANNERS.find(x => x[0] === c.id) || BANNERS[0])[2];
  sheet(`<div class="bn"><h2>Profile banner</h2><p class="sub">Choose from the library or upload your own photo.</p>
    <div class="bn-prev" id="bn-prev"></div>
    <input type="file" id="bn-file" accept="image/*" hidden>
    <button class="btn btn-outline block bn-upl" id="bn-up">${I('upload')} Upload from phone</button>
    <div class="bn-grid">${BANNERS.map(([id, n, g, tg]) => `<button class="bn-t" data-bid="${id}" style="background:${tg}" aria-label="${n}"><span>${n}</span><i>${I('check')}</i></button>`).join('')}</div>
    <div class="acts bn-acts"><button class="btn btn-ghost block" data-close>Cancel</button><button class="btn btn-primary block" id="bn-save">Use this banner</button></div></div>`, sh => {
    const prev = $('#bn-prev', sh), paint = () => {
      prev.style.background = bgOf(pick); prev.classList.add('cv-img');
      $$('.bn-t', sh).forEach(b => b.classList.toggle('on', pick.t === 'lib' && b.dataset.bid === pick.id));
    };
    $$('.bn-t', sh).forEach(b => b.onclick = () => { pick = { t: 'lib', id: b.dataset.bid }; paint(); });
    const f = $('#bn-file', sh);
    $('#bn-up', sh).onclick = () => f.click();
    f.onchange = () => {
      const file = f.files && f.files[0]; if (!file) return;
      if (!/^image\//.test(file.type)) { toast('Please choose an image', 'info'); return; }
      const rd = new FileReader();
      rd.onload = () => { const im = new Image(); im.onload = () => {
        const W = 900, k = Math.min(1, W / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); pick = { t: 'img', src: c.toDataURL('image/jpeg', .82) }; paint();
      }; im.onerror = () => toast('That image could not be read', 'info'); im.src = rd.result; };
      rd.readAsDataURL(file);
    };
    $('#bn-save', sh).onclick = () => {
      S.cover = pick; save(); closeSheet();
      const cv = $('#mycover'); if (cv) { cv.style.background = bgOf(pick); cv.classList.add('cv-img'); }
      toast('Banner updated', 'image');
    };
    paint();
  });
};



/* ---------------------------- Offline & sync ---------------------------- */
const ST = { pending: ['Pending', 'clock', '#9a7b1c', '#f6f3e1'], progress: ['In progress', 'loader', '#2f6fb0', '#e8f0fa'], done: ['Completed', 'circle-check', '#2d7a3e', '#e6f3e8'], failed: ['Failed', 'circle-alert', '#c0392b', '#fde8e6'] };
R('/offline', () => {
  S.offline = S.offline || []; S.outbox = S.outbox || [];
  const dl = S.offline.map(k => { const m = /^(\D+)(\d+)$/.exec(k); const x = m && RES_SET[m[1]] && RES_SET[m[1]][+m[2]]; return x ? [k, m[1], +m[2], x] : null; }).filter(Boolean);
  const row = o => { const [l, ic, col, bg] = ST[o.st]; return `<div class="orow2" style="--ns:${bg};--nc:${col}"><div class="o-main"><span class="o-ic ${o.st === 'progress' ? 'spin' : ''}">${I(ic)}</span><div class="o-tx"><b>${esc(o.t)}</b><small>${esc(o.k)} · ${esc(o.when)}</small></div><span class="o-pill">${l}</span></div>${o.st === 'failed' ? `<button class="btn btn-outline sm o-retry" data-act="retry" data-id="${o.id}">${I('rotate-cw')} Retry</button>` : ''}</div>`; };
  const waiting = S.outbox.filter(o => o.st === 'pending' || o.st === 'failed').length;
  return { html: bar('Offline & sync') + `<div class="scroll" style="padding-bottom:40px"><div class="pad">
    <div class="aboutc syc"><div class="syc-top"><span class="syc-ic">${I(waiting ? 'cloud-upload' : 'circle-check')}</span><div><h2>${waiting ? waiting + ' item(s) waiting to sync' : 'Everything is synced'}</h2><p>Contributions you prepare offline are saved on this phone and sent when you are back online.</p></div></div>
      <button class="btn btn-light block" data-act="sync">${I('refresh-cw')} Sync now</button></div>
    <div class="kicker" style="margin:24px 2px 10px">Pending contributions</div>
    <div class="tcards">${S.outbox.length ? S.outbox.map(row).join('') : `<div class="empty"><div class="eic">${I('inbox')}</div><h3>Nothing waiting</h3><p>Stories, comments and media you write offline appear here.</p></div>`}</div>
  </div></div>` };
});
ACT.retry = el => { const o = S.outbox.find(x => x.id === +el.dataset.id); if (!o) return; o.st = 'progress'; render(true); setTimeout(() => { o.st = 'done'; o.when = 'Just now'; save(); if (location.hash.startsWith('#/offline')) render(true); toast('Uploaded', 'check'); }, 1400); };
ACT.sync = () => { const q = S.outbox.filter(x => x.st !== 'done'); if (!q.length) { toast('Everything is already synced', 'check'); return; } q.forEach(x => x.st = 'progress'); render(true); setTimeout(() => { q.forEach(x => { x.st = 'done'; x.when = 'Just now'; }); save(); if (location.hash.startsWith('#/offline')) render(true); toast('All contributions synced', 'check'); }, 1600); };
ACT['rm-dl'] = el => { S.offline = (S.offline || []).filter(k => k !== el.dataset.key); save(); render(true); toast('Removed from offline', 'trash-2'); };
R('/subscriptions', () => ({ html: bar('Subscriptions') + `<div class="scroll"><div class="pad"><p class="muted" style="font-size:14px;margin:4px 2px 14px">Subscribe to a theme and you’ll get a notification whenever a new discussion is posted in it. Notifications appear under the bell.</p>
  <div style="display:flex;gap:10px;margin-bottom:14px"><button class="btn btn-outline sm" style="flex:1" data-act="sub-all">Subscribe to all</button><button class="btn btn-outline sm" style="flex:1" data-act="sub-none">Unsubscribe from all</button></div>
  <div class="list" id="sl">${subsList()}</div><button class="btn btn-outline block" style="margin-top:16px" data-act="sub-sample">${I('bell-plus')} Send me a sample notification</button><p class="hint" style="margin-top:12px;text-align:center">Subscriptions are saved on this device in the prototype.</p></div></div>` }));
const subsList = () => THEMES.map(t => `<div class="prefrow"><span class="lic" style="width:40px;height:40px;border-radius:13px;background:${t.soft};color:${t.color};display:grid;place-items:center;flex:none">${I(t.icon)}</span><div><b>${esc(t.name)}</b></div><button class="switch ${S.subs.has(t.key) ? 'on' : ''}" data-act="sub-t" data-k="${t.key}" role="switch" aria-label="${esc(t.short)}"></button></div>`).join('');
const redrawSubs = () => { const l = $('#sl'); if (l) { l.innerHTML = subsList(); icons(); } save(); };
ACT['sub-t'] = el => { const k = el.dataset.k; S.subs.has(k) ? S.subs.delete(k) : S.subs.add(k); el.classList.toggle('on'); save(); };
ACT['sub-all'] = () => { THEMES.forEach(t => S.subs.add(t.key)); redrawSubs(); toast('Subscribed to all themes', 'bell-ring'); };
ACT['sub-none'] = () => { S.subs.clear(); redrawSubs(); toast('Unsubscribed from all', 'bell-off'); };
ACT['sub-sample'] = () => { toast(S.subs.size ? 'Sample notification sent - check the bell' : 'Subscribe to a theme first', 'bell'); };

R('/settings', () => {
  const sw = (k, t, d, ic) => `<div class="prefrow"><span class="pr-ic">${I(ic)}</span><div><b>${t}</b><p>${d}</p></div><button class="switch ${S.settings[k] ? 'on' : ''}" data-act="set" data-k="${k}" role="switch" aria-label="${t}"></button></div>`;
  const gh = (ic, t) => `<div class="grp-h sg">${t}</div>`;
  const fq = [['instant', 'Instant'], ['daily', 'Daily digest'], ['weekly', 'Weekly']];
  return { html: bar('Account settings') + `<div class="scroll" style="padding-bottom:40px">
    <div class="pad" style="padding-top:14px"><div class="list"><button class="li" data-act="chpw"><span class="lic">${I('key-round')}</span><span class="lt"><b>Change password</b><small>Keep your account secure</small></span>${I('chevron-right', 'chev')}</button></div></div>
    ${gh('bell', 'Notifications')}<div class="pad"><div class="list">${sw('push', 'Push notifications', 'Get alerts on this phone even when the app is closed.', 'smartphone')}${sw('notifyReplies', 'Replies and comments', 'When someone responds to my discussions or contributions.', 'messages-square')}${sw('notifyFollowed', 'Followed content', 'Updates on discussions, themes, topics and places I follow.', 'bell-ring')}${sw('notifyNew', 'New discussions, resources and news', 'Content relevant to my interests and subscriptions.', 'newspaper')}${sw('notifyMod', 'Moderation actions', 'When a moderator acts on my content or a report I made.', 'shield-check')}${sw('notifyFriends', 'New followers', 'When someone starts following me.', 'user-plus')}${sw('notifyUploads', 'Decisions on my submissions', 'When a moderator approves or declines a resource I submitted.', 'inbox')}
      <div class="prefrow freqrow"><div class="fr-h"><span class="pr-ic">${I('clock')}</span><div><b>How often</b><p>Choose how often you want to be notified.</p></div></div><div class="seg" id="freq">${fq.map(([k, l]) => `<button class="${S.settings.freq === k ? 'on' : ''}" data-f="${k}">${l}</button>`).join('')}</div></div></div></div>
    ${gh('languages', 'Language')}<div class="pad"><div class="list"><button class="prefrow" style="width:100%;text-align:left" data-act="lang"><span class="pr-ic">${I('globe')}</span><div><b>Interface language</b><p>${S.lang} · saved to your account</p></div>${I('chevron-right', 'chev')}</button></div></div>
    ${gh('cloud-off', 'Offline')}<div class="pad"><div class="list">${li('refresh-cw', 'Offline &amp; sync', 'Pending contributions', '/offline')}${sw('wifiOnly', 'Download on Wi-Fi only', 'Save mobile data when saving resources for offline use.', 'wifi')}</div></div>
    ${gh('shield-check', 'Privacy')}<div class="pad"><div class="list">${sw('showDirectory', 'Show me in the Members directory', 'Let other members find my profile.', 'users-round')}${sw('showFriends', 'Show who I follow', 'Let other members see the people you follow.', 'user-check')}${sw('showActivity', 'Show my posts and media', 'Let other members see the Posts and Media tabs.', 'eye')}</div></div>
    ${gh('user-x', 'Your data')}<div class="pad"><div class="list"><button class="li" data-act="deact"><span class="lic">${I('user-minus')}</span><span class="lt"><b>Deactivate account</b><small>Hide your profile. You can come back any time.</small></span>${I('chevron-right', 'chev')}</button><button class="li danger" data-act="delreq"><span class="lic">${I('trash-2')}</span><span class="lt"><b>Request account &amp; data deletion</b><small>We will review it under our privacy policy.</small></span>${I('chevron-right', 'chev')}</button></div></div>
    <div class="pad" style="margin-top:22px"><button class="btn btn-outline block" style="color:var(--red);border-color:#f3c9d1" data-act="signout">${I('log-out')} Sign out</button></div></div>`,
    mount(v) { const f = $('#freq', v); if (f) f.onclick = e => { const x = e.target.closest('[data-f]'); if (!x) return; S.settings.freq = x.dataset.f; save(); $$('button', f).forEach(y => y.classList.toggle('on', y === x)); toast('Notification frequency updated', 'bell'); }; } };
});
ACT.deact = () => confirmSheet({ title: 'Deactivate your account?', text: 'Your profile and posts are hidden until you sign in again. Nothing is deleted.', ok: 'Deactivate', danger: true, icon: 'user-minus', onOk: () => { S.authed = false; S.role = 'Member'; save(); window.__fromLogout = true; tabTo('/splash'); } });
ACT.delreq = () => confirmSheet({ title: 'Request deletion?', text: 'We will review your request and erase your account and personal data as required by our privacy policy. You will be emailed when it is done.', ok: 'Send request', danger: true, icon: 'trash-2', onOk: () => { toast('Deletion request sent', 'check'); } });
ACT.set = el => { const k = el.dataset.k; S.settings[k] = S.settings[k] ? 0 : 1; el.classList.toggle('on'); save(); if (k === 'push' && !S.settings.push) sheet(`<h2>Push notifications are off</h2><p class="sub">You will not get alerts on this phone. Replies, followed discussions and moderation updates will still appear in the Notifications tab inside the app. You can turn push back on any time, and your phone’s own settings must also allow notifications for Indian Commoner.</p><div class="acts"><button class="btn btn-primary block" data-close>Got it</button></div>`); else toast('Saved', 'check'); };

R('/edit-profile', () => ({ html: bar('Edit profile') + `<div class="scroll" style="padding:0 20px 30px">
  <div style="display:flex;gap:16px;align-items:center;margin:6px 0 20px">${avMe('lg')}<div><button class="btn btn-outline sm" data-act="cover">${I('camera')} Change photo</button><div class="hint">Shown next to your name on threads and replies.</div></div></div>
  ${[['Full name', 'user', 'ep-n', ME.name], ['Email', 'mail', 'ep-e', ME.email], ['Phone', 'smartphone', 'ep-p', ME.phone], ['Location', 'map-pin', 'ep-l', ME.loc], ['Organization', 'building-2', 'ep-o', ME.org], ['Designation', 'briefcase', 'ep-d', ME.desig]].map(([l, ic, id, v]) => { const lk = id === 'ep-e' || id === 'ep-p'; return `<div class="field"><label>${l}</label><div class="inp${lk ? ' locked' : ''}">${I(ic)}<input id="${id}" value="${esc(v)}"${lk ? ' readonly tabindex="-1"' : ''}>${lk ? I('lock') : ''}</div>${lk ? '<div class="hint">Verified at sign-up, so it cannot be changed here.</div>' : ''}</div>`; }).join('')}
  <div class="field"><label>State</label><div class="inp">${I('map')}<select id="ep-s">${['Rajasthan', 'Karnataka', 'Odisha', 'Jharkhand'].map(s => `<option>${s}</option>`).join('')}</select>${I('chevron-down')}</div></div>
  <button class="btn btn-primary block" id="ep-save" style="margin-top:6px">Save changes</button></div>`,
  mount(v) { $('#ep-save', v).onclick = () => { ME.name = $('#ep-n', v).value || ME.name; ME.loc = $('#ep-l', v).value; ME.org = $('#ep-o', v).value; ME.desig = $('#ep-d', v).value; ME.initials = ini(ME.name); toast('Profile updated', 'check'); back('/profile'); }; } }));

/* Change password: one form and one set of checks, used in the bottom sheet (Account settings) and on the /change-password page */
const pwFields = (fill, cancel) => {
  const eye = id => `<button type="button" data-eye="${id}" class="cbtn" style="width:30px;height:30px;color:var(--faint)">${I('eye')}</button>`;
  return `<div class="field"><label>Current password</label><div class="inp">${I('lock')}<input id="cp-c" type="password" placeholder="Enter your current password" value="${fill ? '••••••••' : ''}">${eye('cp-c')}</div></div>
    <div class="field"><label>New password</label><div class="inp">${I('key-round')}<input id="cp-n" type="password" placeholder="At least 12 characters" value="${fill ? 'Commons#2026!ok' : ''}">${eye('cp-n')}</div><div class="meter4" id="pm"><span></span><span></span><span></span><span></span></div><p class="hint" id="ph">Use 12+ characters with a mix of letters, numbers and symbols.</p>
      <ul class="rules" id="rl"><li data-r="len">${I('circle')} At least 12 characters</li><li data-r="case">${I('circle')} Upper and lower case letters</li><li data-r="num">${I('circle')} A number</li><li data-r="sym">${I('circle')} A symbol (for example ! ? # %)</li></ul></div>
    <div class="field"><label>Confirm new password</label><div class="inp">${I('key-round')}<input id="cp-m" type="password" placeholder="Type the new password again" value="${fill ? 'Commons#2026!ok' : ''}">${eye('cp-m')}</div><p class="hint" id="pmt"></p></div>
    <div style="display:flex;gap:10px"><button class="btn btn-outline" style="flex:1" ${cancel}>Cancel</button><button class="btn btn-primary" style="flex:2" id="cp-go" disabled>${I('check')} Update password</button></div>`;
};
const pwMount = (v, done) => {
      const n = $('#cp-n', v), m = $('#cp-m', v), go_ = $('#cp-go', v);
      const chk = () => { const x = n.value, ok = { len: x.length >= 12, case: /[A-Z]/.test(x) && /[a-z]/.test(x), num: /[0-9]/.test(x), sym: /[^A-Za-z0-9]/.test(x) }, sc = Object.values(ok).filter(Boolean).length;
        $$('#rl li', v).forEach(li_ => { const g = ok[li_.dataset.r]; li_.classList.toggle('ok', g); li_.querySelector('i,svg').outerHTML = I(g ? 'check-circle-2' : 'circle'); }); icons();
        const col = ['', 'var(--red)', '#d9922b', '#7cb342', 'var(--green)'][sc] || 'var(--red)'; $$('#pm span', v).forEach((seg, i) => { seg.style.background = x && i < sc ? col : ''; });
        $('#ph', v).textContent = !x ? 'Use 12+ characters with a mix of letters, numbers and symbols.' : ['Weak - add numbers, symbols or length.', 'Weak - add numbers, symbols or length.', 'Getting there - try a longer mix of characters.', 'Good password.', 'Strong password.'][sc];
        const match = m.value && m.value === x; $('#pmt', v).textContent = m.value ? (match ? 'Passwords match.' : 'Passwords don’t match yet.') : ''; $('#pmt', v).className = 'hint' + (m.value && !match ? ' err' : '');
        go_.disabled = !(sc === 4 && match && $('#cp-c', v).value); };
      n.oninput = m.oninput = $('#cp-c', v).oninput = chk; chk();
      $$('[data-eye]', v).forEach(b => b.onclick = () => { const i = $('#' + b.dataset.eye, v); i.type = i.type === 'password' ? 'text' : 'password'; b.innerHTML = I(i.type === 'password' ? 'eye' : 'eye-off'); icons(); });
      go_.onclick = done;
};
R('/change-password', (p, q) => {
  if (q.done) return { html: bar('Change password') + `<div style="flex:1;display:grid;place-items:center;text-align:center;padding:30px"><div><div class="ok-badge">${I('check')}</div><h1 style="font-size:26px;margin-bottom:8px">Password updated</h1><p class="muted" style="margin-bottom:24px">Use your new password the next time you sign in.</p><button class="btn btn-primary" data-back>Done</button></div></div>` };
  return { html: bar('Change password') + `<div class="scroll" style="padding:6px 20px 30px">${pwFields(q.fill, 'data-back')}</div>`,
    mount(v) { pwMount(v, () => replace('/change-password?done=1')); } };
});
ACT.chpw = () => sheet(`<h2>Change password</h2><p class="sub">Keep your account secure.</p>${pwFields(false, 'data-close')}`, sh => pwMount(sh, () => {
  sh.innerHTML = `<div class="grab"></div><div class="center"><div class="modal-ic">${I('check')}</div><h2>Password updated</h2><p class="sub">Use your new password the next time you sign in.</p></div><div class="acts"><button class="btn btn-primary block" data-close>Done</button></div>`;
  icons(); toast('Password updated', 'check');
}));

/* ---------------------------- Admin ---------------------------- */
R('/reports', (p, q) => {
  const mod = ['Moderator', 'Admin'].includes(S.role) && S.authed;
  if (!mod) return { html: bar('Reported content') + `<div class="empty" style="margin-top:50px"><div class="eic">${I('shield-alert')}</div><h3>Moderators only</h3><p>Sign in with the Moderator role to review reported content.</p><button class="btn btn-primary" data-go="/login">Sign in</button></div>` };
  S.reports = S.reports || []; const f = q.s || 'open', open = x => x.st === 'Pending' || x.st === 'Under review', list = S.reports.filter(x => f === 'open' ? open(x) : !open(x));
  return { html: bar('Reported content') + `<div class="pad" style="margin-bottom:10px"><div class="seg"><button class="${f === 'open' ? 'on' : ''}" data-act="rep" data-go="/reports?s=open">Open <span class="counter">${S.reports.filter(open).length}</span></button><button class="${f === 'done' ? 'on' : ''}" data-act="rep" data-go="/reports?s=done">Closed <span class="counter">${S.reports.filter(x => !open(x)).length}</span></button></div></div>
    <div class="scroll"><div class="stack">${list.length ? list.map(x => `<div class="subcard2 rp2"><div class="sh"><span class="tag" style="--tags:#e6f3f1;--tagc:#015c54">${esc(x.ty)}</span><span class="tag" style="--tags:#f6f3e1;--tagc:#6f6620">${esc(x.st)}</span><span class="muted" style="font-size:12px;margin-left:auto">${esc(x.when)}</span></div><h3 style="font-size:15px">${esc(x.t)}</h3><div class="by">Reported by <b>${esc(x.by)}</b></div><div class="why">${I('flag')} ${esc(x.why)}</div>${x.log ? `<div class="note" style="margin-top:10px">${I('history')}<span>${esc(x.log)}</span></div>` : ''}
      ${open(x) ? `<div class="btnrow"><button class="btn btn-outline sm" data-act="rp-op" data-op="keep" data-id="${x.id}">${I('check')} Keep</button><button class="btn btn-outline sm" data-act="rp-op" data-op="hide" data-id="${x.id}">${I('eye-off')} Hide</button><button class="btn btn-danger sm" data-act="rp-op" data-op="remove" data-id="${x.id}">${I('trash-2')} Remove</button></div>` : ''}</div>`).join('') : `<div class="empty rp-empty"><div class="rp-ill rp-svg"><img src="assets/img/empty-reports.svg" alt=""></div><h3>No reports here</h3><p>Reports made by members appear in this list.</p></div>`}</div></div>` };
});
ACT['rp-op'] = el => { const x = (S.reports || []).find(r => r.id === +el.dataset.id); if (!x) return; const op = el.dataset.op; x.st = op === 'keep' ? 'Rejected' : 'Resolved'; x.log = (op === 'keep' ? 'No action taken' : op === 'hide' ? 'Hidden from members' : 'Removed') + ' by ' + ME.name + ' · just now'; save(); render(true); toast('Report ' + x.st.toLowerCase(), 'check'); };
R('/moderation', (p, q) => {
  const mod = ['Moderator', 'Admin'].includes(S.role) && S.authed;
  if (!mod) return { html: bar('Approval') + `<div class="empty" style="margin-top:50px"><div class="eic">${I('shield-alert')}</div><h3>Moderators only</h3><p>Sign in with the Moderator role to review submitted resources.</p><button class="btn btn-primary" data-go="/me">Open prototype controls</button></div>` };
  const st = q.s || 'pending', pg = q.pg || '', all = S.submissions, n = k => all.filter(x => x.st === k).length;
  const list = all.filter(x => x.st === st && (!pg || x.page === pg));
  const MI = { 'Videos': 'circle-play', 'Podcasts': 'podcast', 'Literature': 'book-open', 'Newsfeed': 'newspaper', 'Laws and Regulations': 'scale' };
  const inSt = all.filter(x => x.st === st), pc = k => k ? inSt.filter(x => x.page === k).length : inSt.length;
  const hero = { pending: ['inbox', n('pending') + (n('pending') === 1 ? ' submission' : ' submissions'), 'waiting for your review'], approved: ['badge-check', n('approved') + ' approved', 'published for everyone to see'], rejected: ['circle-x', n('rejected') + ' rejected', 'sent back to the submitter'] }[st];
  const emp = { pending: ['All caught up', 'New submissions from members will show up here for review.'], approved: ['Nothing approved yet', 'Approved submissions are published and listed here.'], rejected: ['Nothing rejected', 'Submissions you reject, with your reason, are kept here.'] }[st];
  return { html: bar('Approval') + `<div class="pad mq-tabs"><div class="aphero ${st}"><span class="aph-ic">${I(hero[0])}</span><div><b>${hero[1]}</b><span>${hero[2]}</span></div></div><div class="seg">${[['pending', 'Pending'], ['approved', 'Approved'], ['rejected', 'Rejected']].map(([k, l]) => `<button class="${st === k ? 'on' : ''}" data-act="rep" data-go="/moderation?s=${k}${pg ? '&pg=' + encodeURIComponent(pg) : ''}">${l} <span class="counter">${n(k)}</span></button>`).join('')}</div></div>
    <div class="chips apchips">${['', 'Videos', 'Podcasts', 'Literature', 'Newsfeed', 'Laws and Regulations'].map(k => `<button class="chip ${pg === k ? 'on' : ''}" data-act="rep" data-go="/moderation?s=${st}${k ? '&pg=' + encodeURIComponent(k) : ''}">${k ? I(MI[k]) : ''}${k || 'All modules'}<em>${pc(k)}</em></button>`).join('')}</div>
    <div class="scroll"><div class="stack">${list.length ? list.map(x => `<div class="subcard2 rp2 mq2"><div class="sh"><span class="tag" style="--tags:#e6f3f1;--tagc:#015c54">${I(MI[x.page] || 'file-text')} ${esc(x.page)}</span><span class="muted" style="font-size:12px;margin-left:auto">${esc(x.ago)}</span></div><h3>${esc(x.t)}</h3><div class="why">${I('link-2')} <span>${esc(x.src)}</span></div><div class="by apby"><i class="apav">${esc((x.by || '?')[0])}</i>Submitted by <b>${esc(x.by)}</b></div>${x.reason ? `<div class="note" style="margin-top:12px">${I('message-square-warning')}<span>${esc(x.reason)}</span></div>` : ''}
      <div class="btnrow">${x.st === 'pending' ? `<button class="btn btn-primary sm" data-act="mod" data-op="approve" data-id="${x.id}">${I('check')} Approve</button><button class="btn btn-outline sm" data-act="mod" data-op="reject" data-id="${x.id}">${I('x')} Reject</button>` : `<button class="btn btn-outline sm" data-act="mod" data-op="reopen" data-id="${x.id}">${I('rotate-ccw')} Move back to pending</button>`}</div></div>`).join('') : `<div class="empty ap-empty"><div class="ap-ill"><img src="assets/img/ch-5.jpg" alt="" ${imgFail}></div><h3>${pg ? 'No ' + esc(pg) + ' here' : emp[0]}</h3><p>${pg ? 'Nothing in this module for now.' : emp[1]}</p>${pg ? `<button class="btn btn-outline sm" data-act="rep" data-go="/moderation?s=${st}">${I('layout-grid')} Show all modules</button>` : ''}</div>`}</div></div>` };
});
ACT.mod = el => {
  const x = S.submissions.find(s => s.id === +el.dataset.id), op = el.dataset.op; if (!x) return;
  if (op === 'approve') { x.st = 'approved'; x.reason = ''; save(); render(true); toast('Approved and published', 'check'); }
  else if (op === 'reopen') { x.st = 'pending'; x.reason = ''; save(); render(true); }
  else sheet(`<h2>Reject submission</h2><p class="sub">${esc(x.t)}</p><div class="field"><label>Reason for the submitter <span class="opt">(optional)</span></label><div class="inp ta"><textarea placeholder="e.g. Duplicate of an existing resource" id="rj" maxlength="300"></textarea></div></div><div class="acts"><button class="btn btn-danger block" id="rj-go">Confirm reject</button><button class="btn btn-ghost block" data-close>Cancel</button></div>`, s => $('#rj-go', s).onclick = () => { x.st = 'rejected'; x.reason = $('#rj', s).value.trim(); save(); closeSheet(); render(true); toast('Submission rejected', 'x'); });
};

/* ---------------------------- CRP: contribute field knowledge ---------------------------- */
R('/contribute', () => {
  if (!S.authed || !['CRP', 'Moderator', 'Admin'].includes(S.role)) return { html: bar('Contribute') + `<div class="empty" style="margin-top:50px"><div class="eic">${I('sprout')}</div><h3>For Community Resource Persons</h3><p>Sign in with the CRP role to share field experiences, local knowledge and case stories.</p><button class="btn btn-primary" data-go="/login">Sign in</button></div>` };
  const types = [['sprout', 'Field experience'], ['book-marked', 'Local knowledge'], ['file-text', 'Case story'], ['users', 'Community information']];
  return { html: bar('Contribute') + `<div class="scroll" style="padding:0 20px 40px"><p class="muted" style="margin:4px 0 14px">Share what you see in the field. Works offline - it will sync when you are connected.</p>
    <div class="field"><label>What are you sharing?</label><div class="chips" id="ctype" style="flex-wrap:wrap">${types.map(([ic, l], i) => `<button class="chip ${i ? '' : 'on'}" data-v="${l}">${I(ic)} ${l}</button>`).join('')}</div></div>
    <div class="field"><label>Title</label><div class="inp"><input id="ctt" placeholder="e.g. How our village revived the johad"></div></div>
    <div class="field"><label>Your story</label><div class="inp ta"><textarea id="ctb" style="min-height:120px" placeholder="Write, or record audio in your own language…"></textarea></div></div>
    <div class="field"><label>Place</label><div class="inp"><input id="ctp" placeholder="Village, district, state"></div></div>
    <div class="chips" style="margin-bottom:14px"><button class="chip" data-act="noop">${I('mic')} Record audio</button><button class="chip" data-act="noop">${I('image')} Add photo</button><button class="chip" data-act="noop">${I('video')} Add video</button></div>
    <button class="btn btn-primary block" id="cgo">${I('send')} Submit</button><button class="btn btn-outline block" style="margin-top:10px" id="coff">${I('cloud-off')} Save for later (offline)</button></div>`,
    mount(v) {
      const ty = $('#ctype', v); ty.onclick = e => { const x = e.target.closest('[data-v]'); if (!x) return; $$('.chip', ty).forEach(y => y.classList.toggle('on', y === x)); };
      const add = (st, msg) => { const t = $('#ctt', v).value.trim(); if (!t) { toast('Add a title first', 'info'); return; } S.outbox = S.outbox || []; S.outbox.unshift({ id: Date.now(), t, k: $('#ctype .on', v).dataset.v, st, when: 'Just now' }); save(); toast(msg, 'check'); go('/offline'); };
      $('#cgo', v).onclick = () => add('pending', 'Submitted - syncing');
      $('#coff', v).onclick = () => add('pending', 'Saved on this phone');
    } };
});
R('/submit', () => {
  if (!S.authed) return { html: bar('Submit a resource') + `<div class="empty" style="margin-top:50px"><div class="eic">${I('lock')}</div><h3>Sign in to submit a link</h3><button class="btn btn-primary" data-go="/login">Sign in</button></div>` };
  return { html: bar('Submit a resource') + `<div class="scroll" style="padding:0 20px 30px"><p class="muted" style="margin-bottom:18px">Share a report, video or law on commons. A moderator reviews every submission before it appears.</p>
    <div class="field"><label>Where should it appear?</label><div class="chips" id="sk">${['Videos', 'Podcasts', 'Literature', 'Newsfeed', 'Laws and Regulations'].map((k, i) => `<button class="chip ${i === 3 ? 'on' : ''}" data-k="${k}">${k}</button>`).join('')}</div></div>
    <div class="field"><label>Title</label><div class="inp"><input id="sb-t" placeholder="Headline or title"></div></div>
    <div class="field"><label>Link</label><div class="inp">${I('link')}<input id="sb-u" type="url" placeholder="https://"></div></div>
    <div class="field"><label>Source <span class="opt">(optional)</span></label><div class="inp"><input id="sb-s" placeholder="e.g. Mongabay India"></div></div>
    <div class="field"><label>Related themes</label><div class="chips" style="padding:0;flex-wrap:wrap;overflow:visible" id="st">${THEMES.slice(0, 7).map(t => `<button class="chip" data-k="${t.key}">${esc(t.short)}</button>`).join('')}</div></div>
    <button class="btn btn-primary block" id="sb-go" style="margin-top:6px">${I('send')} Submit for review</button></div>`,
    mount(v) { $('#sk', v).onclick = e => { const b = e.target.closest('.chip'); if (b) $$('#sk .chip', v).forEach(x => x.classList.toggle('on', x === b)); }; $('#st', v).onclick = e => { const b = e.target.closest('.chip'); if (b) b.classList.toggle('on'); };
      $('#sb-go', v).onclick = () => { const t = $('#sb-t', v).value.trim(), u = $('#sb-u', v).value.trim(); if (!t) { $('#sb-t', v).parentNode.classList.add('bad'); return; } if (!/^https?:\/\//.test(u)) { $('#sb-u', v).parentNode.classList.add('bad'); return; }
        S.submissions.unshift({ id: Date.now(), page: $('#sk .on', v).dataset.k, t, src: $('#sb-s', v).value || u.replace(/^https?:\/\//, '').split('/')[0], by: ME.name, st: 'pending', ago: 'just now' }); save(); toast('Submitted for moderator review', 'send'); back('/me'); }; } };
});

/* ---------------------------- About / content pages ---------------------------- */

/* ---------------------------- About module ---------------------------- */
R('/about', () => ({ tab: 'home', html: bar('About') + `<div class="scroll" style="padding-bottom:40px"><div class="pad">
  <div class="aboutc"><div class="kicker">Indian Commoner</div><h2>A forum for the commons of India</h2><p>Indian Commoner is a community forum and resource hub for people interested in shared lands, waters, forests and knowledge. Its purpose is to connect commoners, practitioners and researchers, record local knowledge and support community-led governance of common pool resources.</p></div>
  <div class="kicker" style="margin:22px 2px 10px">Learn more</div>
  <div class="list">${li('book-open', 'What are commons', 'Shared resources and how they are governed', '/about/commons')}${li('users', 'Who is a commoner', 'People who depend on and care for the commons', '/about/commoner')}${li('target', 'Purpose of the Indian Commoner', 'Objectives and areas of work', '/about/purpose')}${li('badge-check', 'IC Team', 'Core, development and advisory', '/team')}</div>
  <div class="kicker" style="margin:22px 2px 10px">Help &amp; information</div>
  <div class="list">${li('mail', 'Contact us', 'admin@indiancommoner.org', '/contact')}${li('file-text', 'Terms of use', '', '/terms')}${li('lock', 'Privacy policy', '', '/privacy')}<button class="li" data-act="lang"><span class="lic">${I('languages')}</span><span class="lt"><b>Language</b><small>${S.lang}</small></span>${I('chevron-right', 'chev')}</button></div>
  <div class="partners" style="padding-top:26px"><div class="logos"><img src="assets/img/cense-logo.png" alt=""><img src="assets/img/fes-logo.svg" alt=""></div><p>Indian Commoner · CC-BY 4.0 License</p></div></div></div>` }));
R('/about/:k', p => {
  const pg = PAGES[p.k]; if (!pg) return { html: bar('About') };
  const words = pg.title.split(' '), last = words.pop();
  return { html: `<div class="scroll" style="padding-bottom:34px"><div class="heroimg"><img src="${pg.img}" alt=""><div class="back"><button class="ibtn glass" data-back>${I('chevron-left')}</button></div></div>
    <div class="prose"><span class="kicker">About</span><h1>${words.join(' ')} <em>${last}</em></h1>${pg.body.map(b => `<p>${esc(b)}</p>`).join('')}
    ${p.k === 'purpose' ? `<button class="btn btn-outline block" data-go="/team">${I('badge-check')} Meet the IC Team</button>` : `<button class="btn btn-primary block" data-chat>${I('message-circle-more')} Chat with us</button>`}</div></div>` };
});
R('/contact', () => ({ html: bar('Contact us') + `<div class="scroll" style="padding-bottom:40px"><div class="pad">
  <div class="aboutc ctc"><div class="ctc-head"><span class="ctc-ic">${I('mail')}</span><div><div class="kicker">Get in touch</div><h2>Email the forum</h2></div></div><a class="btn btn-light block" href="mailto:admin@indiancommoner.org">${I('send')} admin@indiancommoner.org</a></div>
  <div class="kicker" style="margin:24px 2px 10px">Our parent organisations</div>
  <div class="list ctl"><a class="li" href="http://www.censeindia.org/" target="_blank" rel="noopener noreferrer"><span class="ctl-logo"><img src="assets/img/cense-logo.png" alt=""></span><span class="lt"><b>CenSE</b><small>Centre for Social Ecology</small></span>${I('external-link', 'chev')}</a><a class="li" href="https://fes.org.in/" target="_blank" rel="noopener noreferrer"><span class="ctl-logo"><img src="assets/img/fes-logo.svg" alt=""></span><span class="lt"><b>FES</b><small>Foundation for Ecological Security</small></span>${I('external-link', 'chev')}</a></div>
  <div class="kicker" style="margin:24px 2px 10px">Follow Indian Commoner</div>
  <div class="socg"><a href="https://www.facebook.com/Indian-Commoner-Forum-100238292592467/" target="_blank" rel="noopener noreferrer"><span>${I('facebook')}</span>Facebook</a><a href="https://www.instagram.com/indian_commoner_forum/" target="_blank" rel="noopener noreferrer"><span>${I('instagram')}</span>Instagram</a><a href="https://twitter.com/CommonerForum" target="_blank" rel="noopener noreferrer"><span>${I('twitter')}</span>Twitter</a><a href="https://www.linkedin.com/company/indian-commoner-forum" target="_blank" rel="noopener noreferrer"><span>${I('linkedin')}</span>LinkedIn</a></div>
</div></div>` }));
const LEGAL = {
  terms: [
    ['1', 'General', 'The site is run jointly by Foundation for Ecological Security and Center for Social Ecology. “User” covers visitors, registered members and contributors. By using the site you accept these terms, and confirm you have legal capacity or a parent or guardian’s consent. Terms may be amended by posting a revised version; continued use means acceptance.'],
    ['2.1', 'User account', 'Accounts need accurate details (name, email, contact); Facebook login is an option. An account is personal and non-transferable, one per user. You agree to receive notices and alerts. Access may be suspended or discontinued, and information is kept only as the Privacy Policy describes.'],
    ['2.2', 'Your responsibilities', 'You are responsible for activity under your account and for the accuracy and legality of what you share. Not allowed: copying or redistributing site content, spam, malware, soliciting other users’ account information, and reverse engineering. Content that is defamatory, discloses third parties’ personal information, infringes rights, or threatens India’s unity, security or public order is prohibited.'],
    ['2.3', 'Submissions', 'Comments and feedback must be fair, accurate and non-disparaging. You assign rights in your submissions to Indian Commoner, which may use them for any purpose without compensation. Submissions are not confidential.'],
    ['2.4', 'Enforcement', 'Content may be removed or edited, and access denied, for violations, without notice. Forum posts reflect their authors’ views, not Indian Commoner’s.'],
    ['3', 'Intellectual property', 'Site content is treated as open or public source material, to be redistributed under a Creative Commons or similar licence and not for commercial purposes.'],
    ['4', 'Third-party links', 'Indian Commoner is not responsible for linked sites, does not endorse them, and has no liability for dealings with third parties.'],
    ['5', 'Warranties', 'You must not modify, decompile or reverse engineer the site, must follow these terms and applicable law, and must not infringe third-party intellectual property.'],
    ['6', 'Disclaimer', 'There is no warranty that the site will be uninterrupted or error-free. Content is provided without endorsement, and you use it at your own risk.'],
    ['7', 'Indemnification', 'You indemnify Indian Commoner against losses arising from use of the site that breaches these terms.'],
    ['8', 'Exclusion of damages', 'No liability for lost profits or consequential damages. The site is a charitable, non-profit service.'],
    ['9', 'Breach', 'Access may be suspended or terminated at any time, and violations may be reported to the authorities.'],
    ['10', 'General provisions', 'If part of the terms is unenforceable the rest stands, and delay in enforcing a right is not a waiver. Indian law governs, with the courts of Jaipur having jurisdiction.'],
    ['11', 'Grievance Redressal Officer', 'Under the Information Technology Act 2000, the officer is Purnendu Kavoori, Center for Social Ecology, Jaipur.']
  ],
  privacy: [
    ['', 'Scope', 'This policy describes how personal data is collected, used and shared through the Indian Commoner forum. Using the site means you consent to it. It does not cover collection by third parties, and includes a GDPR notice for people in the EU.'],
    ['', 'Information we collect', 'Personal information (name, email, contact details) and non-personal information (browser, operating system, device, pages visited, visit times, referrers, search queries). We do not share it without your consent, except as this policy outlines or the law permits.'],
    ['', 'Why we use it', 'Processing rests on legitimate interests. Personal information is used to create accounts and let you post and comment. The organisation is not-for-profit and processing is non-commercial.'],
    ['', 'Public comments', 'This applies to people who have created accounts. Comments are public, and the site is not responsible for what users post publicly. Ask for removal through the contact below. Some data may be kept for legal reasons or technical limits.'],
    ['', 'Cookies', 'Essential cookies (including analytics), preference cookies (social media) and third-party cookies for insights and advertising, with opt-out links. Disabling cookies may limit features. EU users are asked for clear cookie consent.'],
    ['', 'Web beacons and log files', 'Pixel tags measure traffic and engagement, newsletters track email opens, and server logs record IP address, browser type and URL. Logs are stored securely.'],
    ['', 'How information is used', 'To keep the site usable and maintained, analyse usage, create accounts, identify users, contact you, and personalise content and services.'],
    ['', 'Disclosure', 'Information may be shared with service providers under contract (email, analytics), and disclosed where the law requires or to protect rights and safety.'],
    ['', 'Your rights', 'You can access, correct, delete or transfer your personal information, object to processing, or withdraw consent. Write to purnendukavoori@censeindia.org. For EU users the lawful bases are consent, contract, legal obligation and listed legitimate interests.'],
    ['', 'Security', 'Data is stored on servers in India with administrative, technical and physical safeguards. No system is perfectly secure.'],
    ['', 'Children', 'We do not knowingly collect data from anyone below the legal contracting age. If we do, it is deleted and the account terminated.'],
    ['', 'Grievance Officer', 'Purnendu Kavoori, Center for Social Ecology, Jaipur.'],
    ['', 'Changes', 'Material changes are notified by email or a notice on the site before they take effect.']
  ]
};
const legal = (key, title, sub, url, label) => ({ html: bar(title) + `<div class="scroll"><div class="pad" style="padding-top:6px"><h1 style="font-size:26px;margin-bottom:6px">${title}</h1><p class="muted" style="margin-bottom:16px">${sub}</p><div class="legal">${LEGAL[key].map(([n, h, t]) => `<section class="lg"><h3>${n ? `<i>${n}</i>` : ''}${h}</h3><p>${t}</p></section>`).join('')}</div><a class="lglink" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${I('external-link')}</a></div></div>` });
R('/terms', () => legal('terms', 'Terms of Use', 'The legal terms below govern use of the Indian Commoner forum.', 'https://indiancommoner.org/terms-of-use/', 'Full text on indiancommoner.org'));
R('/privacy', () => legal('privacy', 'Privacy Policy', 'How Indian Commoner collects, uses and protects your information.', 'https://indiancommoner.org/privacy-policy/', 'Full text on indiancommoner.org'));

/* ---------------------------- Search ---------------------------- */
R('/search', (p, q) => ({ html: `<div class="appbar"><button class="ibtn" data-back>${I('chevron-left')}</button><div class="search" style="flex:1">${I('search')}<input id="sq" placeholder="Search discussions, resources, people" value="${esc(q.q || '')}" ${q.q ? '' : 'autofocus'}></div><button class="ibtn" data-act="sflt" aria-label="Filters">${I('sliders-horizontal')}</button></div><div class="chips" id="stype" style="padding:0 16px 8px">${[['all', 'All'], ['thr', 'Discussions'], ['res', 'Resources'], ['mem', 'Members']].map(([k, l], i) => `<button class="chip ${i ? '' : 'on'}" data-ty="${k}">${l}</button>`).join('')}</div><div class="scroll" id="sr"></div>`,
  mount(v) {
    const sr = $('#sr', v), inp = $('#sq', v); const F = { ty: 'all', th: '', lang: '', st: '' };
    const sug = () => `<div class="pad" style="padding-top:6px"><div class="kicker" style="margin-bottom:10px">Recent search</div><div class="tags sugg-row" style="gap:8px">${['groundwater', 'Forest Rights Act', 'sacred grove', 'grazing', 'panchayat', 'Elinor Ostrom'].map(s => `<button class="chip" data-s="${s}">${I('search')} ${s}</button>`).join('')}</div></div>`;
    const draw = () => {
      const t = inp.value.trim().toLowerCase(); if (!t) { sr.innerHTML = sug(); icons(); return; }
      const th = F.ty === 'res' || F.ty === 'mem' ? [] : THREADS.filter(x => (x.t + x.by + x.st).toLowerCase().includes(t) && (!F.th || x.th === F.th) && (!F.lang || (x.lang || 'English') === F.lang) && (!F.st || x.st === F.st)).slice(0, 8);
      const res = [].concat(VIDEOS.filter(x => x.t.toLowerCase().includes(t)).map(x => ['circle-play', x.t, 'Video', webUrl('https://www.youtube.com/watch?v=' + x.id, x.t)]), PODCASTS.map((x, i) => [x, i]).filter(([x]) => x.t.toLowerCase().includes(t)).map(([x, i]) => ['podcast', x.t, 'Podcast', x.url ? webUrl(x.url, x.t) : '/res/podcast/' + i]), LITERATURE.map((x, i) => [x, i]).filter(([x]) => x.t.toLowerCase().includes(t)).map(([x, i]) => ['book-open', x.t, 'Literature', x.url ? webUrl(x.url, x.t) : '/res/literature/' + i]), LAWS.map((x, i) => [x, i]).filter(([x]) => x.t.toLowerCase().includes(t)).map(([x, i]) => ['scale', x.t, 'Law · ' + x.region, x.url ? webUrl(x.url, x.t) : '/res/law/' + i])).slice(0, 6).filter(() => F.ty !== 'thr' && F.ty !== 'mem' && !F.th && !F.st);
      const mem = F.ty === 'thr' || F.ty === 'res' || F.th || F.lang || F.st ? [] : MEMBERS.filter(m => (m.n + m.h).toLowerCase().includes(t)).slice(0, 3);
      sr.innerHTML = (!th.length && !res.length && !mem.length) ? `<div class="nores"><div class="eart">${EMPTY_SEARCH_ART}</div><h3>No results for “${esc(inp.value)}”</h3><p class="nsub">We couldn’t find a match in discussions, resources or members.</p>
        <div class="ntips"><div class="nth">${I('lightbulb')} Search tips</div><ul><li>${I('check')}<span>Check the spelling, or try a simpler word</span></li><li>${I('check')}<span>Use one keyword, like “grazing” instead of a full sentence</span></li><li>${I('check')}<span>Remove filters to widen the search</span></li></ul></div>
        <div class="kicker" style="margin:22px 2px 10px;text-align:left">Try instead</div><div class="tags sugg-row" style="gap:8px;justify-content:flex-start">${['groundwater', 'Forest Rights Act', 'sacred grove', 'grazing', 'panchayat'].map(w => `<button class="chip" data-s="${w}">${I('search')} ${w}</button>`).join('')}</div>
        <div class="nact"><button class="btn btn-primary block" data-chat>${I('message-circle-more')} Ask in Chat with us</button><button class="btn btn-ghost block" id="nclr">${I('x')} Clear search</button></div></div>`
        : `<div class="pad">${th.length ? `<div class="kicker" style="margin:6px 2px 8px">Discussions</div><div class="tcards">${th.map(trow2).join('')}</div>` : ''}${res.length ? `<div class="kicker" style="margin:20px 2px 8px">Resources</div><div class="list">${res.map(([ic, tt, k, g]) => `<button class="li" data-go="${g}"><span class="lic">${I(ic)}</span><span class="lt"><b style="font-weight:700">${esc(tt)}</b><small>${esc(k)}</small></span>${I('chevron-right', 'chev')}</button>`).join('')}</div>` : ''}${mem.length ? `<div class="kicker" style="margin:20px 2px 8px">People</div><div class="list">${mem.map(mcardHtml).join('')}</div>` : ''}</div>`;
      icons();
    };
    const ty = $('#stype', v); ty.onclick = e => { const x = e.target.closest('[data-ty]'); if (!x) return; F.ty = x.dataset.ty; $$('.chip', ty).forEach(y => y.classList.toggle('on', y === x)); draw(); };
    ACT.sflt = () => { const opt = (arr, cur, any) => `<option value="">${any}</option>` + arr.map(([k, l]) => `<option value="${esc(k)}" ${k === cur ? 'selected' : ''}>${esc(l)}</option>`).join(''); sheet(`<h2>Filter results</h2><div class="field"><label>Theme</label><div class="inp"><select id="f-th">${opt(THEMES.map(t => [t.key, t.name]), F.th, 'All themes')}</select></div></div><div class="field"><label>Language</label><div class="inp"><select id="f-lg">${opt(LANGS.map(l => [l[2], l[2]]), F.lang, 'Any language')}</select></div></div><div class="field"><label>Place</label><div class="inp"><select id="f-st">${opt(STATES.map(s => [s[0], s[0]]), F.st, 'Anywhere')}</select></div></div><p class="hint">Theme, language and place narrow discussions. Resources and members are searched by keyword.</p><div class="acts"><button class="btn btn-primary block" id="f-go">Apply filters</button><button class="btn btn-ghost block" id="f-clr">Clear</button></div>`, s => { $('#f-go', s).onclick = () => { F.th = $('#f-th', s).value; F.lang = $('#f-lg', s).value; F.st = $('#f-st', s).value; closeSheet(); draw(); }; $('#f-clr', s).onclick = () => { F.th = F.lang = F.st = ''; closeSheet(); draw(); }; }); };
    sr.addEventListener('click', e => { if (e.target.closest('#nclr')) { inp.value = ''; draw(); inp.focus(); } });
    inp.oninput = draw; sr.onclick = e => { const b = e.target.closest('[data-s]'); if (b) { inp.value = b.dataset.s; draw(); } }; draw();
  } }));

/* ---------------------------- Quiz: Are you a commoner? (one question per page; questions and results live in data.js) ---------------------------- */
/* What the quiz says back after each answer: [badge, message] for options A, B, C of each question */
const QUIZ_FB = [
  [['Yes', 'The bacteria of the curd is not owned by any individual, sharing is the norm that governs this common pool resource.'], ['No', 'Many households do borrow a spoonful of curd to set their own. The bacteria of the curd is not owned by any individual - sharing is the norm that governs this common pool resource.']],
  [['Yes', 'The act of your neighbor picking up your child is based on practices of commoning. Such customs assume a shared and secured space for children that is guaranteed by the norms of a community.'], ['No', 'Even if you have not needed to, neighbours looking after each other\u2019s children is a practice of commoning. Such customs assume a shared and secured space for children that is guaranteed by the norms of a community.']],
  [['Yes', 'With increasing concerns over environment, it is no longer sufficient to depend solely on governments or enterprise to address these questions. Thus it becomes important to have vigilant and involved communities for collective action towards strengthening conservation efforts.'], ['No', 'With increasing concerns over environment, it is no longer sufficient to depend solely on governments or enterprise to address these questions. Vigilant and involved communities are needed for collective action towards strengthening conservation efforts - and anyone can join in.']],
  [['Yes', 'Commercial meat industries e.g. poultry is among the least nutritious sources of meat. Commercial poultry is also one of the most polluting forms of animal rearing. In contrast, country chickens are reared and managed around common pool resources.'], ['No', 'That is fine. Still, commercial poultry is among the least nutritious sources of meat and one of the most polluting forms of animal rearing, while country chickens are reared and managed around common pool resources.']],
  [['Yes', 'Home remedies like kashayams and kadhas are often passed on from one generation to the next, and represent commonly held knowledge of the communities. Similarly, things like wild berries and medicinal herbs are mostly found and procured from common spaces like pastures, forests, ponds.'], ['No', 'Home remedies like kashayams and kadhas are often passed on from one generation to the next, and represent commonly held knowledge of the communities. Wild berries and medicinal herbs are mostly found in common spaces like pastures, forests, ponds.']],
  [['Yes', 'For most part, wildlife reserves have been carved out from community forests. The entire wildlife tourism industry owes a huge debt to the communities who have managed and protected these spaces.'], ['No', 'For most part, wildlife reserves have been carved out from community forests. The entire wildlife tourism industry owes a huge debt to the communities who have managed and protected these spaces.']],
  [['Yes', 'All the materials that go into building a house are sourced from common spaces or from common spaces that have now been privatized.'], ['No', 'Even if your home is built differently, the sand, stones, bricks and wood that go into most houses are sourced from common spaces, or from common spaces that have now been privatized.']]
];
R('/quiz', () => ({ html: bar('Are you a commoner?') + `<div class="scroll"><div class="pad qzs" style="padding-top:4px"><div class="qzh"><span id="qz-n"></span><div class="qzp"><i id="qz-bar"></i></div></div><div id="qz-stage"></div></div></div>`,
  mount(v) {
    const ans = [], stage = $('#qz-stage', v); let step = 0;
    const draw = () => {
      const [q, opts, img] = QUIZ[step], last = step === QUIZ.length - 1;
      $('#qz-n', v).textContent = 'Question ' + (step + 1) + ' of ' + QUIZ.length;
      $('#qz-bar', v).style.width = ((step + (ans[step] != null ? 1 : 0)) / QUIZ.length * 100) + '%';
      stage.innerHTML = `<section class="qzc"><div class="qzi"><img src="assets/img/quiz-q${img}.jpg" alt=""></div><h3>${esc(q)}</h3><div class="qzo">${opts.map((o, k) => `<button data-v="${k ? 0 : 2}" class="${ans[step] === (k ? 0 : 2) ? 'on' : ''}"><i>${'ABC'[k]}</i><span>${esc(o)}</span></button>`).join('')}</div>${ans[step] != null ? (([b, m]) => `<div class="qzfb"><span class="qzfb-b">You said ${esc(b)}</span><p>${esc(m)}</p></div>`)(QUIZ_FB[step][ans[step] === 2 ? 0 : 1]) : ''}</section>
        <div class="qzf"><div class="qzb">${step ? `<button class="ibtn" style="width:54px;height:54px" id="qz-prev" aria-label="Previous question">${I('arrow-left')}</button>` : ''}<button class="btn btn-primary block" style="height:54px" id="qz-next" ${ans[step] == null ? 'disabled' : ''}>${last ? I('sparkles') + ' See my result' : 'Next ' + I('arrow-right')}</button></div></div>`;
      icons();
    };
    const finish = () => {
      const score = ans.reduce((a, x) => a + x, 0), max = QUIZ.length * 2, pct = score / max;
      const r = QUIZ_RESULTS.find(x => score >= x[0]) || QUIZ_RESULTS[QUIZ_RESULTS.length - 1];
      const ti = QUIZ_RESULTS.indexOf(r), tier = ti === 0 ? ['trees', 'g'] : ti === 1 ? ['users-round', 'y'] : ['sprout', 'b'];
      const C = 2 * Math.PI * 46;
      $('.qzh', v).style.display = 'none';
      stage.innerHTML = `<section class="qzhero ${tier[1]}"><i class="d1"></i><i class="d2"></i><i class="d3"></i>
          <div class="qzring"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" class="bg"/><circle cx="55" cy="55" r="46" class="fg" stroke-dasharray="${(C * pct).toFixed(1)} ${C.toFixed(1)}"/></svg><div><b>${score}</b><span>of ${max}</span></div></div>
          <span class="qzbadge">${I(tier[0])} Your result</span><h2>${esc(r[1])}</h2><p>${esc(r[2])}</p></section>
        <div class="qzrow">${QUIZ.map((q, i) => `<span class="qzdot ${ans[i] === 2 ? 'a' : ans[i] === 1 ? 'b' : 'c'}" title="Question ${i + 1}">${ans[i] === 2 ? I('check') : ans[i] === 1 ? I('minus') : I('circle')}<em>Q${i + 1}</em></span>`).join('')}</div>
        <h4 class="qzsub">What next</h4>
        <div class="list qznext"><button class="li" data-go="/discuss"><span class="lic">${I('messages-square')}</span><span class="lt"><b>Join the forum</b><small>Share your experience with other commoners</small></span>${I('chevron-right')}</button><button class="li" data-go="/resources"><span class="lic">${I('library-big')}</span><span class="lt"><b>Explore resources</b><small>Videos, podcasts, laws and more</small></span>${I('chevron-right')}</button><button class="li" id="qz-re"><span class="lic">${I('rotate-ccw')}</span><span class="lt"><b>Take it again</b><small>Answer the seven questions once more</small></span>${I('chevron-right')}</button></div>`;
      $('#qz-re', v).onclick = () => { ans.length = 0; step = 0; $('.qzh', v).style.display = ''; draw(); };
      icons();
    };
    v.addEventListener('click', e => {
      const o = e.target.closest('.qzo [data-v]'), nx = e.target.closest('#qz-next'), pv = e.target.closest('#qz-prev');
      if (o) { ans[step] = +o.dataset.v; draw(); const f = $('.qzfb', v); f && f.scrollIntoView({ block: 'end', behavior: 'smooth' }); }
      else if (nx && ans[step] != null) { if (step < QUIZ.length - 1) { step++; draw(); } else finish(); }
      else if (pv) { step--; draw(); }
    });
    draw();
  } }));
