/* What Penina thinks: the finished report. Four tabs, lists that open into sheets, games on the whole screen · © 2026 Bar Lvovski. All rights reserved. */
'use strict';
(function () {
  const X = {
    he: { rSum: 'תקציר', rPpl: 'אנשים', rSto: 'סיפורים', rPlay: 'משחקים', rBack: 'דוחות', rShare: 'שיתוף', rClose: 'סגירה', rNext: 'הבא', rAlso: 'גם הופיעו', rSaid: 'במילים שלהם', rOnce: 'עובדה', rQuotes: 'נאמר בקבוצה', rOther: 'לנתח שיחה אחרת', rPic: 'תמונה לסטורי' },
    en: { rSum: 'Summary', rPpl: 'People', rSto: 'Stories', rPlay: 'Games', rBack: 'Reports', rShare: 'Share', rClose: 'Close', rNext: 'Next', rAlso: 'Also appearing', rSaid: 'In their words', rOnce: 'Fact', rQuotes: 'Said in the chat', rOther: 'Analyse another chat', rPic: 'Story image' },
    ar: { rSum: 'ملخص', rPpl: 'الأشخاص', rSto: 'قصص', rPlay: 'ألعاب', rBack: 'التقارير', rShare: 'مشاركة', rClose: 'إغلاق', rNext: 'التالي', rAlso: 'ظهروا أيضًا', rSaid: 'بكلماتهم', rOnce: 'معلومة', rQuotes: 'قيل في المحادثة', rOther: 'تحليل محادثة أخرى', rPic: 'صورة للستوري' },
    ru: { rSum: 'Обзор', rPpl: 'Люди', rSto: 'Истории', rPlay: 'Игры', rBack: 'Отчёты', rShare: 'Поделиться', rClose: 'Закрыть', rNext: 'Дальше', rAlso: 'Также в ролях', rSaid: 'Их словами', rOnce: 'Факт', rQuotes: 'Сказано в чате', rOther: 'Разобрать другой чат', rPic: 'Картинка для истории' },
    es: { rSum: 'Resumen', rPpl: 'Personas', rSto: 'Historias', rPlay: 'Juegos', rBack: 'Informes', rShare: 'Compartir', rClose: 'Cerrar', rNext: 'Siguiente', rAlso: 'También aparecen', rSaid: 'En sus palabras', rOnce: 'Dato', rQuotes: 'Dicho en el chat', rOther: 'Analizar otro chat', rPic: 'Imagen para stories' },
    fr: { rSum: 'Résumé', rPpl: 'Personnes', rSto: 'Histoires', rPlay: 'Jeux', rBack: 'Rapports', rShare: 'Partager', rClose: 'Fermer', rNext: 'Suivant', rAlso: 'Aussi à l’affiche', rSaid: 'Dans leurs mots', rOnce: 'Fait', rQuotes: 'Dit dans le chat', rOther: 'Analyser un autre chat', rPic: 'Image pour story' },
  };
  for (const l in X) if (T[l]) Object.assign(T[l], X[l]);
  const E = esc, arr = (v) => (Array.isArray(v) ? v.filter(Boolean) : []), S = (v) => String(v ?? '');
  const I = {
    back: '<svg viewBox="0 0 24 24" aria-hidden="true" class="rp-flip"><path d="M9 4l8 8-8 8"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 6.5L12 2.8l4 3.7M7 10H5.5v10.5h13V10H17"/></svg>',
    x: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg>',
    ch: '<svg class="ch rp-flip" viewBox="0 0 8 13" aria-hidden="true"><path d="M6.5 1.5l-5 5 5 5"/></svg>',
    sum: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    people: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c.3-4 3-6 6.5-6s6.200 2 6.500 6M15.500 4.800a3.400 3.400 0 010 6.400M17.500 14.500c2.400.600 3.800 2.500 4 5.500"/></svg>',
    stories: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.500C10 4.800 7 4.300 3.500 4.500v13.500c3.500-.2 6.500.3 8.500 2 2-1.700 5-2.200 8.500-2V4.500c-3.500-.2-6.500.3-8.500 2zM12 6.500V20"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 7h9c3 0 4.500 3 5 7 .4 3-.6 4.500-2.200 4.500-1.800 0-2.600-2.500-4.300-2.500H9c-1.700 0-2.500 2.500-4.300 2.500C3.100 18.500 2.100 17 2.500 14c.5-4 2-7 5-7zM8 10v3.500M6.200 11.700h3.600M15.500 10.500v.01M17.500 13v.01"/></svg>',
  };
  /* small app icons, one per kind of game */
  const ICO = {
    fib: ['#FF9500', '<circle cx="20" cy="42" r="11" fill="#fff"/><circle cx="41" cy="40" r="13" fill="#fff" opacity=".78"/><circle cx="31" cy="19" r="9" fill="#fff" opacity=".55"/>'],
    form: ['#007AFF', '<path d="M18 12h17l9 9v27H18z" fill="#fff"/><path d="M24 34l5 5 10-11" fill="none" stroke="#007AFF" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>'],
    shift: ['#34A853', '<path d="M14 33v-4a16 16 0 0132 0v4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="11" y="31" width="9" height="14" rx="4" fill="#fff"/><rect x="40" y="31" width="9" height="14" rx="4" fill="#fff"/><path d="M45 45c0 4-4 5-9 5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'],
    map: ['#FF3B30', '<path d="M30 50C26 40 17 35 17 25a13 13 0 0126 0c0 10-9 15-13 25z" fill="#fff"/><circle cx="30" cy="25" r="5" fill="#FF3B30"/>'],
    quiz: ['#5856D6', '<path d="M14 16h32a4 4 0 014 4v17a4 4 0 01-4 4H28l-9 8v-8h-5a4 4 0 01-4-4V20a4 4 0 014-4z" fill="#fff"/>'],
    trivia: ['#AF52DE', '<path d="M24 24a6.500 6.500 0 1110 5.500c-3 2-4 3.500-4 6.500" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/><circle cx="30" cy="44" r="3" fill="#fff"/>'],
    tap: ['#FF2D55', '<circle cx="30" cy="30" r="17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="30" cy="30" r="7" fill="#fff"/>'],
    run: ['#1F62C4', '<path d="M10 47h40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/><circle cx="37" cy="15" r="5" fill="#fff"/><path d="M33 23l-6 11 8 5-3 8M27 34l-5 6h-7M33 23l7 7 6-2M32 23l-9 1-3 6" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'],
    plan: ['#30A14E', '<circle cx="21" cy="21" r="8" fill="#fff"/><circle cx="40" cy="21" r="8" fill="#fff"/><circle cx="21" cy="40" r="8" fill="#fff"/><circle cx="40" cy="40" r="7" fill="none" stroke="#fff" stroke-width="2.5"/>'],
    war: ['#30B050', '<path d="M0 0h60v25L0 35z" fill="#0A7AFF"/><path d="M0 35l60-10" stroke="#fff" stroke-width="3"/><circle cx="21" cy="17" r="8" fill="#fff"/><rect x="34" y="37" width="15" height="15" rx="4" fill="#fff"/>'],
    cut: ['#C9104A', '<path d="M11 21h17l-5 19H11a4 4 0 01-4-4V25a4 4 0 014-4zM36 21h13a4 4 0 014 4v11a4 4 0 01-4 4H31z" fill="#fff"/><path d="M36 9L25 51" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 5"/>'],
    dodge: ['#00A3A3', '<path d="M16 40l14-22 14 22z" fill="#fff"/>'], catch: ['#FF9500', '<path d="M13 28h34l-4 18H17z" fill="#fff"/><circle cx="30" cy="17" r="5" fill="#fff"/>'],
  };
  const icon = (k) => { const [c, p] = ICO[k] || ICO.quiz; return `<svg class="ico" viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="${c}"/>${p}</svg>`; };

  let pics = {}, crowned = new Set(), tab = 'sum', shownFor = null, scrollFx = null;
  const pic = (n) => { n = S(n).toLowerCase().trim(); if (!n) return null; if (pics[n]) return pics[n]; for (const k in pics) if (k.length > 2 && (n.includes(k) || k.includes(n))) return pics[k]; return null; };
  /* two letters, like in the phone's contacts */
  const mono = (n) => { const w = S(n).split(/[,(]/)[0].trim().split(/\s+/).filter((q) => /\p{L}/u.test(q)); return w.length ? [...w[0]].find((c) => /\p{L}/u.test(c)) + (w[1] ? '\u200a' + [...w[1]].find((c) => /\p{L}/u.test(c)) : '') : initial(S(n)); };
  /* a person marked with `crown: true` wears one, over the photo or the letters */
  const CROWN = '<svg class="rp-crown" viewBox="0 0 48 36" aria-hidden="true"><path d="M7 30 3.5 10.5a1.6 1.6 0 0 1 2.6-1.5l8.6 7.4L22.500 4a1.7 1.7 0 0 1 3 0l7.800 12.400 8.600-7.400a1.600 1.600 0 0 1 2.600 1.500L41 30Z" fill="#FFCC00"/><rect x="7" y="28.500" width="34" height="5.500" rx="2" fill="#F5A800"/><circle cx="24" cy="22" r="3" fill="#E5294F"/><circle cx="14" cy="24" r="2" fill="#fff"/><circle cx="34" cy="24" r="2" fill="#fff"/></svg>';
  const bare = (n, xl) => { const im = pic(n); return im ? `<img class="rp-av ${xl || ''}" src="${im.src}" alt="">` : `<span class="rp-av ${xl || ''}" aria-hidden="true">${E(mono(n))}</span>`; };
  const face = (n, xl) => (crowned.has(S(n)) ? `<span class="rp-king ${xl || ''}">${bare(n, xl)}${CROWN}</span>` : bare(n, xl));
  const paras = (s) => S(s).split(/\n\s*\n/).filter(Boolean).map((p) => `<p>${E(p)}</p>`).join('');
  const row = (k, i, title, sub, av) => `<button class="rp-row ${av ? 'av' : ''}" type="button" data-o="${k}" data-i="${i}">${av ? face(av) : ''}<span class="tx"><b>${E(title)}</b>${sub ? `<span>${E(sub)}</span>` : ''}</span>${I.ch}</button>`;
  const group = (h, inner, n) => (inner ? `<h2>${E(h)}${n ? `<small class="n">${n}</small>` : ''}</h2>${inner}` : '');

  /* ---------- sheets ---------- */
  function dialog(cls) {
    const d = document.createElement('dialog'); d.className = 'rp-dlg ' + cls; $('#report').appendChild(d);
    const lock = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    d.addEventListener('close', () => { document.documentElement.style.overflow = lock; d.remove(); });
    return d;
  }
  function sheet(html, after) {
    const d = dialog('rp-sheet');
    d.innerHTML = `<div class="grab"><span></span><button class="rp-x" type="button" aria-label="${E(t('rClose'))}">${I.x}</button></div><div class="bd">${html}</div>`;
    const bd = d.querySelector('.bd'), g = d.querySelector('.grab');
    d.querySelector('.rp-x').onclick = () => d.close();
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    let y0 = null, dy = 0;
    g.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; y0 = e.clientY; g.setPointerCapture(e.pointerId); });
    g.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); d.style.transform = `translateY(${dy}px)`; });
    g.addEventListener('pointerup', () => { if (y0 == null) return; y0 = null; if (dy > 90) d.close(); else { d.style.transition = 'transform .2s'; d.style.transform = ''; setTimeout(() => { d.style.transition = ''; }, 220); } dy = 0; });
    d.showModal(); if (after) after(bd, d); return { d, bd };
  }
  function note(text, url, label, fn) {
    const s = sheet(`<p class="ctr">${E(text)}</p>${url ? `<p class="ctr" dir="ltr" style="word-break:break-all;color:var(--rp-2);font-size:15px;user-select:all">${E(url)}</p>` : ''}${label ? `<button class="rp-btn2" type="button">${E(label)}</button>` : ''}`);
    const b = s.bd.querySelector('.rp-btn2'); if (b) b.onclick = () => { s.d.close(); fn(); };
  }
  const quote = (q, who) => (q ? `<blockquote class="rp-q">${E(q)}${who ? `<cite>${E(who)}</cite>` : ''}</blockquote>` : '');
  /* real lines of the group, as they stood in the chat */
  const talk = (c) => (arr(c).length ? `<div class="rp-chat">${arr(c).map((q, i, a) => `<div>${i && a[i - 1].who === q.who ? '' : `<small>${E(q.who)}</small>`}<p dir="auto">${E(q.text)}</p></div>`).join('')}</div>` : '');
  const VIEW = {
    people: (p) => `<div class="ctr">${face(p.name, 'xl')}<h3>${E(p.name)}</h3><p class="eye">${E(p.role)}</p></div>${paras(p.roast)}${paras(p.kind)}${arr(p.more).map((m) => `<h4 class="rp-more-h">${E(m.title)}</h4>${paras(m.text)}${talk(m.chat)}`).join('')}${p.fun_fact ? `<h4>${E(t('rOnce'))}</h4><div class="rp-list"><div class="rp-row static"><span class="tx"><b>${E(p.fun_fact)}</b></span></div></div>` : ''}${arr(p.signature).length ? `<h4>${E(t('rSaid'))}</h4><div class="rp-list">${arr(p.signature).map((s) => `<div class="rp-row static"><span class="tx"><b dir="auto">${E(s)}</b></span></div>`).join('')}</div>` : ''}`,
    sagas: (s) => `<h3>${E(s.title)}</h3><p class="eye">${E(s.period)}</p><ol class="rp-tl">${arr(s.chapters).map((c) => `<li><small>${E(c.when)}</small>${paras(c.text)}${talk(c.chat)}</li>`).join('')}</ol>${s.quote ? quote(s.quote.text, s.quote.who) : ''}${s.ending ? `<p class="end">${E(s.ending)}</p>` : ''}`,
    cases: (c) => `<h3>${E(c.title)}</h3><p class="eye">${E([c.when, c.who].filter(Boolean).join(' · '))}</p>${paras(c.story)}${talk(c.chat)}${quote(c.quote, c.quote_by)}<p class="end">${E(c.punchline)}</p>`,
    jokes: (j) => `<h3>${E(j.title)}</h3><p class="eye">${E(j.who)}</p>${paras(j.explain)}${talk(j.chat)}${quote(j.quote)}`,
  };
  function open(r, k, i) {
    const list = arr(r[k]);
    const fill = (bd, d, n) => {
      bd.innerHTML = VIEW[k](list[n]) + (n < list.length - 1 ? `<button class="rp-btn2" type="button" style="margin-top:22px">${E(t('rNext'))}: ${E(list[n + 1].name || list[n + 1].title)}</button>` : '');
      bd.scrollTop = 0; const b = bd.querySelector('.rp-btn2'); if (b) b.onclick = () => fill(bd, d, n + 1);
    };
    sheet('', (bd, d) => fill(bd, d, i));
  }
  function play(g) {
    const d = dialog('rp-full'), own = PPlay.has(g);
    d.innerHTML = `<div class="hd"><button class="rp-ic" type="button">${E(t('rClose'))}</button><b>${E(g.title)}</b><span></span></div><div class="gm"></div>`;
    const m = d.querySelector('.gm'); d.querySelector('.hd button').onclick = () => d.close();
    d.addEventListener('cancel', (e) => { if (e.target !== d) e.preventDefault(); });
    d.addEventListener('close', () => { try { if (own) m._stop?.(); else PX.stop(); } catch { /* already over */ } paintBest(); });
    d.showModal(); if (own) PPlay.start(m, g, pic); else PX.launch(m, g);
  }
  let games = [];
  const bestOf = (g) => (PPlay.has(g) ? PPlay.best(g) : PX.best(g));
  const paintBest = () => document.querySelectorAll('[data-b]').forEach((e) => { const v = bestOf(games[+e.dataset.b]); e.textContent = v && games[+e.dataset.b].type !== 'form' ? `${t('best')}: ${v.toLocaleString()}` : ''; });

  /* ---------- the chat in numbers ---------- */
  const fmt = (v) => Number(v || 0).toLocaleString();
  function numbers(n) {
    if (!n) return '';
    const charts = arr(n.charts).filter((c) => arr(c.rows).length).map((c) => {
      const rows = arr(c.rows), max = Math.max(1, ...rows.map((r) => +r.v || 0)), top = rows.findIndex((r) => +r.v === max);
      if (c.kind !== 'cols') return `<div class="rp-card"><h3>${E(c.title)}</h3><div style="margin-top:8px">${rows.map((r) => `<div class="rp-hb"><span>${E(r.l)}</span><div><i aria-hidden="true" style="width:${(r.v / max * 76).toFixed(1)}%"></i><em class="n">${fmt(r.v)}</em></div></div>`).join('')}</div></div>`;
      return `<div class="rp-card"><h3>${E(c.title)}</h3><p class="rp-tip" aria-hidden="true"></p><div class="rp-cols" role="img" aria-label="${E(c.title)}: ${E(rows.map((r) => `${r.l} ${r.v}`).join(', '))}">${rows.map((r, i) => `<i data-l="${E(r.l)}" data-v="${fmt(r.v)}" class="${i === top ? 'on' : ''}" style="--h:${(r.v / max * 100).toFixed(1)}%"></i>`).join('')}</div><div class="rp-ax" aria-hidden="true">${[0, Math.floor((rows.length - 1) / 2), rows.length - 1].map((i) => `<span>${E(rows[i].l)}</span>`).join('')}</div></div>`;
    }).join('');
    return `<div class="rp-tiles">${arr(n.tiles).map((x) => `<div class="rp-tile"><small>${E(x.label)}</small><b><span class="n" style="display:inline;color:inherit;font-size:inherit">${E(x.n)}</span></b><span>${E(x.note)}</span></div>`).join('')}</div>${charts}`;
  }
  function wireCharts(el) {
    el.querySelectorAll('.rp-cols').forEach((box) => {
      const tip = box.parentElement.querySelector('.rp-tip'), bars = [...box.children];
      const pick = (b) => { if (!b) return; bars.forEach((x) => x.classList.toggle('on', x === b)); tip.innerHTML = `${E(b.dataset.l)} · <span class="n">${E(b.dataset.v)}</span>`; };
      pick(box.querySelector('.on')); const at = (e) => pick(bars.find((b) => { const q = b.getBoundingClientRect(); return e.clientX >= q.left - 1 && e.clientX <= q.right + 1; }));
      box.addEventListener('pointermove', at); box.addEventListener('pointerdown', at);
    });
  }

  window.renderReport = function (r) {
    const el = $('#report'); if (!r) return; el.classList.remove('hide');
    /* the report reads in its own direction, whatever language the buttons are in */
    const sample = S(r.headline) + S(r.verdict); el.dir = (sample.match(/[\u0590-\u06FF]/g) || []).length > sample.length / 4 ? 'rtl' : 'ltr';
    el.querySelectorAll('dialog[open]').forEach((d) => d.close());
    if (shownFor !== r) { tab = 'sum'; shownFor = r; }
    crowned = new Set(arr(r.people).filter((p) => p && p.crown).map((p) => S(p.name)));
    pics = {}; arr(r.photos).forEach((x) => { if (x.name && /^data:image\/(jpeg|png|webp);base64,/.test(x.data || '')) { const im = new Image(); im.src = x.data; pics[S(x.name).toLowerCase().trim()] = im; } });
    games = arr(r.games).filter((g) => PPlay.has(g) || PX.validGame(g));
    games.forEach((g) => { g._ph = {}; [['hero', g.hero_name], ['bad', g.bad_name], ['good', g.good_name], ['decoy', g.decoy_name]].forEach(([k, n]) => { const im = pic(n); if (im) g._ph[k] = im; }); });
    const ideas = arr(r.ideas).length ? arr(r.ideas) : arr(r.tips).map((x) => ({ title: x.title, idea: x.tip })), P = PX.PROMO[L] || PX.PROMO.en, sharedNow = PShare.shared();
    const stat = (list, a, b) => (arr(list).length ? `<div class="rp-list">${arr(list).map((x) => `<div class="rp-row static"><span class="tx"><b style="font-weight:600">${E(a(x))}</b><span style="display:block">${E(b(x))}</span></span></div>`).join('')}</div>` : '');
    const sum = `<h1>${E(r.headline)}</h1>${r.period ? `<p class="rp-sub">${E(r.period)}</p>` : ''}${r.score != null && !(r.v >= 2) ? `<p class="rp-sub"><span class="n">${E(r.score)}/10</span>${r.score_line ? ' · ' + E(r.score_line) : ''}</p>` : ''}<div class="rp-lead">${paras(r.verdict)}</div>
      ${group(t('nums'), numbers(r.numbers))}
      ${group(t('awards'), arr(r.awards).length ? `<div class="rp-car" tabindex="0">${arr(r.awards).map((a) => `<div><small>${E(a.who)}</small><b>${E(a.title)}</b><p>${E(a.why)}</p></div>`).join('')}</div>` : '')}
      ${group(t('rQuotes'), arr(r.moments).length ? `<div class="rp-car" tabindex="0">${arr(r.moments).map((x) => `<div><q dir="auto">${E(x.quote)}</q><cite><b>${E(x.who)}</b>${E(x.note)}</cite></div>`).join('')}</div>` : '')}
      ${r.advice ? group(t('advice'), `<div class="rp-card" style="margin:0">${E(r.advice)}</div>`) : ''}
      <h2></h2><div class="rp-list"><button class="rp-row" type="button" data-pic><span class="tx" style="color:var(--rp-tint)">${E(t('rPic'))}</span></button>${sharedNow ? '' : `<button class="rp-row" type="button" id="againBtn"><span class="tx" style="color:var(--rp-tint)">${E(t('rOther'))}</span></button>`}<label class="rp-row"><span class="tx">${E({ he: 'שפה', en: 'Language', ar: 'اللغة', ru: 'Язык', es: 'Idioma', fr: 'Langue' }[L] || 'Language')}</span><select data-lang style="border:0;background:none;color:var(--rp-2)">${$('#lang').innerHTML}</select></label></div>
      ${group(P.h, `<div class="rp-list">${P.i.map(([k, , n, d, u]) => `<a class="rp-row" href="${u}" data-k="${k}"><span class="tx"><b>${E(n)}</b><span>${E(d)}</span></span>${I.ch}</a>`).join('')}</div><p class="rp-more">${E(P.more)}</p>`)}`;
    const ppl = `<h1>${E(t('rPpl'))}</h1><div class="rp-list">${arr(r.people).map((p, i) => row('people', i, p.name, p.role, p.name)).join('')}</div>${group(t('rAlso'), stat(r.cameos, (c) => c.name, (c) => c.note))}${group(t('pairs'), stat(r.pairs, (p) => `${p.a} + ${p.b}`, (p) => p.note))}`;
    const sto = `<h1>${E(t('rSto'))}</h1>${arr(r.sagas).map((s, i) => `<button class="rp-saga" type="button" data-o="sagas" data-i="${i}"><small>${E(s.period)}</small><b>${E(s.title)}</b><span>${E(s.teaser || s.ending)}</span></button>`).join('')}
      ${group(t('cases'), arr(r.cases).length ? `<div class="rp-list">${arr(r.cases).map((c, i) => row('cases', i, c.title, c.quote || c.punchline)).join('')}</div>` : '', arr(r.cases).length)}
      ${group(t('jokes'), arr(r.jokes).length ? `<div class="rp-list">${arr(r.jokes).map((j, i) => row('jokes', i, j.title, j.quote || j.explain)).join('')}</div>` : '')}
      ${group(t('ideas'), stat(ideas, (x) => x.title, (x) => x.idea))}${group(t('eras'), stat(r.eras, (e) => e.label, (e) => e.note))}${group(t('dyn'), arr(r.dynamics).length ? `<div class="rp-list">${arr(r.dynamics).map((x) => `<div class="rp-row static"><span class="tx"><b>${E(x)}</b></span></div>`).join('')}</div>` : '')}`;
    const gms = games.length ? `<h1>${E(t('rPlay'))}</h1><div class="rp-list">${games.map((g, i) => `<div class="rp-app">${icon(g.type)}<div class="tx"><b>${E(g.title)}</b><span>${E(g.intro)}</span><span data-b="${i}"></span></div><button class="rp-get" type="button" data-g="${i}" aria-label="${E(t('play'))}: ${E(g.title)}">${E(t('play'))}</button></div>`).join('')}</div>` : '';
    const tabs = [['sum', t('rSum'), sum, I.sum], ['people', t('rPpl'), arr(r.people).length ? ppl : '', I.people], ['stories', t('rSto'), arr(r.sagas).length + arr(r.cases).length + arr(r.jokes).length + arr(r.dynamics).length ? sto : '', I.stories], ['play', t('rPlay'), gms, I.play]].filter((x) => x[2]);
    el.innerHTML = `<div class="rp-top"><div class="rp-in"><button class="rp-ic" type="button" data-back>${I.back}<span>${E(t('rBack'))}</span></button><b></b><button class="rp-ic" type="button" id="shareBtn" aria-label="${E(t('rShare'))}">${I.share}</button></div></div>
      ${tabs.map(([k, n, h]) => `<section class="rp-view rp-in hide" id="rp-${k}" role="tabpanel" aria-labelledby="rt-${k}" data-n="${E(n)}">${h}</section>`).join('')}
      <nav class="rp-tabs" role="tablist">${tabs.map(([k, n, , ic]) => `<button type="button" role="tab" id="rt-${k}" aria-controls="rp-${k}" data-t2="${k}">${ic}<span>${E(n)}</span></button>`).join('')}</nav>`;
    const pos = {};
    const go = (k, keepPos) => {
      if (!keepPos) pos[tab] = scrollY; tab = tabs.some((x) => x[0] === k) ? k : 'sum';
      el.querySelectorAll('.rp-view').forEach((v) => v.classList.toggle('hide', v.id !== 'rp-' + tab));
      el.querySelectorAll('[role=tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.t2 === tab)));
      el.querySelector('.rp-top b').textContent = tab === 'sum' ? t('rSum') : el.querySelector('#rp-' + tab).dataset.n;
      scrollTo({ top: keepPos ? 0 : pos[tab] || 0, behavior: 'instant' }); fx();
    };
    const fx = () => el.querySelector('.rp-top')?.classList.toggle('on', scrollY > 30);
    if (scrollFx) removeEventListener('scroll', scrollFx); scrollFx = fx; addEventListener('scroll', fx, { passive: true });
    el.querySelectorAll('[role=tab]').forEach((b) => b.onclick = () => (b.dataset.t2 === tab ? scrollTo({ top: 0, behavior: 'smooth' }) : go(b.dataset.t2)));
    el.querySelectorAll('[data-o]').forEach((b) => b.onclick = () => open(r, b.dataset.o, +b.dataset.i));
    el.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => play(games[+b.dataset.g]));
    el.querySelector('[data-back]').onclick = () => PHome.back();
    el.querySelector('#shareBtn').onclick = (e) => PShare.send(e.currentTarget);
    el.querySelector('[data-pic]').onclick = () => share();
    el.querySelector('[data-lang]').onchange = (e) => { const s = $('#lang'); s.value = e.target.value; s.dispatchEvent(new Event('change')); };
    const ag = el.querySelector('#againBtn'); if (ag) ag.onclick = () => { PShare.set(false); PList.cur(null); REPORT = null; STATS = null; EXCERPT = null; forgetLocal(); el.classList.add('hide'); $('#start').classList.remove('hide'); $('#file').value = ''; scrollTo(0, 0); };
    wireCharts(el); paintBest(); go(tab, true);
  };
  /* the phone look belongs to the report only; everything else on the page keeps its own */
  const rep = $('#report'), flow = $('#flow'), theme = document.querySelector('meta[name=theme-color]'), was = theme && theme.content;
  const look = () => { const on = !rep.classList.contains('hide') && !flow.classList.contains('hide'); document.body.classList.toggle('rpt', on); if (theme) theme.content = on ? (matchMedia('(prefers-color-scheme:dark)').matches ? '#000000' : '#F2F2F7') : was; };
  const mo = new MutationObserver(look); [rep, flow].forEach((n) => mo.observe(n, { attributes: true, attributeFilter: ['class'] })); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', look); look();
  window.PReport = { note, play, mono };
})();
