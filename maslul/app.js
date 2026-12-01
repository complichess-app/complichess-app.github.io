/* Maslul · © 2026 Bar Lvovski. All rights reserved. */
(() => {
  'use strict';
  const C = window.MS;
  const SB = 'https://iktmyrfbejtjsiehcrar.supabase.co', KEY = 'sb_publishable_vEUqQPQSE0EG7YRnwNeAbg_PzViDO1a';
  const MAIN = 'complichess-auth', GKEY = 'barusik-maslul-guest';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n, d = 0) => (Number.isFinite(n) ? n : 0).toLocaleString('he-IL', { maximumFractionDigits: d, minimumFractionDigits: d });
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ms.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('ms.' + k, JSON.stringify(v)); } catch {} },
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ icons */
  const P = {
    home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
    forum: 'M4 5h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM18 9h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v3l-4-3h-3',
    chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z',
    key: 'M15 7a4 4 0 1 1-3.9 4.9L4 19v2h3v-2h2v-2h2l1.1-1.1A4 4 0 0 1 15 7zm1 2.5h.01',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    tools: 'M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8-1.3-1.3a4 4 0 0 0-5-5zM3 21l4-4',
    book: 'M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0A2 2 0 0 0 6 22h13',
    link: 'M10 14a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1 1M14 10a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1-1',
    rules: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
    user: 'M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
    users: 'M17 21a6 6 0 0 0-12 0M11 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21a6 6 0 0 0-4-5.6M16 3.1a4 4 0 0 1 0 7.8',
    plus: 'M12 5v14M5 12h14',
    compose: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    back: 'M15 18l-6-6 6-6',
    chev: 'M15 18l-6-6 6-6',
    send: 'M12 19V5M5 12l7-7 7 7',
    copy: 'M9 9h10v12H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
    share: 'M12 3v13M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6',
    heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z',
    up: 'M7 10v11M7 10l4-7a2 2 0 0 1 3 2v4h5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 17.6 21H7',
    reply: 'M9 17l-5-5 5-5M4 12h11a5 5 0 0 1 5 5v2',
    eye: 'M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12zm11 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    flag: 'M4 22V4M4 4h13l-2 4 2 4H4',
    dots: 'M12 5h.01M12 12h.01M12 19h.01',
    check: 'M20 6 9 17l-5-5',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z',
    pinned: 'M12 17v5M9 10.8V4h6v6.8l3 3.2H6z',
    lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3',
    spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8',
    coin: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6.5v1.5M12 16v1.5',
    bike: 'M5.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5.5 14.5 9 7h4l5.5 7.5M9 7l3 7.5h1M14 5h3',
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    pin: 'M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    bulb: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z',
    quote: 'M7 11H4V8a3 3 0 0 1 3-3M7 11v6H4v-6M17 11h-3V8a3 3 0 0 1 3-3M17 11v6h-3v-6',
    phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',
    info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-5M12 8h.01',
    cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
    help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',
    mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
    doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5',
    chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
    rain: 'M20 15.5A4.5 4.5 0 0 0 17.5 7 6 6 0 0 0 6 9a4 4 0 0 0 0 8M8 19l-1 2M12 19l-1 2M16 19l-1 2',
    calc: 'M5 2h14v20H5zM8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4',
    target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
    out: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    download: 'M12 3v12M7 10l5 5 5-5M5 21h14',
    text: 'M4 7V4h16v3M9 20h6M12 4v16',
    trash: 'M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15',
    wa: 'M3 21l1.6-4.8A9 9 0 1 1 8 19.6zM9 8.5c0 3.5 3 6.5 6.5 6.5l1.5-1.5-2-1-1 1c-1 0-3-2-3-3l1-1-1-2z',
  };
  const ico = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || P.info}"/></svg>`;
  const chev = () => ico('chev', 'chev');
  const badge = (n, c) => `<span class="badge ${c}">${ico(n)}</span>`;

  /* ------------------------------------------------------------ small UI */
  let toastT;
  function toast(t) {
    const el = $('#toast'); el.textContent = t; el.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600);
  }
  const AVC = ['#34C759', '#FF9500', '#5856D6', '#FF2D55', '#30B0C7', '#AF52DE', '#A2845E', '#FF3B30', '#007AFF'];
  const avatar = (name, role, px) => {
    let h = 0; for (const ch of String(name)) h = (h * 31 + ch.codePointAt(0)) >>> 0;
    const bg = role === 'team' ? 'var(--ink)' : AVC[h % AVC.length];
    return `<span class="av" style="background:${bg}${role === 'team' ? ';color:var(--bg)' : ''}${px ? `;width:${px}px;height:${px}px;font-size:${px / 2.5}px` : ''}" aria-hidden="true">${esc([...String(name || '?').trim()][0] || '?')}</span>`;
  };
  const ROLE = { courier: 'שליח/ה', team: 'צוות מסלול', prospect: 'חושב/ת להצטרף', other: '' };
  const rolePill = (r, all = false) => (r === 'courier' || r === 'team' || (all && r === 'prospect') ? `<span class="pill ${r}">${ROLE[r]}</span>` : '');
  function ago(t) {
    const s = (Date.now() - new Date(t).getTime()) / 1000;
    if (s < 60) return 'עכשיו';
    if (s < 3600) return `לפני ${Math.floor(s / 60)} דק׳`;
    if (s < 86400) { const h = Math.floor(s / 3600); return h === 1 ? 'לפני שעה' : h === 2 ? 'לפני שעתיים' : `לפני ${h} שעות`; }
    const d = Math.floor(s / 86400);
    if (d === 1) return 'אתמול';
    if (d < 7) return `לפני ${d} ימים`;
    return new Date(t).toLocaleDateString('he-IL', { day: 'numeric', month: 'short', year: d > 300 ? 'numeric' : undefined });
  }
  const hhmm = (t) => new Date(t).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
  const OK_HOST = /(^|\.)(wolt\.com|gov\.il|barusik\.com|kolzchut\.org\.il)$/i;
  function rich(text) {
    return esc(text).replace(/\bhttps?:\/\/[^\s<]+/g, (u) => {
      const clean = u.replace(/[.,;:!?)]+$/, ''); const tail = u.slice(clean.length);
      let host = ''; try { host = new URL(clean.replace(/&amp;/g, '&')).hostname; } catch {}
      return OK_HOST.test(host) ? `<a href="${clean}" target="_blank" rel="noopener nofollow ugc">${clean}</a>${tail}` : u;
    });
  }

  /* ------------------------------------------------------------ data */
  const mk = (k) => window.supabase.createClient(SB, KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: k } });
  const has = (k) => { try { return !!localStorage.getItem(k); } catch { return false; } };
  const sbMain = window.supabase ? mk(MAIN) : null;
  const sbGuest = window.supabase && !has(MAIN) && has(GKEY) ? mk(GKEY) : null;
  const sb = sbGuest || sbMain;
  let USER = null, PROFILE = null, ADMIN = false, VOTES = new Set(), GOOGLE = false, READY = false, OFF = false;

  const ERR = {
    empty: 'צריך לכתוב משהו.', long: 'קצת ארוך מדי. אפשר לקצר?', short: 'קצר מדי. עוד כמה מילים?',
    link: 'קישורים מותרים רק לאתרי וולט, gov.il, כל זכות וברוסיק.',
    phone: 'בלי מספרי טלפון, כדי לשמור על הפרטיות של כולם.', email: 'בלי כתובות מייל, כדי לשמור על הפרטיות של כולם.',
    words: 'יש כאן מילה פוגענית. ננסח אחרת?', signin: 'צריך להתחבר קודם.', profile: 'רגע, קודם בוחרים כינוי.',
    banned: 'החשבון הזה חסום בקהילה.', name: 'בחרו כינוי אחר, בלי שמות של חברות או של צוות.',
    slow: 'רגע, לאט. נסו שוב בעוד דקה.', dup: 'כבר כתבתם בדיוק את זה.', locked: 'הדיון הזה נעול.',
    gone: 'הפוסט כבר לא כאן.', forbidden: 'אין לכם הרשאה לזה.', cat: 'בחרו קטגוריה.',
  };
  const errText = (e) => {
    const m = String(e?.message || e || '');
    const k = (m.match(/ms:(\w+)/) || [])[1];
    if (k && ERR[k]) return ERR[k];
    if (/Failed to fetch|NetworkError|network/i.test(m)) return 'אין חיבור לאינטרנט כרגע.';
    if (isOff(e)) return 'הקהילה עוד נפתחת. נסו שוב מאוחר יותר.';
    return 'משהו השתבש. נסו שוב.';
  };
  const isOff = (e) => /PGRST20[25]|42P01|42883|Could not find the (table|function)|does not exist/.test(`${e?.code} ${e?.message}`);
  async function rpc(fn, args = {}) { const r = await sb.rpc(fn, args); if (r.error) throw r.error; return r.data; }

  async function loadMe() {
    if (!sb) return;
    const { data } = await sb.auth.getSession();
    USER = data.session?.user || null;
    if (USER) {
      try {
        const me = await rpc('ms_me');
        PROFILE = me?.profile || null; ADMIN = !!me?.admin; VOTES = new Set(me?.votes || []);
      } catch (e) { if (isOff(e)) OFF = true; }
    }
  }
  async function checkGoogle() {
    try { const r = await fetch(`${SB}/auth/v1/settings`, { headers: { apikey: KEY } }); const j = await r.json(); GOOGLE = !!j?.external?.google; } catch {}
  }

  /* ------------------------------------------------------------ sheets */
  function closeSheets() {
    $$('#sheetRoot > *').forEach((el) => el.classList.remove('on'));
    setTimeout(() => { $('#sheetRoot').innerHTML = ''; }, 320);
    document.body.style.overflow = '';
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  let lastFocus = null;
  function trap(box) {
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeSheets(); }
      if (e.key !== 'Tab') return;
      const f = $$('button, a[href], input, textarea, select, [tabindex="0"]', box).filter((x) => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }
  function sheet({ title, body, done, doneLabel = 'שמירה', onOpen }) {
    lastFocus = document.activeElement;
    const root = $('#sheetRoot');
    root.innerHTML = `<div class="scrim"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="grab" aria-hidden="true"></div>
      <div class="sheet-h"><button class="nb" data-x type="button">ביטול</button><b>${esc(title)}</b>${done ? `<button class="nb" data-ok type="button">${esc(doneLabel)}</button>` : '<span></span>'}</div>
      <div class="sheet-b">${body}</div></section>`;
    const box = $('.sheet', root);
    $('.scrim', root).onclick = closeSheets;
    $('[data-x]', root).onclick = closeSheets;
    if (done) $('[data-ok]', root).onclick = () => done(box, $('[data-ok]', root));
    trap(box);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => { $('.scrim', root).classList.add('on'); box.classList.add('on'); });
    setTimeout(() => { const f = $('input, textarea, select', box); (f || $('[data-x]', box)).focus({ preventScroll: true }); }, 60);
    onOpen?.(box);
    return box;
  }
  function actions(title, items) {
    lastFocus = document.activeElement;
    const root = $('#sheetRoot');
    root.innerHTML = `<div class="scrim"></div><div class="asheet" role="dialog" aria-modal="true" aria-label="${esc(title || 'פעולות')}">
      <div class="group">${title ? `<p class="ttl">${esc(title)}</p>` : ''}${items.map((it, i) => `<button class="row${it.bad ? ' bad' : ''}" data-i="${i}" type="button">${esc(it.t)}</button>`).join('')}</div>
      <div class="group"><button class="row cancel" data-x type="button">ביטול</button></div></div>`;
    const box = $('.asheet', root);
    $('.scrim', root).onclick = closeSheets; $('[data-x]', root).onclick = closeSheets;
    $$('[data-i]', box).forEach((b) => { b.onclick = () => { closeSheets(); setTimeout(() => items[+b.dataset.i].go(), 200); }; });
    trap(box);
    requestAnimationFrame(() => { $('.scrim', root).classList.add('on'); box.classList.add('on'); });
    setTimeout(() => $('button', box).focus(), 60);
  }

  /* ------------------------------------------------------------ account */
  function needUser(then) {
    if (OFF) return toast('הקהילה עוד נפתחת. נסו שוב מאוחר יותר.');
    if (!USER) return authSheet(then);
    if (!PROFILE) return profileSheet(then);
    if (PROFILE.banned) return toast(ERR.banned);
    then();
  }
  function authSheet(then) {
    let mode = 'guest';
    const draw = (box) => {
      $('.sheet-b', box).innerHTML = `
        <p style="color:var(--ink2);font-size:.9375rem">כדי לכתוב בקהילה צריך שם. אפשר להיכנס עם החשבון של ברוסיק, או פשוט לבחור כינוי.</p>
        ${GOOGLE ? `<button class="btn plain block" id="ag" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="stroke:none"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.3-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.4 14a6 6 0 0 1 0-4V7.4H3.1a10 10 0 0 0 0 9.2z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6z"/></svg>המשך עם Google</button>` : ''}
        <div class="seg" role="group" aria-label="דרך כניסה">
          <button type="button" data-m="guest" aria-pressed="${mode === 'guest'}">כינוי בלבד</button>
          <button type="button" data-m="in" aria-pressed="${mode === 'in'}">כניסה</button>
          <button type="button" data-m="up" aria-pressed="${mode === 'up'}">חשבון חדש</button>
        </div>
        <form id="af" class="field" style="gap:12px" novalidate>
          ${mode === 'guest' ? `
            <label class="field"><span>כינוי</span><input class="inp" id="an" maxlength="24" autocomplete="nickname" required placeholder="למשל: רוכב מרמת גן"></label>
            <div class="seg" role="group" aria-label="מי אתם">
              <button type="button" data-r="prospect" aria-pressed="true">חושב/ת להצטרף</button>
              <button type="button" data-r="courier" aria-pressed="false">כבר שליח/ה</button>
            </div>
            <p class="foot-note" style="padding:0 4px">הכינוי נשמר במכשיר הזה. רוצים אותו גם בטלפון אחר? פתחו חשבון.</p>`
          : `${mode === 'up' ? '<label class="field"><span>שם משתמש</span><input class="inp" id="au" maxlength="20" autocomplete="username" required></label>' : ''}
            <label class="field"><span>אימייל</span><input class="inp" id="ae" type="email" dir="ltr" autocomplete="email" required></label>
            <label class="field"><span>סיסמה</span><input class="inp" id="ap" type="password" dir="ltr" autocomplete="${mode === 'in' ? 'current-password' : 'new-password'}" minlength="6" required></label>
            ${mode === 'in' ? '<button type="button" class="link" id="af2" style="align-self:flex-start">שכחתי סיסמה</button>' : ''}`}
          <p class="err" id="am" role="alert"></p>
          <button class="btn block" type="submit">${mode === 'guest' ? 'המשך' : mode === 'in' ? 'כניסה' : 'פתיחת חשבון'}</button>
        </form>
        <p class="foot-note" style="padding:0 4px">ממשיכים? אתם מסכימים ל<a href="#/rules">כללי הקהילה</a> ול<a href="/he/terms/">תנאי השימוש</a>. מתאים מגיל 16.</p>`;
      let role = 'prospect';
      $$('[data-m]', box).forEach((b) => { b.onclick = () => { mode = b.dataset.m; draw(box); $('input', box)?.focus(); }; });
      $$('[data-r]', box).forEach((b) => { b.onclick = () => { role = b.dataset.r; $$('[data-r]', box).forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
      $('#ag', box)?.addEventListener('click', () => sbMain.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/maslul/', queryParams: { prompt: 'select_account' } } }));
      $('#af2', box)?.addEventListener('click', async () => {
        const em = $('#ae', box).value.trim(); if (!em) { $('#am', box).textContent = 'כתבו קודם את האימייל.'; return; }
        const r = await sbMain.auth.resetPasswordForEmail(em, { redirectTo: 'https://barusik.com/he/' });
        $('#am', box).textContent = r.error ? 'לא הצלחנו לשלוח. נסו שוב.' : 'שלחנו מייל לאיפוס הסיסמה.';
      });
      $('#af', box).onsubmit = async (e) => {
        e.preventDefault();
        const m = (t) => { $('#am', box).textContent = t; };
        const btn = $('#af button[type=submit]', box); btn.disabled = true;
        try {
          if (mode === 'guest') {
            const name = $('#an', box).value.trim().replace(/\s+/g, ' ');
            if (name.length < 2) { m('כינוי של שתי אותיות לפחות.'); btn.disabled = false; return; }
            const g = mk(GKEY);
            const r = await g.auth.signInAnonymously({ options: { data: { app: 'maslul', username: name } } });
            if (r.error) throw r.error;
            const p = await g.rpc('ms_set_profile', { p_name: name, p_city: null, p_vehicle: null, p_role: role });
            if (p.error) { await g.auth.signOut(); try { localStorage.removeItem(GKEY); } catch {} throw p.error; }
            location.reload();
            return;
          }
          const em = $('#ae', box).value.trim(), pw = $('#ap', box).value;
          if (!em || pw.length < 6) { m('אימייל וסיסמה של 6 תווים לפחות.'); btn.disabled = false; return; }
          if (mode === 'in') {
            const r = await sbMain.auth.signInWithPassword({ email: em, password: pw });
            if (r.error) { m(/Invalid login/i.test(r.error.message) ? 'האימייל או הסיסמה לא נכונים.' : /confirm/i.test(r.error.message) ? 'צריך לאשר קודם את המייל ששלחנו.' : 'הכניסה לא הצליחה.'); btn.disabled = false; return; }
            try { localStorage.removeItem(GKEY); } catch {}
            location.reload();
          } else {
            const un = $('#au', box).value.trim();
            if (un.length < 2) { m('שם משתמש של שתי אותיות לפחות.'); btn.disabled = false; return; }
            const r = await sbMain.auth.signUp({ email: em, password: pw, options: { data: { username: un }, emailRedirectTo: location.origin + '/maslul/' } });
            if (r.error) { m(/registered/i.test(r.error.message) ? 'האימייל הזה כבר רשום. נסו "כניסה".' : 'ההרשמה לא הצליחה.'); btn.disabled = false; return; }
            if (r.data.session) { try { localStorage.removeItem(GKEY); } catch {} location.reload(); }
            else { m('שלחנו מייל אישור. אחרי האישור חוזרים לכאן ונכנסים.'); btn.disabled = false; }
          }
        } catch (err) { m(errText(err)); btn.disabled = false; }
      };
    };
    const box = sheet({ title: 'מצטרפים לשיחה', body: '' });
    draw(box);
  }
  const VEH = { '': 'לא חשוב', bike: 'אופניים', ebike: 'אופניים חשמליים', scooter: 'קורקינט', motorbike: 'קטנוע או אופנוע', car: 'רכב', other: 'אחר' };
  function profileSheet(then) {
    const p = PROFILE || {};
    const guessName = p.name || USER?.user_metadata?.username || USER?.user_metadata?.full_name || '';
    sheet({
      title: 'הפרופיל שלי', doneLabel: 'שמירה',
      body: `
        <div style="display:flex;justify-content:center">${avatar(guessName || '?', p.role, 72)}</div>
        <label class="field"><span>כינוי בקהילה</span><input class="inp" id="pn" maxlength="24" value="${esc(guessName)}" required></label>
        <div class="field"><span>מי אני</span><div class="seg" role="group" aria-label="מי אני">
          ${['courier', 'prospect', 'other'].map((r) => `<button type="button" data-r="${r}" aria-pressed="${(p.role || 'prospect') === r}">${r === 'courier' ? 'שליח/ה' : r === 'prospect' ? 'חושב/ת להצטרף' : 'אחר'}</button>`).join('')}
        </div></div>
        <label class="field"><span>כלי רכב</span><select class="inp" id="pv">${Object.entries(VEH).map(([k, v]) => `<option value="${k}"${(p.vehicle || '') === k ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
        <label class="field"><span>עיר (לא חובה)</span><input class="inp" id="pc" maxlength="30" value="${esc(p.city || '')}" placeholder="למשל: חיפה"></label>
        <p class="foot-note" style="padding:0 4px">הכינוי, התפקיד, הכלי והעיר גלויים לכולם בקהילה. לא כותבים כאן שם מלא או פרטים מזהים.</p>
        <p class="err" id="pm" role="alert"></p>`,
      onOpen(box) { $$('[data-r]', box).forEach((b) => { b.onclick = () => $$('[data-r]', box).forEach((x) => x.setAttribute('aria-pressed', x === b)); }); },
      async done(box, btn) {
        btn.disabled = true;
        try {
          PROFILE = await rpc('ms_set_profile', { p_name: $('#pn', box).value.trim(), p_city: $('#pc', box).value.trim() || null, p_vehicle: $('#pv', box).value || null, p_role: $('[data-r][aria-pressed=true]', box).dataset.r });
          closeSheets(); toast('נשמר'); setTimeout(() => (then ? then() : route()), 250);
        } catch (e) { $('#pm', box).textContent = errText(e); btn.disabled = false; }
      },
    });
  }
  async function signOut() {
    await sb.auth.signOut();
    try { localStorage.removeItem(GKEY); } catch {}
    location.hash = '#/'; location.reload();
  }

  /* ------------------------------------------------------------ shell */
  const NAV = [
    { r: '', t: 'בית', i: 'home', tab: 1 },
    { r: 'forum', t: 'פורום', i: 'forum', tab: 1 },
    { r: 'chat', t: 'צ׳אט', i: 'chat', tab: 1 },
    { r: 'start', t: 'מתחילים', i: 'spark', tab: 1 },
    { r: 'join', t: 'קוד הצטרפות', i: 'key' },
    { r: 'tools', t: 'כלים', i: 'tools' },
    { r: 'guides', t: 'מדריכים', i: 'book' },
    { r: 'links', t: 'קישורים רשמיים', i: 'link' },
    { r: 'rules', t: 'כללי הקהילה', i: 'rules' },
    { r: 'more', t: 'עוד', i: 'more', tab: 1, mobile: 1 },
  ];
  const MORE = ['more', 'tools', 'guides', 'links', 'rules', 'me'];
  const TABOF = { join: 'start' };
  function drawNav(sec) {
    const tabSec = MORE.includes(sec) ? 'more' : TABOF[sec] || sec;
    const cur = (n) => (n.r === tabSec ? ' aria-current="page"' : '');
    $('#tabs').innerHTML = NAV.filter((n) => n.tab).map((n) => `<a href="#/${n.r}"${cur(n)}>${ico(n.i)}<span>${n.t}</span></a>`).join('');
    const sideCur = (n) => (n.r === sec ? ' aria-current="page"' : '');
    $('#sideLinks').innerHTML = NAV.filter((n) => !n.mobile).map((n) => `<a href="#/${n.r}"${sideCur(n)}>${ico(n.i)}<span>${n.t}</span></a>`).join('')
      + `<a href="#/me"${sec === 'me' ? ' aria-current="page"' : ''}>${ico('user')}<span>${USER ? esc(PROFILE?.name || 'הפרופיל שלי') : 'כניסה'}</span></a>`;
  }
  function setBar(title, { back, trail } = {}) {
    $('#barTitle').textContent = title || '';
    $('#barLead').innerHTML = back ? `<a class="nb" href="${back.href}">${ico('back', 'back')}<span>${esc(back.t)}</span></a>` : '';
    $('#barTrail').innerHTML = trail || '';
    document.title = title ? `${title} · מסלול` : 'מסלול · הקהילה של השליחים';
  }
  const onScroll = () => $('#bar').classList.toggle('solid', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  const large = (t, sub) => `<header class="large"><h1>${esc(t)}</h1>${sub ? `<p>${sub}</p>` : ''}</header>`;
  const disclaimer = () => `<p class="disclaimer">מסלול הוא אתר קהילה עצמאי של ברוסיק. הוא לא שייך לוולט, לא מופעל על ידה ולא מדבר בשמה. Wolt הוא סימן מסחרי של בעליו. לבעיה בחשבון או במשלוח פונים ל<a href="https://wolt.com/help" target="_blank" rel="noopener">תמיכה הרשמית</a>.<br><a href="#/rules">כללי הקהילה</a> · <a href="/he/privacy/">פרטיות</a> · <a href="/he/terms/">תנאי שימוש</a> · <a href="/he/accessibility/">נגישות</a></p>`;

  /* ------------------------------------------------------------ router */
  let cleanup = [];
  const onLeave = (fn) => cleanup.push(fn);
  async function route() {
    cleanup.forEach((f) => { try { f(); } catch {} }); cleanup = [];
    const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    const [sec = '', a, b] = parts;
    drawNav(sec === 't' || sec === 'new' ? 'forum' : sec);
    document.body.classList.toggle('has-composer', sec === 'chat' || sec === 't');
    const main = $('#main');
    main.className = '';
    const V = { '': home, forum, t: topic, chat, start, join, tools, guides, links, rules, more, me };
    const fn = V[sec] || home;
    main.innerHTML = '';
    try { await fn(main, a, b); } catch (e) { console.error(e); main.innerHTML = large('אופס') + `<div class="card pad">${esc(errText(e))}</div>`; }
    main.classList.add('view-in');
    const live = $('#routeLive'); if (live) live.textContent = document.title;
    onScroll();
  }
  addEventListener('hashchange', () => { if ($('#sheetRoot').children.length) { $('#sheetRoot').innerHTML = ''; document.body.style.overflow = ''; } scrollTo(0, 0); route(); setTimeout(() => $('#main').focus({ preventScroll: true }), 0); });

  /* ------------------------------------------------------------ home */
  async function home(main) {
    setBar('מסלול');
    const r = C.ref;
    main.innerHTML = `
      ${large('מסלול', 'הקהילה של השליחים, ושל מי שחושבים להתחיל.')}
      <section class="hero" aria-label="פתיחה">
        <canvas id="heroCv" aria-hidden="true"></canvas>
        <span class="kick">שואלים · עונים · רוכבים</span>
        <h2>כל מה שרציתם לשאול על החיים על הכביש.</h2>
        <p>פורום שאלות ותשובות, צ׳אט למי שחושבים להצטרף, מדריכים וכלים לחישוב הרווח האמיתי.</p>
        <div class="acts"><a class="btn solid sm" href="#/forum">לפורום</a><a class="btn glass sm" href="#/chat">שאלה מהירה בצ׳אט</a></div>
      </section>
      <div class="sec"><a class="card start-cta" href="#/start"><span class="grow"><span class="kick">חדשים כאן?</span><b>רוצה להתחיל להיות וולטר מאפס? תתייעץ עם שליח</b><span>תשובות אישיות, מסלול צעד אחרי צעד, ובונוס למתחילים.</span></span><span class="go">${ico('chev', 'chev')}</span></a></div>
      <div class="sec"><div class="group quick">
        <a href="#/join">${badge('key', 'b-green')}קוד הצטרפות</a>
        <a href="#/tools/calc">${badge('calc', 'b-indigo')}מחשבון רווח</a>
        <a href="#/tools/bonus">${badge('target', 'b-orange')}מעקב בונוס</a>
        <a href="#/guides">${badge('book', 'b-teal')}מדריכים</a>
      </div></div>
      <div class="sec"><a class="card code-teaser" href="#/join">
        <span class="amt n">₪${fmt(r.amount)}</span>
        <span class="grow"><b>מתחילים? ₪${fmt(r.amount)} בונוס הצטרפות</b><span>בנוסף לתשלום על כל משלוח. ${fmt(r.deliveries)} משלוחים ב־${r.days} הימים הראשונים, ${esc(r.vehicles)}.</span></span>${chev()}
      </a></div>
      <div class="sec"><div class="sec-h"><h2>עכשיו בפורום</h2><a href="#/forum">הכול</a></div><div class="group" id="hot"><div class="boot" style="min-height:120px"><span class="spin"></span></div></div></div>
      <div class="sec"><div class="sec-h"><h2>מדריכים</h2><a href="#/guides">הכול</a></div>
        <div class="cards">${C.guides.slice(0, 6).map((g) => `<a class="card gcard" href="#/guides/${g.slug}">${badge(g.icon, g.color)}<b>${esc(g.title)}</b><span>${esc(g.lede)}</span><span class="min">${g.min} דקות קריאה</span></a>`).join('')}</div></div>
      <div class="sec"><div class="group stats" id="stats" aria-label="הקהילה במספרים"><div><b>–</b><span>דיונים</span></div><div><b>–</b><span>תשובות</span></div><div><b>–</b><span>חברים</span></div></div></div>
      ${disclaimer()}`;
    hero($('#heroCv'));
    const [tp, st] = await Promise.allSettled([
      sb.from('ms_topics').select('id,cat,title,body,author_name,author_role,last_at,replies,helpful,pinned').order('last_at', { ascending: false }).limit(5),
      rpc('ms_stats'),
    ]);
    const hot = $('#hot'); if (!hot) return;
    const rows = tp.status === 'fulfilled' && !tp.value.error ? tp.value.data : null;
    hot.innerHTML = rows == null ? `<div class="empty">${ico('forum')}<b>הפורום נפתח בקרוב</b><span>בינתיים: מדריכים, כלים וקוד ההצטרפות.</span></div>`
      : rows.length ? rows.map(topicRow).join('') : `<div class="empty">${ico('forum')}<b>עוד אין דיונים</b><a class="btn sm" href="#/forum">פתחו את הראשון</a></div>`;
    if (st.status === 'fulfilled' && st.value) {
      const s = st.value; $('#stats').innerHTML = `<div><b class="n">${fmt(s.topics)}</b><span>דיונים</span></div><div><b class="n">${fmt(s.replies)}</b><span>תשובות</span></div><div><b class="n">${fmt(s.members)}</b><span>חברים</span></div>`;
    }
  }

  // A quiet night map: streets, one route being drawn, a pickup and a drop-off.
  function hero(cv) {
    if (!cv) return;
    const still = reduced || document.documentElement.classList.contains('a11y-still');
    const ctx = cv.getContext('2d'); let w, h, dpr, raf, t0 = performance.now();
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const streets = [], blocks = [];
    for (let i = 0; i < 22; i++) streets.push({ v: rnd() > .5, p: rnd(), wob: rnd() * 2 - 1, wd: rnd() > .8 ? 2.2 : 1 });
    for (let i = 0; i < 26; i++) blocks.push([rnd(), rnd(), .04 + rnd() * .1, .03 + rnd() * .08]);
    const route = [[.08, .78], [.26, .78], [.26, .52], [.52, .52], [.52, .3], [.78, .3], [.78, .16], [.92, .16]];
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const len = route.slice(1).reduce((s, p, i) => s + Math.hypot((p[0] - route[i][0]) * w, (p[1] - route[i][1]) * h), 0);
    const at = (d) => { let acc = 0; for (let i = 1; i < route.length; i++) { const a = route[i - 1], b = route[i]; const l = Math.hypot((b[0] - a[0]) * w, (b[1] - a[1]) * h); if (acc + l >= d) { const k = (d - acc) / l; return [(a[0] + (b[0] - a[0]) * k) * w, (a[1] + (b[1] - a[1]) * k) * h]; } acc += l; } const z = route[route.length - 1]; return [z[0] * w, z[1] * h]; };
    function frame(now) {
      const L = len || 1, t = still ? 1 : ((now - t0) / 5200) % 1.25;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0E1A12'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,.035)';
      for (const [x, y, bw, bh] of blocks) ctx.fillRect(x * w, y * h, bw * w, bh * h);
      for (const s of streets) {
        ctx.strokeStyle = `rgba(255,255,255,${s.wd > 1 ? .13 : .07})`; ctx.lineWidth = s.wd; ctx.beginPath();
        if (s.v) { ctx.moveTo(s.p * w, 0); ctx.quadraticCurveTo(s.p * w + s.wob * 30, h / 2, s.p * w, h); }
        else { ctx.moveTo(0, s.p * h); ctx.quadraticCurveTo(w / 2, s.p * h + s.wob * 24, w, s.p * h); }
        ctx.stroke();
      }
      const k = Math.min(1, t); const d = (len || 0) * (1 - Math.pow(1 - k, 3));
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(52,199,89,.22)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(route[0][0] * w, route[0][1] * h);
      for (const p of route.slice(1)) ctx.lineTo(p[0] * w, p[1] * h); ctx.stroke();
      ctx.setLineDash([L, L]); ctx.lineDashOffset = L - d; ctx.strokeStyle = '#34C759'; ctx.lineWidth = 4; ctx.stroke(); ctx.setLineDash([]);
      const dot = (x, y, c, r) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
      const [sx, sy] = [route[0][0] * w, route[0][1] * h], [ex, ey] = [route.at(-1)[0] * w, route.at(-1)[1] * h];
      dot(sx, sy, '#fff', 6); dot(sx, sy, '#0E1A12', 3);
      const pulse = still ? 0 : (now / 900) % 1;
      ctx.strokeStyle = `rgba(255,159,10,${1 - pulse})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 7 + pulse * 14, 0, 7); ctx.stroke();
      dot(ex, ey, '#FF9F0A', 7);
      if (k < 1) { const [x, y] = at(d); dot(x, y, 'rgba(52,199,89,.35)', 11); dot(x, y, '#fff', 5.5); }
      if (!still) raf = requestAnimationFrame(frame);
    }
    size(); addEventListener('resize', size); raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !still) raf = requestAnimationFrame(frame); });
    io.observe(cv);
    onLeave(() => { cancelAnimationFrame(raf); removeEventListener('resize', size); io.disconnect(); });
  }

  /* ------------------------------------------------------------ forum */
  function topicRow(t) {
    const cat = C.cats[t.cat] || {};
    return `<a class="topic" href="#/t/${t.id}">
      <span class="meta">${t.pinned ? `<span class="pin">${ico('pinned')}</span>` : ''}<span>${esc(cat.name || '')}</span>·<span>${esc(t.author_name)}</span>${rolePill(t.author_role)}·<span>${ago(t.last_at)}</span></span>
      <h3>${esc(t.title)}</h3>
      ${t.body ? `<p>${esc(t.body)}</p>` : ''}
      <span class="foot"><span>${ico('reply')}<span class="n">${fmt(t.replies)}</span> תשובות</span><span>${ico('up')}<span class="n">${fmt(t.helpful)}</span></span>${t.views != null ? `<span>${ico('eye')}<span class="n">${fmt(t.views)}</span></span>` : ''}</span>
    </a>`;
  }
  async function forum(main) {
    const st = store.get('forum', { cat: '', sort: 'last_at' });
    setBar('פורום', { trail: `<button class="nb" id="newBtn" type="button" aria-label="דיון חדש">${ico('compose')}</button>` });
    main.innerHTML = `${large('פורום', 'שאלות, תשובות וניסיון מהשטח.')}
      <div class="forum-tools">
        <label class="search">${ico('search')}<input id="q" type="search" placeholder="חיפוש בפורום" aria-label="חיפוש בפורום" enterkeyhint="search"></label>
        <div class="chips" role="group" aria-label="קטגוריה"><button class="chip" data-c="" aria-pressed="${!st.cat}">הכול</button>${Object.entries(C.cats).map(([k, v]) => `<button class="chip" data-c="${k}" aria-pressed="${st.cat === k}">${esc(v.name)}</button>`).join('')}</div>
        <div class="seg" role="group" aria-label="מיון"><button type="button" data-s="last_at" aria-pressed="${st.sort === 'last_at'}">פעילים</button><button type="button" data-s="created_at" aria-pressed="${st.sort === 'created_at'}">חדשים</button><button type="button" data-s="helpful" aria-pressed="${st.sort === 'helpful'}">הכי עזרו</button></div>
      </div>
      <div class="cat-grid" id="catGrid">${Object.entries(C.cats).map(([k, v]) => `<button type="button" class="card cat" data-cg="${k}">${badge(v.icon, v.color)}<b>${esc(v.name)}</b><span class="n" data-cnt="${k}"></span></button>`).join('')}</div>
      <p class="cap" id="catHint"></p>
      <div class="group" id="list"><div class="boot" style="min-height:160px"><span class="spin"></span></div></div>
      <div style="text-align:center;margin-top:14px"><button class="btn tint sm" id="moreBtn" hidden type="button">עוד דיונים</button></div>
      ${disclaimer()}`;
    let limit = 30, q = '';
    const load = async () => {
      $('#catHint').textContent = st.cat ? C.cats[st.cat].hint : '';
      let req = sb.from('ms_topics').select('id,cat,title,body,author_name,author_role,last_at,created_at,replies,helpful,views,pinned').order('pinned', { ascending: false }).order(st.sort, { ascending: false }).limit(limit);
      if (st.cat) req = req.eq('cat', st.cat);
      const qq = q.replace(/[,()%*\\.:"'`]/g, ' ').trim();
      if (qq) req = req.or(`title.ilike.*${qq}*,body.ilike.*${qq}*`);
      const { data, error } = await req;
      const list = $('#list'); if (!list) return;
      if (error) { list.innerHTML = `<div class="empty">${ico('forum')}<b>${isOff(error) ? 'הפורום נפתח בקרוב' : 'לא הצלחנו לטעון'}</b><span>${isOff(error) ? 'עוד רגע זה כאן.' : 'בדקו את החיבור ונסו שוב.'}</span></div>`; return; }
      list.innerHTML = data.length ? data.map(topicRow).join('') : `<div class="empty">${ico(qq ? 'search' : 'forum')}<b>${qq ? 'לא מצאנו' : 'עוד אין כאן דיונים'}</b><span>${qq ? 'נסו מילה אחרת, או פתחו דיון חדש.' : 'השאלה שלכם יכולה להיות הראשונה.'}</span><button class="btn sm" type="button" data-new>דיון חדש</button></div>`;
      $('[data-new]', list)?.addEventListener('click', () => newTopic(st.cat));
      $('#moreBtn').hidden = data.length < limit;
    };
    $$('[data-c]', main).forEach((b) => { b.onclick = () => { st.cat = b.dataset.c; store.set('forum', st); $$('[data-c]', main).forEach((x) => x.setAttribute('aria-pressed', x === b)); limit = 30; load(); }; });
    $$('[data-s]', main).forEach((b) => { b.onclick = () => { st.sort = b.dataset.s; store.set('forum', st); $$('[data-s]', main).forEach((x) => x.setAttribute('aria-pressed', x === b)); load(); }; });
    let qt; $('#q').oninput = (e) => { clearTimeout(qt); qt = setTimeout(() => { q = e.target.value; load(); }, 300); };
    $('#moreBtn').onclick = () => { limit += 30; load(); };
    const grid = () => { $('#catGrid').hidden = !!st.cat; };
    $$('[data-cg]', main).forEach((b) => { b.onclick = () => { $(`[data-c="${b.dataset.cg}"]`, main).click(); }; });
    $$('[data-c]', main).forEach((b) => b.addEventListener('click', grid));
    grid();
    rpc('ms_stats').then((st2) => { for (const [k, n] of Object.entries(st2?.cats || {})) { const el = $(`[data-cnt="${k}"]`, main); if (el) el.textContent = `${fmt(n)} דיונים`; } }, () => {});
    $('#newBtn').onclick = () => newTopic(st.cat);
    await load();
  }
  function newTopic(cat = '') {
    needUser(() => sheet({
      title: 'דיון חדש', doneLabel: 'פרסום',
      body: `
        <label class="field"><span>קטגוריה</span><select class="inp" id="nc"><option value="">בחרו…</option>${Object.entries(C.cats).map(([k, v]) => `<option value="${k}"${k === cat ? ' selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>
        <label class="field"><span>כותרת</span><input class="inp" id="nt" maxlength="120" placeholder="שאלה קצרה וברורה" required></label>
        <label class="field"><span>פירוט</span><textarea class="inp" id="nb" maxlength="4000" placeholder="מה קרה, מה ניסיתם, מה חשוב לכם לדעת" required></textarea><span class="counter" id="ncnt">0 / 4000</span></label>
        <label class="field"><span>עיר (לא חובה)</span><input class="inp" id="ny" maxlength="30" value="${esc(PROFILE?.city || '')}"></label>
        <div class="card disclose" style="box-shadow:none;background:var(--fill2)">${ico('lock')}<span>בלי פרטים של לקוחות, כתובות, טלפונים או צילומי הזמנות. בעיה בחשבון או בתשלום? רק <a href="https://wolt.com/help" target="_blank" rel="noopener">התמיכה הרשמית</a> יכולה לטפל.</span></div>
        <p class="err" id="nm" role="alert"></p>`,
      onOpen(box) { $('#nb', box).oninput = (e) => { $('#ncnt', box).textContent = `${e.target.value.length} / 4000`; }; },
      async done(box, btn) {
        const m = (t) => { $('#nm', box).textContent = t; };
        if (!$('#nc', box).value) return m(ERR.cat);
        btn.disabled = true;
        try {
          const id = await rpc('ms_post_topic', { p_cat: $('#nc', box).value, p_title: $('#nt', box).value, p_body: $('#nb', box).value, p_city: $('#ny', box).value || null });
          closeSheets(); toast('פורסם'); setTimeout(() => { location.hash = `#/t/${id}`; }, 200);
        } catch (e) { m(errText(e)); btn.disabled = false; }
      },
    }));
  }

  async function topic(main, id) {
    id = Number(id);
    setBar('', { back: { href: '#/forum', t: 'פורום' } });
    main.innerHTML = '<div class="boot"><span class="spin"></span></div>';
    const [{ data: t, error }, { data: reps }] = await Promise.all([
      sb.from('ms_topics').select('*').eq('id', id).maybeSingle(),
      sb.from('ms_replies').select('id,body,author,author_name,author_role,created_at,helpful,best,hidden').eq('topic_id', id).order('created_at').limit(500),
    ]);
    if (error || !t) { main.innerHTML = `<div class="empty" style="margin-top:40px">${ico('forum')}<b>הדיון לא נמצא</b><span>אולי הוא נמחק.</span><a class="btn sm" href="#/forum">לפורום</a></div>`; return; }
    sb.rpc('ms_view', { p_topic: id }).then(() => {}, () => {});
    setBar(t.title, { back: { href: '#/forum', t: 'פורום' }, trail: `<button class="nb" id="tMore" type="button" aria-label="פעולות">${ico('dots')}</button>` });
    const cat = C.cats[t.cat] || {};
    const mine = (a) => USER && a === USER.id;
    const replies = (reps || []).filter((r) => !r.hidden || ADMIN).sort((a, b) => (b.best - a.best) || (new Date(a.created_at) - new Date(b.created_at)));
    const help = (k, it) => `<button class="act" type="button" data-h="${k}${it.id}" aria-pressed="${VOTES.has(k + it.id)}">${ico('up')}<span>עזר לי</span><span class="n">${fmt(it.helpful)}</span></button>`;
    main.innerHTML = `
      <article class="card post">
        <span class="meta" style="display:flex;gap:6px;color:var(--ink2);font-size:.8125rem;flex-wrap:wrap"><a href="#/forum" data-cat="${t.cat}">${esc(cat.name || '')}</a>${t.city ? `· <span>${esc(t.city)}</span>` : ''}${t.locked ? `· <span>${ico('lock')} נעול</span>` : ''}${t.hidden ? '· <span class="pill amber">מוסתר</span>' : ''}</span>
        <h1>${esc(t.title)}</h1>
        <div class="who">${avatar(t.author_name, t.author_role)}<div><div class="nm">${esc(t.author_name)}${rolePill(t.author_role)}</div><div class="tm">${ago(t.created_at)} · <span class="n">${fmt(t.views + 1)}</span> צפיות</div></div></div>
        <div class="body">${rich(t.body)}</div>
        <div class="acts-row">${help('t', t)}<button class="act" type="button" id="shareT">${ico('share')}<span>שיתוף</span></button></div>
      </article>
      <div class="sec"><div class="sec-h"><h2>${replies.length ? `${fmt(replies.length)} תשובות` : 'תשובות'}</h2></div>
        <div class="group" id="reps">${replies.length ? replies.map((r) => `
          <div class="reply${r.best ? ' best' : ''}" id="r${r.id}">
            <div class="who">${avatar(r.author_name, r.author_role)}<div><div class="nm">${esc(r.author_name)}${rolePill(r.author_role)}${r.best ? `<span class="best-tag">${ico('check')} התשובה שעזרה</span>` : ''}${r.hidden ? '<span class="pill amber">מוסתר</span>' : ''}</div><div class="tm">${ago(r.created_at)}</div></div></div>
            <div class="body">${rich(r.body)}</div>
            <div class="acts-row">${help('r', r)}<button class="act" type="button" data-rm="${r.id}" aria-label="פעולות על התשובה">${ico('dots')}</button></div>
          </div>`).join('') : `<div class="empty">${ico('reply')}<b>עוד אין תשובות</b><span>יודעים משהו? כל תשובה עוזרת.</span></div>`}</div></div>
      ${t.locked && !ADMIN ? `<p class="foot-note" style="text-align:center;margin-top:14px">${ico('lock')} הדיון נעול לתגובות.</p>` : `
      <form class="composer" id="rf"><label class="sr" for="rb">תשובה</label><textarea id="rb" rows="1" maxlength="3000" placeholder="כתבו תשובה…"></textarea><button class="send" type="submit" aria-label="שליחה" disabled>${ico('send')}</button></form>`}
      ${disclaimer()}`;
    $('[data-cat]', main).onclick = () => { const st = store.get('forum', { cat: '', sort: 'last_at' }); st.cat = t.cat; store.set('forum', st); };
    $$('[data-h]', main).forEach((b) => { b.onclick = () => needUser(async () => {
      const k = b.dataset.h[0], iid = Number(b.dataset.h.slice(1));
      try { const n = await rpc('ms_helpful', { p_kind: k, p_id: iid }); const on = !VOTES.has(k + iid); on ? VOTES.add(k + iid) : VOTES.delete(k + iid); b.setAttribute('aria-pressed', on); $('.n', b).textContent = fmt(n); } catch (e) { toast(errText(e)); }
    }); });
    $('#shareT').onclick = () => shareLink(t.title, `${location.origin}/maslul/#/t/${t.id}`);
    $('#tMore').onclick = () => {
      const items = [{ t: 'דיווח על הדיון', bad: 1, go: () => report('t', t.id) }];
      if (mine(t.author)) items.unshift({ t: 'מחיקת הדיון שלי', bad: 1, go: () => removeMine('t', t.id, '#/forum') });
      if (ADMIN) items.unshift({ t: t.pinned ? 'ביטול נעיצה' : 'נעיצה למעלה', go: () => adminTopic(t.id, !t.pinned, null) }, { t: t.locked ? 'פתיחה לתגובות' : 'נעילת הדיון', go: () => adminTopic(t.id, null, !t.locked) }, { t: t.hidden ? 'החזרה לפורום' : 'הסתרה (מנהל)', bad: !t.hidden, go: () => adminHide('t', t.id, !t.hidden) });
      actions(t.title, items);
    };
    $$('[data-rm]', main).forEach((b) => { b.onclick = () => {
      const r = replies.find((x) => x.id === Number(b.dataset.rm));
      const items = [{ t: 'דיווח על התשובה', bad: 1, go: () => report('r', r.id) }];
      if ((mine(t.author) || ADMIN)) items.unshift({ t: r.best ? 'ביטול "התשובה שעזרה"' : 'סימון כתשובה שעזרה', go: async () => { try { await rpc('ms_best', { p_reply: r.id }); route(); } catch (e) { toast(errText(e)); } } });
      if (mine(r.author)) items.push({ t: 'מחיקת התשובה שלי', bad: 1, go: () => removeMine('r', r.id) });
      if (ADMIN) items.push({ t: r.hidden ? 'החזרה (מנהל)' : 'הסתרה (מנהל)', bad: !r.hidden, go: () => adminHide('r', r.id, !r.hidden) });
      actions('', items);
    }; });
    const rf = $('#rf');
    if (rf) {
      const ta = $('#rb', rf), sendB = $('.send', rf);
      const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, innerHeight * .4) + 'px'; sendB.disabled = !ta.value.trim(); };
      ta.oninput = grow;
      ta.onfocus = () => { if (!USER || !PROFILE) { ta.blur(); needUser(() => setTimeout(() => ta.focus(), 300)); } };
      ta.onkeydown = (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) rf.requestSubmit(); };
      rf.onsubmit = (e) => { e.preventDefault(); needUser(async () => {
        sendB.disabled = true;
        try { const nid = await rpc('ms_post_reply', { p_topic: t.id, p_body: ta.value }); ta.value = ''; await route(); document.getElementById('r' + nid)?.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' }); }
        catch (err) { toast(errText(err)); sendB.disabled = false; }
      }); };
    }
  }
  const REASONS = [['privacy', 'פרטים אישיים של מישהו'], ['hate', 'גזענות או שנאה'], ['abuse', 'פגיעה או הטרדה'], ['spam', 'ספאם או פרסום'], ['danger', 'עידוד למשהו מסוכן או לא חוקי'], ['false', 'מידע שגוי שעלול להזיק'], ['other', 'משהו אחר']];
  function report(kind, id) {
    needUser(() => actions('למה לדווח?', REASONS.map(([k, t]) => ({ t, go: async () => {
      try { await rpc('ms_report', { p_kind: kind, p_id: id, p_reason: k, p_note: null }); toast('תודה. נבדוק את זה.'); } catch (e) { toast(errText(e)); }
    } }))));
  }
  function removeMine(kind, id, then) {
    actions('למחוק? אי אפשר לבטל.', [{ t: 'מחיקה', bad: 1, go: async () => {
      try { await rpc('ms_remove_mine', { p_kind: kind, p_id: id }); toast('נמחק'); if (then) location.hash = then; else route(); } catch (e) { toast(errText(e)); }
    } }]);
  }
  async function adminHide(k, id, h) { try { await rpc('ms_admin_hide', { p_kind: k, p_id: id, p_hidden: h }); toast(h ? 'הוסתר' : 'הוחזר'); route(); } catch (e) { toast(errText(e)); } }
  async function adminTopic(id, pin, lock) { try { await rpc('ms_admin_topic', { p_id: id, p_pinned: pin, p_locked: lock }); route(); } catch (e) { toast(errText(e)); } }
  async function shareLink(title, url, text) {
    if (navigator.share) { try { await navigator.share({ title, text, url }); return; } catch (e) { if (e?.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text ? `${text}\n${url}` : url); toast('הקישור הועתק'); } catch { toast(url); }
  }

  /* ------------------------------------------------------------ chat */
  const ROOMS = {
    join: { t: 'חושבים להצטרף', intro: '<b>שאלות לפני שמתחילים?</b> כאן שואלים בחופשיות, ושליחים מהקהילה עונים מניסיון. בלי לחץ ובלי מכירות.' },
    lounge: { t: 'לאונג׳ שליחים', intro: '<b>הפסקה בין משלוחים.</b> מה קורה בכביש, מי בחוץ בגשם, ומה מצחיק היום.' },
  };
  async function chat(main, room) {
    room = ROOMS[room] ? room : store.get('room', 'join');
    store.set('room', room);
    setBar('צ׳אט');
    main.innerHTML = `<div class="chat-wrap">
      <div class="chat-head">${large('צ׳אט')}
        <div class="seg" role="group" aria-label="חדר">${Object.entries(ROOMS).map(([k, v]) => `<button type="button" data-room="${k}" aria-pressed="${k === room}">${v.t}</button>`).join('')}</div>
        <div class="card chat-intro">${badge(room === 'join' ? 'key' : 'chat', room === 'join' ? 'b-green' : 'b-orange')}<p>${ROOMS[room].intro}${room === 'join' ? ` <a href="#/join">קוד ההצטרפות ופרטי הבונוס</a>.` : ''}</p></div>
      </div>
      <div class="msgs" id="msgs" role="log" aria-live="polite" aria-label="הודעות"><div class="boot" style="min-height:120px"><span class="spin"></span></div></div>
      <form class="composer" id="cf"><label class="sr" for="cb">הודעה</label><textarea id="cb" rows="1" maxlength="600" placeholder="${room === 'join' ? 'מה תרצו לדעת?' : 'הודעה…'}"></textarea><button class="send" type="submit" aria-label="שליחה" disabled>${ico('send')}</button></form>
      <p class="foot-note" style="text-align:center">בלי טלפונים, כתובות ופרטים של לקוחות. לחיצה על הודעה פותחת דיווח.</p>
    </div>`;
    $$('[data-room]', main).forEach((b) => { b.onclick = () => { location.hash = `#/chat/${b.dataset.room}`; }; });
    const box = $('#msgs'); let items = [], last = 0, live = false;
    const draw = (stick) => {
      if (!items.length) { box.innerHTML = `<div class="empty">${ico('chat')}<b>שקט כאן עכשיו</b><span>${room === 'join' ? 'שאלו את השאלה הראשונה. מישהו יענה.' : 'תגידו שלום.'}</span></div>`; return; }
      let day = '';
      box.innerHTML = items.map((m) => {
        const d = new Date(m.created_at).toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' });
        const dh = d !== day ? `<p class="day">${esc(d)}</p>` : ''; day = d;
        const me = USER && m.author === USER.id;
        return `${dh}<div class="m${me ? ' me' : ''}${m.author_role === 'team' ? ' team' : ''}">${me ? '' : `<span class="from">${esc(m.author_name)}${rolePill(m.author_role, room === 'join')}</span>`}<button class="bub" type="button" data-m="${m.id}">${rich(m.body)}</button><span class="at">${hhmm(m.created_at)}</span></div>`;
      }).join('');
      if (stick) requestAnimationFrame(() => scrollTo({ top: document.body.scrollHeight, behavior: 'auto' }));
    };
    const nearBottom = () => innerHeight + scrollY > document.body.scrollHeight - 160;
    const load = async (first) => {
      const { data, error } = await sb.from('ms_chat').select('id,body,author,author_name,author_role,created_at').eq('room', room).order('created_at', { ascending: false }).limit(80);
      if (error) { box.innerHTML = `<div class="empty">${ico('chat')}<b>${isOff(error) ? 'הצ׳אט נפתח בקרוב' : 'לא הצלחנו לטעון'}</b></div>`; return; }
      const stick = first || nearBottom();
      items = data.reverse(); last = items.at(-1)?.id || 0; draw(stick);
    };
    box.onclick = (e) => {
      const b = e.target.closest('[data-m]'); if (!b || e.target.closest('a')) return;
      const m = items.find((x) => x.id === Number(b.dataset.m)); if (!m) return;
      const own = USER && m.author === USER.id;
      const its = [];
      if (navigator.clipboard) its.push({ t: 'העתקה', go: () => navigator.clipboard.writeText(m.body).then(() => toast('הועתק')) });
      if (own) its.push({ t: 'מחיקת ההודעה שלי', bad: 1, go: () => removeMine('c', m.id) });
      else its.push({ t: 'דיווח על ההודעה', bad: 1, go: () => report('c', m.id) });
      if (ADMIN && !own) its.push({ t: 'הסתרה (מנהל)', bad: 1, go: () => adminHide('c', m.id, true) });
      actions(m.author_name, its);
    };
    await load(true);
    const ch = sb.channel('ms_chat_' + room).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'ms_chat', filter: `room=eq.${room}` }, (p) => {
      if (items.some((x) => x.id === p.new.id)) return;
      const stick = nearBottom() || (USER && p.new.author === USER.id);
      items.push(p.new); items = items.slice(-120); last = p.new.id; draw(stick);
    }).on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'ms_chat', filter: `room=eq.${room}` }, () => load(false))
      .subscribe((s) => { live = s === 'SUBSCRIBED'; });
    const poll = setInterval(() => { if (!live && !document.hidden) load(false); }, 8000);
    onLeave(() => { clearInterval(poll); sb.removeChannel(ch); });
    const cf = $('#cf'), ta = $('#cb', cf), sendB = $('.send', cf);
    ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'; sendB.disabled = !ta.value.trim(); };
    ta.onfocus = () => { if (!USER || !PROFILE) { ta.blur(); needUser(() => setTimeout(() => ta.focus(), 300)); } };
    ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(hover: hover)').matches) { e.preventDefault(); cf.requestSubmit(); } };
    cf.onsubmit = (e) => { e.preventDefault(); if (!ta.value.trim()) return; needUser(async () => {
      sendB.disabled = true;
      try { await rpc('ms_chat_send', { p_room: room, p_body: ta.value }); ta.value = ''; ta.oninput(); if (!live) await load(true); else setTimeout(() => scrollTo({ top: document.body.scrollHeight }), 60); }
      catch (err) { toast(errText(err)); sendB.disabled = false; }
    }); };
  }

  /* ------------------------------------------------------------ talk to a courier */
  const waLink = (extra = '') => `https://wa.me/${C.mentor.wa}?text=${encodeURIComponent(C.mentor.hello + (extra ? '\n' + extra : ''))}`;
  const consultCard = (big) => `
    <div class="card consult${big ? ' big' : ''}">
      <div class="consult-top">${avatar(C.mentor.name, 'courier', big ? 56 : 44)}<div><b>${big ? 'תתייעצו עם שליח' : 'רוצים להתחיל מאפס? תתייעצו עם שליח'}</b><span>${esc(C.mentor.name)} עובד כשליח בוולט ועונה אישית, בלי התחייבות.</span></div></div>
      <div class="consult-acts">
        <a class="btn" href="${waLink()}" target="_blank" rel="noopener">${ico('wa')}שאלה לבר בוואטסאפ</a>
        <a class="btn tint" href="#/chat/join">${ico('chat')}שאלה לשליחים בצ׳אט</a>
      </div>
    </div>`;

  async function start(main) {
    setBar('מתחילים');
    const yes = store.get('fit', {});
    main.innerHTML = `
      <section class="start-hero">
        <span class="kick">מאפס ועד המשלוח הראשון</span>
        <h1>רוצה להתחיל להיות וולטר מאפס?<br><em>תתייעץ עם שליח.</em></h1>
        <p>שליח אמיתי עונה לכם על כל שאלה, ומסלול מראה לכם בדיוק מה לעשות, צעד אחרי צעד.</p>
      </section>
      ${consultCard(true)}

      <div class="sec"><div class="sec-h"><h2>זה מתאים לי?</h2><span class="cap" style="padding:0" id="fitScore"></span></div>
        <div class="group" id="fit">${C.fit.map((f, i) => `
          <div class="fit-row"><span class="grow">${esc(f.q)}</span>
            <div class="seg mini" role="group" aria-label="${esc(f.q)}"><button type="button" data-f="${i}" data-v="1" aria-pressed="${yes[i] === 1}">כן</button><button type="button" data-f="${i}" data-v="0" aria-pressed="${yes[i] === 0}">עוד לא</button></div>
          </div>`).join('')}</div>
        <div id="fitOut"></div>
      </div>

      <div class="sec"><div class="sec-h"><h2>המסלול שלכם</h2><a href="#/tools/check">צ׳קליסט מלא</a></div>
        <ol class="road">${C.road.map((r, i) => `<li><a href="${r.href === 'apply' ? C.apply : r.href}"${r.href === 'apply' ? ' target="_blank" rel="noopener"' : ''}><span class="dot">${i + 1}</span><span class="grow"><b>${esc(r.t)}</b><span>${esc(r.s)}</span></span>${chev()}</a></li>`).join('')}</ol>
      </div>

      <div class="sec"><a class="card code-teaser" href="#/join"><span class="amt n">₪${fmt(C.ref.amount)}</span><span class="grow"><b>בונוס למתחילים, עם קוד ההפניה</b><span>בנוסף לתשלום על כל משלוח: ${fmt(C.ref.deliveries)} משלוחים ב־${C.ref.days} הימים הראשונים.</span></span>${chev()}</a></div>

      <div class="sec"><div class="sec-h"><h2>מה מתחילים שואלים</h2><a href="#/forum" id="toStart">לפורום</a></div><div class="group" id="startTopics"><div class="boot" style="min-height:100px"><span class="spin"></span></div></div></div>

      <div class="sec"><div class="sec-h"><h2>לקרוא לפני שמתחילים</h2></div>
        <div class="cards">${['start', 'osek', 'money', 'words', 'safety'].map((sl) => C.guides.find((g) => g.slug === sl)).filter(Boolean).map((g) => `<a class="card gcard" href="#/guides/${g.slug}">${badge(g.icon, g.color)}<b>${esc(g.title)}</b><span>${esc(g.lede)}</span><span class="min">${g.min} דקות קריאה</span></a>`).join('')}</div></div>
      ${disclaimer()}`;
    const drawFit = () => {
      const answered = C.fit.filter((_, i) => yes[i] != null).length;
      const no = C.fit.map((f, i) => [f, i]).filter(([, i]) => yes[i] === 0);
      const ok = C.fit.filter((_, i) => yes[i] === 1).length;
      $('#fitScore').textContent = answered ? `${ok} מתוך ${C.fit.length}` : '';
      $('#fitOut').innerHTML = !answered ? '<p class="foot-note">ענו בכן או עוד לא, ונראה לכם מה הצעד הבא.</p>'
        : no.length ? `<p class="cap" style="padding:14px 16px 6px">הצעדים הבאים שלכם</p><div class="group">${no.map(([f]) => `<${f.guide ? `a href="#/guides/${f.guide}"` : 'div'} class="row ico">${badge('spark', 'b-orange')}<span class="grow"><span class="s" style="color:var(--ink);font-size:.9375rem">${esc(f.no)}</span></span>${f.guide ? chev() : ''}</${f.guide ? 'a' : 'div'}>`).join('')}</div>`
        : answered === C.fit.length ? `<div class="card ready"><b>אתם מוכנים.</b><span>נשאר להעתיק את קוד ההפניה ולהירשם בטופס של וולט.</span><a class="btn sm" href="#/join">לקוד ההפניה</a></div>` : '';
    };
    $$('[data-f]', main).forEach((b) => { b.onclick = () => {
      yes[b.dataset.f] = +b.dataset.v; store.set('fit', yes);
      $$(`[data-f="${b.dataset.f}"]`, main).forEach((x) => x.setAttribute('aria-pressed', x === b)); drawFit();
    }; });
    drawFit();
    $('#toStart').onclick = () => { const st = store.get('forum', { cat: '', sort: 'last_at' }); st.cat = 'start'; st.sort = 'helpful'; store.set('forum', st); };
    const { data, error } = await sb.from('ms_topics').select('id,cat,title,body,author_name,author_role,last_at,replies,helpful,views,pinned').eq('cat', 'start').eq('pinned', false).order('helpful', { ascending: false }).limit(4);
    const box = $('#startTopics'); if (!box) return;
    box.innerHTML = !error && data.length ? data.map(topicRow).join('') : `<div class="empty">${ico('forum')}<b>${error ? 'הפורום נפתח בקרוב' : 'עוד אין שאלות של מתחילים'}</b><span>השאלה שלכם יכולה לעזור גם לבאים אחריכם.</span><button class="btn sm" type="button" id="askStart">שאלה בפורום</button></div>`;
    $('#askStart')?.addEventListener('click', () => newTopic('start'));
  }

  /* ------------------------------------------------------------ join + referral */
  async function join(main) {
    const r = C.ref;
    setBar('קוד הצטרפות', { back: { href: '#/start', t: 'מתחילים' } });
    const shareText = `חושבים להתחיל לעבוד כשליחים בוולט? בהרשמה הזינו את קוד ההפניה שלי: ${r.code}\nבקמפיין הנוכחי, מי שמשלים ${r.deliveries} משלוחים ב־${r.days} הימים הראשונים מקבל בונוס של ${fmt(r.amount)} ₪, בנוסף לתשלום על כל משלוח (${r.vehicles}). התנאים המלאים של וולט מופיעים באפליקציה.`;
    main.innerHTML = `${large('קוד הצטרפות', 'קוד הפניה, בונוס, והדרך מהטופס ועד המשלוח הראשון.')}
      <div class="card ref">
        <span class="lbl">קוד ההפניה של בר</span>
        <button class="code" id="codeBtn" type="button" aria-label="העתקת הקוד ${r.code.split('').join(' ')}">${r.code.match(/.{1,3}/g).map((x) => `<span>${x}</span>`).join('')}</button>
        <div class="acts"><button class="btn" id="copyBtn" type="button">${ico('copy')}העתקה</button><button class="btn tint" id="shareBtn" type="button">${ico('share')}שיתוף</button></div>
        <a class="link" href="https://wa.me/?text=${encodeURIComponent(shareText + '\nhttps://barusik.com/maslul/#/join')}" target="_blank" rel="noopener" style="font-size:.9375rem;display:inline-flex;gap:6px;align-items:center">${ico('wa')}שליחה בוואטסאפ</a>
      </div>
      <p class="foot-note">מזינים את הקוד בטופס ההרשמה, בשדה של קוד ההפניה, <b>בזמן ההרשמה</b>. אחרי שהבקשה נשלחה כבר אי אפשר להוסיף אותו.</p>
      <div class="sec">${consultCard(false)}</div>

      <div class="sec"><div class="sec-h"><h2>הבונוס</h2></div>
        <div class="group bonus"><div><b class="n">₪${fmt(r.amount)}</b><span>בונוס בשבילכם</span></div><div><b class="n">${fmt(r.deliveries)}</b><span>משלוחים</span></div><div><b class="n">${r.days}</b><span>ימים להשלים</span></div></div>
        <p class="foot-note"><b style="color:var(--ink)">הבונוס בא בנוסף לתשלום הרגיל על כל משלוח.</b> מתאים ל${esc(r.vehicles)}.</p>
        <p class="foot-note">כך בנוי הקמפיין שבר משתתף בו (${esc(r.area)}, מ־${esc(r.from)}). הבונוס של וולט, והיא קובעת את התנאים, את האזורים ואת התוקף, ויכולה לשנות אותם. מה שמופיע באפליקציית השותפים בזמן ההרשמה הוא הקובע. <a href="#/tools/bonus">מעקב אחרי ההתקדמות</a></p>
      </div>
      <div class="sec"><div class="group"><div class="disclose">${ico('info')}<span><b style="color:var(--ink)">גילוי נאות:</b> בר הוא שליח בוולט, ואם תצטרפו עם הקוד שלו ותעמדו בתנאים, גם הוא יכול לקבל תגמול מוולט. אתם לא חייבים להשתמש בקוד, וזה לא משנה דבר בקהילה.</span></div></div></div>

      <div class="sec"><div class="sec-h"><h2>שלושה שלבים</h2></div>
        <div class="group steps">
          <div class="row"><span class="grow"><span class="t">שולחים בקשה</span><span class="s">בטופס הרשמי. זה הרגע להזין את הקוד.</span></span></div>
          <div class="row"><span class="grow"><span class="t">מעלים מסמכים וחותמים</span><span class="s">תעודה מזהה ופרטי העסק, באפליקציה.</span></span></div>
          <div class="row"><span class="grow"><span class="t">אוספים ציוד ויוצאים לדרך</span><span class="s">והבונוס מתחיל לספור.</span></span></div>
        </div>
        <a class="btn block" style="margin-top:14px" href="${C.apply}" target="_blank" rel="noopener">לטופס ההרשמה של וולט</a>
        <p class="foot-note" style="text-align:center">הטופס באתר של וולט. מסלול לא רואה ולא שומר שום פרט שתמלאו שם.</p>
      </div>

      <div class="sec"><div class="sec-h"><h2>מה צריך</h2><a href="#/tools/check">צ׳קליסט</a></div>
        <div class="group">
          ${[['user', 'b-gray', 'גיל 18 ומעלה'], ['doc', 'b-blue', 'עסק רשום כעצמאים', 'לרוב עוסק פטור. <a href="#/guides/osek">המדריך</a>'], ['bike', 'b-green', 'כלי תחבורה', 'רכב, אופנוע, אופניים או קורקינט'], ['key', 'b-orange', 'רישיון מתאים', 'לאופניים ולקורקינט: גם רישיון זמני או מבחן תאוריה'], ['phone', 'b-indigo', 'סמארטפון עם אינטרנט'], ['info', 'b-teal', 'תעודת זהות', 'או אשרת עבודה']].map(([i, c, t, s]) => `<div class="row ico">${badge(i, c)}<span class="grow"><span class="t">${t}</span>${s ? `<span class="s">${s}</span>` : ''}</span></div>`).join('')}
        </div>
        <p class="foot-note">מסוכם מ<a href="https://explore.wolt.com/he/isr/couriers" target="_blank" rel="noopener">דף השליחים הרשמי של וולט</a>. אם יש הבדל, הדף הרשמי קובע.</p>
      </div>

      <div class="sec"><div class="sec-h"><h2>שאלות נפוצות</h2></div>
        <div class="group">${C.faq.map((f) => `<details class="row"><summary>${esc(f.q)}${chev()}</summary><div>${esc(f.a)}</div></details>`).join('')}</div>
      </div>
      <div class="sec"><a class="card code-teaser" href="#/chat/join">${badge('chat', 'b-green')}<span class="grow"><b>עוד שאלה?</b><span>שאלו בצ׳אט. שליחים מהקהילה עונים.</span></span>${chev()}</a></div>
      ${disclaimer()}`;
    const copy = async () => { try { await navigator.clipboard.writeText(r.code); toast('הקוד הועתק'); } catch { toast(r.code); } };
    $('#copyBtn').onclick = copy; $('#codeBtn').onclick = copy;
    $('#shareBtn').onclick = () => shareLink('קוד הצטרפות לשליחים', 'https://barusik.com/maslul/#/join', shareText);
  }

  /* ------------------------------------------------------------ tools */
  async function tools(main, which) {
    if (which === 'calc') return calc(main);
    if (which === 'bonus') return bonus(main);
    if (which === 'log') return shiftLog(main);
    if (which === 'check') return checklist(main);
    setBar('כלים', { back: { href: '#/more', t: 'עוד' } });
    main.innerHTML = `${large('כלים', 'הכול נשמר רק במכשיר שלכם.')}
      <div class="group">
        <a class="row ico" href="#/tools/calc">${badge('calc', 'b-indigo')}<span class="grow"><span class="t">מחשבון רווח</span><span class="s">כמה נשאר אחרי הוצאות, ולשעה</span></span>${chev()}</a>
        <a class="row ico" href="#/tools/bonus">${badge('target', 'b-orange')}<span class="grow"><span class="t">מעקב בונוס</span><span class="s">${fmt(C.ref.deliveries)} משלוחים ב־${C.ref.days} ימים: כמה נשאר</span></span>${chev()}</a>
        <a class="row ico" href="#/tools/log">${badge('list', 'b-green')}<span class="grow"><span class="t">יומן משמרות</span><span class="s">שעות, משלוחים, הכנסה. ייצוא לאקסל</span></span>${chev()}</a>
        <a class="row ico" href="#/tools/check">${badge('rules', 'b-teal')}<span class="grow"><span class="t">צ׳קליסט הצטרפות</span><span class="s">מהעוסק ועד המשלוח הראשון</span></span>${chev()}</a>
      </div>${disclaimer()}`;
  }
  const numRow = (id, t, sub, v, step = 'any') => `<div class="num-row"><label for="${id}">${t}${sub ? `<small>${sub}</small>` : ''}</label><input id="${id}" type="number" inputmode="decimal" min="0" step="${step}" value="${v ?? ''}" placeholder="0"></div>`;
  function calc(main) {
    setBar('מחשבון רווח', { back: { href: '#/tools', t: 'כלים' } });
    const s = store.get('calc', { inc: '', hrs: '', del: '', km: '', cpk: '', fix: '', days: '' });
    main.innerHTML = `${large('מחשבון רווח', 'מכניסים את המספרים שלכם מיום עבודה רגיל.')}
      <div class="group" id="out"></div>
      <div class="sec"><p class="cap">יום עבודה</p><div class="group">
        ${numRow('inc', 'הכנסה ביום', '₪, כולל טיפים', s.inc)}${numRow('hrs', 'שעות', 'כולל המתנות', s.hrs)}${numRow('del', 'משלוחים', '', s.del, 1)}
      </div></div>
      <div class="sec"><p class="cap">הוצאות</p><div class="group">
        ${numRow('km', 'קילומטרים ביום', '', s.km)}${numRow('cpk', 'עלות לקילומטר', '₪: דלק או חשמל + בלאי', s.cpk)}${numRow('fix', 'קבועות בחודש', '₪: ביטוח, טלפון, ביטוח לאומי…', s.fix)}${numRow('days', 'ימי עבודה בחודש', '', s.days, 1)}
      </div><p class="foot-note">לא יודעים כמה עולה קילומטר? מחלקים את מה ששילמתם על דלק או חשמל ועל תיקונים בחודש במספר הקילומטרים שנסעתם.</p></div>
      ${disclaimer()}`;
    const out = $('#out');
    const run = () => {
      const v = Object.fromEntries(['inc', 'hrs', 'del', 'km', 'cpk', 'fix', 'days'].map((k) => [k, $('#' + k).value]));
      store.set('calc', v);
      const n = (k) => Math.max(0, parseFloat(v[k]) || 0);
      const days = n('days');
      const fixDay = days ? n('fix') / days : 0;
      const cost = n('km') * n('cpk') + fixDay;
      const net = n('inc') - cost;
      const ph = n('hrs') ? net / n('hrs') : 0;
      const pd = n('del') ? net / n('del') : 0;
      out.innerHTML = `<div class="calc-out">
        <div class="big"><b class="n">₪${fmt(net)}</b><span>נשאר ביום</span></div>
        <div class="big"><b class="n">₪${fmt(ph, 1)}</b><span>לשעה, נטו</span></div>
        <div><b class="n">₪${fmt(cost)}</b><span>הוצאות ביום</span></div>
        <div><b class="n">${n('del') ? '₪' + fmt(pd, 1) : '—'}</b><span>למשלוח, נטו</span></div>
        ${days ? `<div style="grid-column:1/-1;border-inline-start:0"><b class="n">₪${fmt(net * days)}</b><span>בחודש של ${fmt(days)} ימים, לפני מס הכנסה</span></div>` : ''}
      </div>`;
    };
    $$('input', main).forEach((i) => { i.oninput = run; });
    run();
  }
  function bonus(main) {
    const R = C.ref;
    setBar('מעקב בונוס', { back: { href: '#/tools', t: 'כלים' } });
    const today = new Date().toISOString().slice(0, 10);
    const s = store.get('bonus', { start: today, done: 0 });
    main.innerHTML = `${large('מעקב בונוס', `${fmt(R.deliveries)} משלוחים ב־${R.days} ימים. כמה נשאר?`)}
      <div class="group"><div class="ring-wrap" id="ring"></div></div>
      <div class="sec" style="display:flex;gap:10px"><button class="btn block" id="plus" type="button">${ico('plus')}עוד משלוח</button><button class="btn plain" id="minus" type="button" aria-label="הורדת משלוח"><span class="n">−1</span></button></div>
      <div class="sec"><div class="group">
        <div class="num-row"><label for="bs">יום ההצטרפות<small>היום הראשון שנספר בקמפיין</small></label><input id="bs" type="date" value="${esc(s.start)}" style="width:150px"></div>
        ${numRow('bd', 'משלוחים עד עכשיו', '', s.done, 1)}
      </div><p class="foot-note">זה מעקב לנוחות שלכם, ונשמר רק במכשיר הזה. הספירה הרשמית, ומאיזה יום היא מתחילה, מופיעות באפליקציית השותפים של וולט.</p></div>
      ${disclaimer()}`;
    const draw = () => {
      const st = { start: $('#bs').value || today, done: Math.max(0, parseInt($('#bd').value, 10) || 0) };
      store.set('bonus', st);
      const day = Math.floor((new Date(today) - new Date(st.start)) / 86400000) + 1;
      const left = Math.max(0, R.days - day + 1);
      const need = Math.max(0, R.deliveries - st.done);
      const per = left ? Math.ceil(need / left) : need;
      const pct = Math.min(1, st.done / R.deliveries);
      const C2 = 2 * Math.PI * 50;
      const msg = need === 0 ? `<b>הגעתם ליעד.</b> כל הכבוד! בדקו באפליקציה שהספירה תואמת.`
        : day < 1 ? `הקמפיין עוד לא התחיל לספור.`
        : left === 0 ? `תקופת ה־${R.days} ימים הסתיימה לפי התאריך שהזנתם.`
        : `נשארו <b>${fmt(need)}</b> משלוחים ב־<b>${fmt(left)}</b> ימים: בערך <b>${fmt(per)}</b> ביום.`;
      $('#ring').innerHTML = `<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${st.done} מתוך ${R.deliveries}"><circle class="bgc" cx="60" cy="60" r="50"/><circle class="fg" cx="60" cy="60" r="50" transform="rotate(-90 60 60)" stroke-dasharray="${C2}" stroke-dashoffset="${C2 * (1 - pct)}"/><text x="60" y="62" text-anchor="middle">${st.done}</text><text class="sub" x="60" y="80" text-anchor="middle">מתוך ${R.deliveries}</text></svg>
        <div class="grow"><p>${msg}</p>${day >= 1 && day <= R.days ? `<p style="margin-top:6px">יום <b class="n">${day}</b> מתוך ${R.days}</p>` : ''}</div>`;
    };
    $('#bs').oninput = draw; $('#bd').oninput = draw;
    $('#plus').onclick = () => { $('#bd').value = (parseInt($('#bd').value, 10) || 0) + 1; draw(); navigator.vibrate?.(8); };
    $('#minus').onclick = () => { $('#bd').value = Math.max(0, (parseInt($('#bd').value, 10) || 0) - 1); draw(); };
    draw();
  }
  function shiftLog(main) {
    setBar('יומן משמרות', { back: { href: '#/tools', t: 'כלים' } });
    let rows = store.get('log', []);
    const today = new Date().toISOString().slice(0, 10);
    main.innerHTML = `${large('יומן משמרות', 'עשר שניות בסוף כל משמרת, ובסוף השנה הכול מסודר.')}
      <form class="group" id="lf">
        <div class="num-row"><label for="ld">תאריך</label><input id="ld" type="date" value="${today}" style="width:150px"></div>
        ${numRow('lh', 'שעות', '', '')}${numRow('ln', 'משלוחים', '', '', 1)}${numRow('li', 'הכנסה', '₪', '')}${numRow('lk', 'קילומטרים', '', '')}
        <div style="padding:10px 16px 14px"><button class="btn block" type="submit">${ico('plus')}הוספה</button></div>
      </form>
      <div class="sec"><div class="sec-h"><h2>החודש</h2><button class="link" id="csv" type="button">${ico('download')} ייצוא CSV</button></div><div class="group" id="sum"></div></div>
      <div class="sec"><div class="group" style="overflow-x:auto" id="tbl"></div><p class="foot-note">נשמר רק בדפדפן הזה. מחקתם נתוני גלישה? היומן נמחק איתם, אז כדאי לייצא מדי פעם.</p></div>
      ${disclaimer()}`;
    const draw = () => {
      rows.sort((a, b) => b.d.localeCompare(a.d));
      const ym = today.slice(0, 7), m = rows.filter((r) => r.d.startsWith(ym));
      const S = (k) => m.reduce((s, r) => s + (+r[k] || 0), 0);
      $('#sum').innerHTML = `<div class="calc-out"><div class="big"><b class="n">₪${fmt(S('i'))}</b><span>הכנסה</span></div><div><b class="n">${fmt(S('n'))}</b><span>משלוחים</span></div><div><b class="n">${fmt(S('h'), 1)}</b><span>שעות</span></div><div><b class="n">${S('h') ? '₪' + fmt(S('i') / S('h'), 1) : '—'}</b><span>ממוצע לשעה (לפני הוצאות)</span></div></div>`;
      $('#tbl').innerHTML = rows.length ? `<table class="log-table"><thead><tr><th>תאריך</th><th>שעות</th><th>משלוחים</th><th>הכנסה</th><th>ק״מ</th><th><span class="sr">מחיקה</span></th></tr></thead><tbody>${rows.slice(0, 120).map((r, i) => `<tr><td class="n">${new Date(r.d).toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' })}</td><td class="n">${fmt(+r.h, 1)}</td><td class="n">${fmt(+r.n)}</td><td class="n">₪${fmt(+r.i)}</td><td class="n">${fmt(+r.k)}</td><td><button type="button" data-del="${i}" aria-label="מחיקת השורה">${ico('trash')}</button></td></tr>`).join('')}</tbody></table>`
        : `<div class="empty">${ico('list')}<b>היומן ריק</b><span>הוסיפו את המשמרת הראשונה.</span></div>`;
      $$('[data-del]', main).forEach((b) => { b.onclick = () => actions('למחוק את השורה?', [{ t: 'מחיקה', bad: 1, go: () => { rows.splice(+b.dataset.del, 1); store.set('log', rows); draw(); } }]); });
    };
    $('#lf').onsubmit = (e) => {
      e.preventDefault();
      const r = { d: $('#ld').value || today, h: $('#lh').value || 0, n: $('#ln').value || 0, i: $('#li').value || 0, k: $('#lk').value || 0 };
      if (!(+r.h || +r.n || +r.i)) return toast('מלאו לפחות שעות, משלוחים או הכנסה.');
      rows.push(r); store.set('log', rows); ['lh', 'ln', 'li', 'lk'].forEach((k) => { $('#' + k).value = ''; }); draw(); toast('נוסף ליומן');
    };
    $('#csv').onclick = () => {
      if (!rows.length) return toast('אין עוד מה לייצא.');
      const csv = '﻿תאריך,שעות,משלוחים,הכנסה,קילומטרים\n' + rows.map((r) => [r.d, r.h, r.n, r.i, r.k].join(',')).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = `maslul-shifts-${today}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    draw();
  }
  function checklist(main) {
    setBar('צ׳קליסט', { back: { href: '#/tools', t: 'כלים' } });
    const done = new Set(store.get('check', []));
    const draw = () => {
      const n = C.checklist.filter((_, i) => done.has(i)).length;
      main.innerHTML = `${large('צ׳קליסט הצטרפות', `<span class="n">${n}</span> מתוך ${C.checklist.length}`)}
        <div class="group">${C.checklist.map((c, i) => `<label class="check"><input type="checkbox" data-i="${i}"${done.has(i) ? ' checked' : ''}><span><b>${esc(c.t)}</b>${c.s ? `<small>${esc(c.s)}</small>` : ''}</span></label>`).join('')}</div>
        <div class="sec" style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn tint sm" href="#/join">קוד ההפניה</a><a class="btn tint sm" href="#/guides/osek">מדריך עוסק פטור</a></div>
        ${disclaimer()}`;
      $$('[data-i]', main).forEach((x) => { x.onchange = () => { x.checked ? done.add(+x.dataset.i) : done.delete(+x.dataset.i); store.set('check', [...done]); const y = scrollY; draw(); scrollTo(0, y); $(`[data-i="${x.dataset.i}"]`, main).focus(); }; });
    };
    draw();
  }

  /* ------------------------------------------------------------ guides, links, rules */
  async function guides(main, slug) {
    const g = C.guides.find((x) => x.slug === slug);
    if (g) {
      setBar(g.title, { back: { href: '#/guides', t: 'מדריכים' } });
      main.innerHTML = `<article class="card article">${badge(g.icon, g.color)}<h1 style="margin-top:12px">${esc(g.title)}</h1><p class="lede">${esc(g.lede)}</p>${g.html}</article>
        <div class="sec"><a class="card code-teaser" href="#/forum">${badge('forum', 'b-blue')}<span class="grow"><b>יש לכם מה להוסיף?</b><span>ספרו בפורום מה עבד לכם.</span></span>${chev()}</a></div>${disclaimer()}`;
      $$('.article a[href^="http"]', main).forEach((a) => { a.target = '_blank'; a.rel = 'noopener'; });
      return;
    }
    setBar('מדריכים', { back: { href: '#/more', t: 'עוד' } });
    main.innerHTML = `${large('מדריכים', 'קצר, מעשי, ומבוסס על המקורות הרשמיים.')}
      <div class="group">${C.guides.map((x) => `<a class="row ico" href="#/guides/${x.slug}">${badge(x.icon, x.color)}<span class="grow"><span class="t">${esc(x.title)}</span><span class="s">${esc(x.lede)}</span></span>${chev()}</a>`).join('')}</div>${disclaimer()}`;
  }
  async function links(main) {
    setBar('קישורים רשמיים', { back: { href: '#/more', t: 'עוד' } });
    main.innerHTML = `${large('קישורים רשמיים', 'המקומות שבהם מקבלים תשובה מחייבת.')}
      ${C.official.map((g) => `<div class="sec"><p class="cap">${esc(g.group)}</p><div class="group">${g.items.map((x) => `<a class="row ico" href="${x.u}" target="_blank" rel="noopener">${badge(x.i, x.c)}<span class="grow"><span class="t">${esc(x.t)}</span>${x.s ? `<span class="s">${esc(x.s)}</span>` : ''}</span>${ico('share', 'chev')}</a>`).join('')}</div></div>`).join('')}
      <p class="foot-note">הקישורים יוצאים לאתרים חיצוניים. מסלול לא אחראי לתוכן שלהם.</p>${disclaimer()}`;
  }
  async function rules(main) {
    setBar('כללי הקהילה', { back: { href: '#/more', t: 'עוד' } });
    main.innerHTML = `${large('כללי הקהילה', 'קצרים, ושומרים על כולם.')}
      <article class="card article">
        <h2 style="margin-top:0">מה זה מסלול</h2>
        <p>מסלול הוא אתר קהילה עצמאי של ברוסיק (בר לבובסקי, עוסק פטור). הוא לא שייך לוולט, לא מופעל על ידה ולא מדבר בשמה. מה שנכתב כאן הוא דעה וניסיון אישי של המשתמשים, לא מידע רשמי, לא ייעוץ משפטי ולא ייעוץ מס.</p>
        <h2>שומרים על פרטיות</h2>
        <ul><li>לא מפרסמים פרטים של לקוחות, של מסעדות או של שליחים אחרים: שמות, כתובות, טלפונים, מספרי הזמנה או צילומי מסך.</li><li>לא כותבים על עצמכם פרטים מזהים שלא הייתם רוצים שכולם יראו.</li></ul>
        <h2>מדברים בכבוד</h2>
        <ul><li>בלי גזענות, בלי שנאה, בלי הטרדה ובלי איומים. כולם כאן שווים, מכל מגזר, מין, דת ומוצא.</li><li>בלי פוליטיקה. יש לזה מקומות אחרים.</li><li>בלי לשון הרע על אנשים או עסקים שאפשר לזהות. מותר לספר מה קרה לכם, בלי לפרסם מי.</li></ul>
        <h2>שומרים על החוק ועל הבטיחות</h2>
        <ul><li>לא מעודדים עקיפת חוקי תנועה, מכירה או השאלה של חשבונות, או כל דבר שמנוגד לחוק או להסכם שלכם עם החברה.</li><li>בלי ספאם, בלי פרסומות ובלי קודי הפניה בפורום ובצ׳אט.</li></ul>
        <h2>כשמשהו לא בסדר</h2>
        <p>לוחצים על "דיווח". שלושה דיווחים שונים מסתירים את התוכן עד שנבדוק. אפשר גם לכתוב ל־<a href="mailto:barusik.official@gmail.com">barusik.official@gmail.com</a> לבקשת הסרה, ונטפל בהקדם. מי שחוזר ומפר את הכללים נחסם.</p>
        <h2>בעיה בחשבון, בתשלום או במשלוח</h2>
        <p>את זה רק וולט יכולה לפתור, דרך <a href="https://wolt.com/help" target="_blank" rel="noopener">התמיכה הרשמית</a>. בקהילה אפשר לשאול איך אחרים התמודדו.</p>
        <h2>פרטיות באתר</h2>
        <p>נשמרים אצלנו רק הכינוי, הפרופיל שבחרתם והתוכן שפרסמתם. הכלים (מחשבון, מעקב בונוס, יומן, צ׳קליסט) נשמרים רק במכשיר שלכם. הפרטים המלאים ב<a href="/he/privacy/">מדיניות הפרטיות</a> וב<a href="/he/terms/">תנאי השימוש</a> של ברוסיק. אפשר למחוק פוסטים שלכם בכל רגע.</p>
        <p class="src">מתאים מגיל 16. העבודה כשליחים עצמה מגיל 18, לפי וולט.</p>
      </article>${disclaimer()}`;
  }
  async function more(main) {
    setBar('עוד');
    main.innerHTML = `${large('עוד')}
      <div class="group"><button class="row ico" id="meRow" type="button">${USER && PROFILE ? avatar(PROFILE.name, PROFILE.role) : badge('user', 'b-gray')}<span class="grow"><span class="t">${USER && PROFILE ? esc(PROFILE.name) : USER ? 'השלמת פרופיל' : 'כניסה לקהילה'}</span><span class="s">${USER && PROFILE ? (ROLE[PROFILE.role] || 'הפרופיל שלי') + (USER.is_anonymous ? ' · אורח' : '') : 'כדי לכתוב בפורום ובצ׳אט'}</span></span>${chev()}</button></div>
      <div class="sec"><div class="group">
        <a class="row ico" href="#/tools">${badge('tools', 'b-indigo')}<span class="grow"><span class="t">כלים</span></span>${chev()}</a>
        <a class="row ico" href="#/guides">${badge('book', 'b-teal')}<span class="grow"><span class="t">מדריכים</span></span>${chev()}</a>
        <a class="row ico" href="#/links">${badge('link', 'b-blue')}<span class="grow"><span class="t">קישורים רשמיים</span></span>${chev()}</a>
        <a class="row ico" href="#/rules">${badge('rules', 'b-green')}<span class="grow"><span class="t">כללי הקהילה</span></span>${chev()}</a>
      </div></div>
      <div class="sec"><div class="group">
        <button class="row ico" id="a11yRow" type="button">${badge('eye', 'b-blue')}<span class="grow"><span class="t">נגישות</span><span class="s">טקסט גדול, ניגודיות, הדגשת קישורים ועוד</span></span>${chev()}</button>
        <a class="row ico" href="?install=1">${badge('download', 'b-green')}<span class="grow"><span class="t">התקנה כאפליקציה</span><span class="s">אייקון במסך הבית</span></span>${chev()}</a>
        ${ADMIN ? `<a class="row ico" href="/admin/maslul/">${badge('shield', 'b-red')}<span class="grow"><span class="t">ניהול מסלול</span></span>${chev()}</a>` : ''}
        <a class="row ico" href="/he/">${badge('home', 'b-brown')}<span class="grow"><span class="t">כל הפלטפורמות של ברוסיק</span></span>${chev()}</a>
      </div></div>
      ${USER ? `<div class="sec"><div class="group"><button class="row" id="outRow" type="button" style="color:var(--red);justify-content:center">התנתקות</button></div></div>` : ''}
      ${disclaimer()}`;
    $('#meRow').onclick = () => (USER ? profileSheet() : authSheet(() => route()));
    $('#a11yRow').onclick = a11ySheet;
    $('#outRow')?.addEventListener('click', () => actions(USER?.is_anonymous ? 'אורחים לא יכולים לחזור לאותו כינוי אחרי התנתקות.' : '', [{ t: 'התנתקות', bad: 1, go: signOut }]));
  }
  async function me(main) { location.replace('#/more'); }

  /* ------------------------------------------------------------ boot */
  /* accessibility (Israeli standard 5568 / WCAG AA): every choice is kept on this device */
  const A11Y = [
    ['big', 'טקסט גדול', 'text'], ['contrast', 'ניגודיות גבוהה', 'eye'], ['links', 'הדגשת קישורים', 'link'],
    ['readable', 'גופן קריא', 'book'], ['still', 'עצירת אנימציות', 'pinned'], ['spacing', 'ריווח שורות', 'list'],
  ];
  const a11yApply = () => { const on = store.get('a11y', {}); if (store.get('big', false)) on.big = true; for (const [k] of A11Y) document.documentElement.classList.toggle(k === 'big' ? 'big' : 'a11y-' + k, !!on[k]); };
  function a11ySheet() {
    const on = store.get('a11y', {}); if (store.get('big', false)) on.big = true;
    sheet({ title: 'נגישות', body: `
      <div class="group">${A11Y.map(([k, t, i]) => `<button class="row ico" type="button" data-a11y="${k}" role="switch" aria-checked="${!!on[k]}">${badge(i, 'b-blue')}<span class="grow"><span class="t">${t}</span></span><span class="sw" aria-hidden="true"></span></button>`).join('')}</div>
      <button class="btn plain block" type="button" id="a11yReset">איפוס</button>
      <p class="foot-note" style="padding:0 4px">האתר נבנה לפי תקן ישראלי 5568 ו־WCAG 2.1 ברמה AA: ניווט מלא במקלדת, תמיכה בקוראי מסך, ניגודיות ומצב כהה. נתקלתם בבעיה? כתבו ל־<a href="mailto:barusik.official@gmail.com">barusik.official@gmail.com</a>. <a href="/he/accessibility/">הצהרת הנגישות</a></p>`,
      onOpen(box) {
        $$('[data-a11y]', box).forEach((b) => { b.onclick = () => { const v = store.get('a11y', {}); if (store.get('big', false)) { v.big = true; store.set('big', false); } v[b.dataset.a11y] = !v[b.dataset.a11y]; store.set('a11y', v); b.setAttribute('aria-checked', !!v[b.dataset.a11y]); a11yApply(); }; });
        $('#a11yReset', box).onclick = () => { store.set('a11y', {}); store.set('big', false); a11yApply(); $$('[data-a11y]', box).forEach((b) => b.setAttribute('aria-checked', 'false')); };
      },
    });
  }
  a11yApply();
  const fab = document.createElement('button');
  fab.className = 'a11y-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'תפריט נגישות');
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2" fill="currentColor"/><path d="M5 8.5l7 1.5 7-1.5M12 10v5M12 15l-3.5 6M12 15l3.5 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  fab.onclick = a11ySheet; document.body.appendChild(fab);
  (async () => {
    await Promise.all([loadMe().catch(() => {}), checkGoogle()]);
    READY = true;
    await route();
  })();
})();
