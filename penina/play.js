/* What Penina thinks: games built for one group. The engines are general; every word in them comes from the report · © 2026 Bar Lvovski. All rights reserved. */
'use strict';
(function () {
  const X = {
    he: { pScore: 'ניקוד', pBest: 'שיא', pNext: 'הבא', pAgain: 'לשחק שוב', pStart: 'להתחיל', pOk: 'לאשר', pNo: 'לדחות', pPick: 'סמנו את השורה הבעייתית כדי לדחות', pRules: 'הנהלים', pCont: 'להמשיך', pRight: 'נכון', pWrong: 'טעות', pDay: 'יום {n}', pDone: 'נגמר', pHere: 'זה כאן', pKm: '{n} ק״מ', pTap: 'נגעו במפה כדי לנעוץ סיכה', pSend: 'לשלוח', pTries: 'שינויים', pTime: 'זמן', pRule: 'דרישה {n}', pField: 'שם הקובץ', pLen: 'אורך: {n}', pSum: 'סכום הספרות: {n}', pShare: 'לשתף תוצאה', pCopied: 'הועתק', pTotal: 'סך הכול', pOut: 'נכונות', pDrop: 'גררו ושחררו' },
    en: { pScore: 'Score', pBest: 'Best', pNext: 'Next', pAgain: 'Play again', pStart: 'Start', pOk: 'Approve', pNo: 'Deny', pPick: 'Mark the line that is wrong to deny', pRules: 'The rules', pCont: 'Continue', pRight: 'Right', pWrong: 'Wrong', pDay: 'Day {n}', pDone: 'Finished', pHere: 'It’s here', pKm: '{n} km', pTap: 'Tap the map to drop a pin', pSend: 'Send', pTries: 'Edits', pTime: 'Time', pRule: 'Rule {n}', pField: 'File name', pLen: 'Length: {n}', pSum: 'Digit sum: {n}', pShare: 'Share result', pCopied: 'Copied', pTotal: 'Total', pOut: 'Correct', pDrop: 'Drag and release' },
    ar: { pScore: 'النقاط', pBest: 'الأفضل', pNext: 'التالي', pAgain: 'العب مجددًا', pStart: 'ابدأ', pOk: 'موافقة', pNo: 'رفض', pPick: 'حدّدوا السطر الخاطئ للرفض', pRules: 'القواعد', pCont: 'متابعة', pRight: 'صحيح', pWrong: 'خطأ', pDay: 'اليوم {n}', pDone: 'انتهى', pHere: 'هنا', pKm: '{n} كم', pTap: 'المسوا الخريطة لوضع دبوس', pSend: 'إرسال', pTries: 'تعديلات', pTime: 'الوقت', pRule: 'شرط {n}', pField: 'اسم الملف', pLen: 'الطول: {n}', pSum: 'مجموع الأرقام: {n}', pShare: 'مشاركة النتيجة', pCopied: 'تم النسخ', pTotal: 'المجموع', pOut: 'صحيحة', pDrop: 'اسحبوا وأفلتوا' },
    ru: { pScore: 'Счёт', pBest: 'Рекорд', pNext: 'Дальше', pAgain: 'Ещё раз', pStart: 'Начать', pOk: 'Одобрить', pNo: 'Отказать', pPick: 'Отметьте неверную строку, чтобы отказать', pRules: 'Правила', pCont: 'Продолжить', pRight: 'Верно', pWrong: 'Ошибка', pDay: 'День {n}', pDone: 'Конец', pHere: 'Это здесь', pKm: '{n} км', pTap: 'Коснитесь карты, чтобы поставить булавку', pSend: 'Отправить', pTries: 'Правки', pTime: 'Время', pRule: 'Правило {n}', pField: 'Имя файла', pLen: 'Длина: {n}', pSum: 'Сумма цифр: {n}', pShare: 'Поделиться', pCopied: 'Скопировано', pTotal: 'Итого', pOut: 'Верно', pDrop: 'Тяните и отпускайте' },
    es: { pScore: 'Puntos', pBest: 'Récord', pNext: 'Siguiente', pAgain: 'Jugar otra vez', pStart: 'Empezar', pOk: 'Aprobar', pNo: 'Rechazar', pPick: 'Marca la línea incorrecta para rechazar', pRules: 'Las reglas', pCont: 'Continuar', pRight: 'Correcto', pWrong: 'Error', pDay: 'Día {n}', pDone: 'Fin', pHere: 'Es aquí', pKm: '{n} km', pTap: 'Toca el mapa para poner un pin', pSend: 'Enviar', pTries: 'Cambios', pTime: 'Tiempo', pRule: 'Regla {n}', pField: 'Nombre del archivo', pLen: 'Longitud: {n}', pSum: 'Suma de cifras: {n}', pShare: 'Compartir', pCopied: 'Copiado', pTotal: 'Total', pOut: 'Correctas', pDrop: 'Arrastra y suelta' },
    fr: { pScore: 'Score', pBest: 'Record', pNext: 'Suivant', pAgain: 'Rejouer', pStart: 'Commencer', pOk: 'Approuver', pNo: 'Refuser', pPick: 'Marquez la ligne fautive pour refuser', pRules: 'Les règles', pCont: 'Continuer', pRight: 'Juste', pWrong: 'Erreur', pDay: 'Jour {n}', pDone: 'Terminé', pHere: 'C’est ici', pKm: '{n} km', pTap: 'Touchez la carte pour poser une épingle', pSend: 'Envoyer', pTries: 'Modifications', pTime: 'Temps', pRule: 'Règle {n}', pField: 'Nom du fichier', pLen: 'Longueur : {n}', pSum: 'Somme des chiffres : {n}', pShare: 'Partager', pCopied: 'Copié', pTotal: 'Total', pOut: 'Justes', pDrop: 'Glissez et lâchez' },
  };
  for (const l in X) if (T[l]) Object.assign(T[l], X[l]);
  const E = esc, arr = (v) => (Array.isArray(v) ? v : []), S = (v) => String(v ?? '');
  const buzz = (ms) => { try { navigator.vibrate?.(ms); } catch { /* not on this phone */ } };
  const key = (g) => 'penina_play_' + [...S(g.type + g.title)].reduce((h, c) => ((h * 31 + c.codePointAt(0)) >>> 0), 7);
  const best = (g) => { try { return +localStorage.getItem(key(g)) || 0; } catch { return 0; } };
  const keep = (g, v) => { if (v > best(g)) { try { localStorage.setItem(key(g), String(v)); } catch { /* private mode */ } return true; } return false; };
  const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const css = (n) => getComputedStyle(document.body).getPropertyValue(n).trim();
  const clock = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  async function shareText(text, btn) {
    const url = (window.PShare && PShare.link && PShare.link()) || location.origin + '/penina/';
    if (navigator.share) { try { await navigator.share({ text, url }); } catch { /* cancelled */ } return; }
    try { await navigator.clipboard.writeText(text + '\n' + url); btn.textContent = t('pCopied'); } catch { /* no clipboard */ }
  }
  /* the end of every game: a big number, one line, again and share */
  function ending(m, g, o) {
    const fresh = keep(g, o.score);
    m.innerHTML = `<div class="pl-end"><p class="pl-eye">${E(g.title)}</p><div class="pl-big n">${E(o.big)}</div><h3>${E(o.title)}</h3><p>${E(o.text || '')}</p>${o.extra || ''}<p class="pl-best">${fresh && o.score > 0 ? E(t('newBest')) : `${E(t('pBest'))}: <span class="n">${best(g).toLocaleString()}</span>`}</p><button class="rp-btn" data-a type="button">${E(t('pAgain'))}</button><button class="rp-btn2" data-s type="button">${E(t('pShare'))}</button></div>`;
    m.querySelector('[data-a]').onclick = o.again;
    m.querySelector('[data-s]').onclick = (e) => shareText(o.share, e.currentTarget);
    m.querySelector('[data-a]').focus({ preventScroll: true });
  }
  const tier = (list, v) => arr(list).filter((x) => v >= x.min).sort((a, b) => b.min - a.min)[0] || { title: t('pDone'), text: '' };

  /* ---------- the heap: drop things, neighbours in the series join into the next one ---------- */
  const SEQ = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
  const RAD = [22, 29, 38, 48, 58, 70, 83, 97, 112, 128];
  const INK = ['#8E8E93', '#00A3A3', '#30B050', '#007AFF', '#5856D6', '#AF52DE', '#FF2D55', '#FF3B30', '#FF9500', '#FFCC00'];
  class Heap {
    constructor(w, h) { this.w = w; this.h = h; this.b = []; this.score = 0; this.over = 0; this.top = 0; this.joins = []; this.id = 1; }
    add(i, x, y) { const r = RAD[i]; const o = { id: this.id++, i, x: Math.max(r, Math.min(this.w - r, x)), y, px: x, py: y, a: 0, born: 0, pop: 0 }; o.px = o.x; this.b.push(o); return o; }
    step(dt) {
      const n = 4, d = dt / n, b = this.b;
      for (let s = 0; s < n; s++) {
        for (const o of b) { const vx = (o.x - o.px) * 0.992, vy = (o.y - o.py) * 0.996; o.px = o.x; o.py = o.y; o.x += vx; o.y += vy + 1500 * d * d; o.a += vx / RAD[o.i] * 0.9; }
        for (let k = 0; k < 3; k++) {
          for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
            const p = b[i], q = b[j], rr = RAD[p.i] + RAD[q.i], dx = q.x - p.x, dy = q.y - p.y, dd = dx * dx + dy * dy;
            if (dd >= rr * rr) continue;
            const l = Math.sqrt(dd) || 0.01, o = (rr - l) / l, mp = RAD[p.i] ** 2, mq = RAD[q.i] ** 2, f = mq / (mp + mq);
            if (!p.gone && !q.gone && this.joinable(p.i, q.i)) { p.gone = q.gone = true; this.joins.push([p, q]); }
            p.x -= dx * o * f; p.y -= dy * o * f; q.x += dx * o * (1 - f); q.y += dy * o * (1 - f);
          }
          for (const o of b) { const r = RAD[o.i]; if (o.x < r) { o.x = r; } if (o.x > this.w - r) { o.x = this.w - r; } if (o.y > this.h - r) { o.y = this.h - r; o.px += (o.x - o.px) * 0.06; } }
        }
      }
      for (const o of b) { o.born += dt; o.pop = Math.max(0, o.pop - dt * 4); }
      const made = [];
      for (const [p, q] of this.joins) {
        if (p.dead || q.dead) continue; p.dead = q.dead = true;
        const hi = Math.max(p.i, q.i), sum = SEQ[p.i] + SEQ[q.i]; this.score += sum;
        const x = (p.x + q.x) / 2, y = (p.y + q.y) / 2;
        if (hi >= SEQ.length - 1) { this.score += 200; made.push({ i: SEQ.length, x, y }); continue; }
        const ni = p.i === q.i ? 1 : hi + 1, o = this.add(ni, x, y); o.born = 1; o.pop = 1; this.top = Math.max(this.top, ni); made.push({ i: ni, x, y });
      }
      this.joins = []; this.b = this.b.filter((o) => !o.dead);
      const high = this.b.some((o) => o.born > 1.2 && o.y - RAD[o.i] < this.line && Math.abs(o.y - o.py) < 1.2);
      this.over = high ? this.over + dt : Math.max(0, this.over - dt * 2);
      return made;
    }
    joinable(a, b) { return Math.abs(a - b) === 1 || (a === 0 && b === 0); }
  }
  const drawOne = () => { const r = Math.random(); return r < 0.25 ? 0 : r < 0.5 ? 1 : r < 0.75 ? 2 : 3; };
  function heap(m, g, pic) {
    const items = arr(g.items);
    m.innerHTML = `<div class="pl-hud"><div><small>${E(t('pScore'))}</small><b class="n" data-sc>0</b></div><div class="pl-next"><small>${E(t('pNext'))}</small><canvas width="80" height="80"></canvas></div><div><small>${E(t('pBest'))}</small><b class="n">${best(g).toLocaleString()}</b></div></div><div class="pl-board"><canvas></canvas></div><div class="pl-seq n" dir="ltr">${SEQ.map((v, i) => `<i data-i="${i}">${v}</i>`).join('')}</div><p class="pl-hint" aria-live="polite">${E(g.hint || t('pDrop'))}</p>`;
    const W = 340, box = m.querySelector('.pl-board'), cv = box.querySelector('canvas'), nx = m.querySelector('.pl-next canvas').getContext('2d');
    const bw = Math.min(box.clientWidth || 340, 460), avail = Math.max(360, (m.clientHeight || 700) - 190), H = Math.max(400, Math.min(560, Math.round(avail / bw * W)));
    const k = Math.min(bw / W, avail / H), dpr = Math.min(3, devicePixelRatio || 1);
    cv.width = W * k * dpr; cv.height = H * k * dpr; cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px';
    const x = cv.getContext('2d'), w = new Heap(W, H); w.line = 100;
    let cur = drawOne(), next = drawOne(), px = W / 2, cool = 0, raf, last = 0, dead = false, sayT, seen = 1;
    const ink = css('--rp-label'), sep = css('--rp-sep'), bad = css('--rp-red'), say = m.querySelector('.pl-hint'), tip = say.textContent;
    function ball(c, i, bx, by, r, a, pop) {
      const im = pic(items[i] && items[i].photo), s = r * (1 + pop * 0.12);
      c.save(); c.translate(bx, by); c.beginPath(); c.arc(0, 0, s, 0, 7); c.fillStyle = INK[i]; c.fill();
      if (im) { c.save(); c.rotate(a); c.beginPath(); c.arc(0, 0, s - Math.max(1.5, s * 0.06), 0, 7); c.clip(); const q = Math.max(2 * s / im.naturalWidth, 2 * s / im.naturalHeight); c.drawImage(im, -im.naturalWidth * q / 2, -im.naturalHeight * q / 2, im.naturalWidth * q, im.naturalHeight * q); c.restore(); }
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = i === 9 ? '#1C1C1E' : '#fff';
      const label = S(items[i] && items[i].name);
      if (im) { if (s > 18) { c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.arc(0, s * 0.74, Math.max(8, s * 0.26), 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `700 ${Math.max(10, s * 0.3)}px ${FONT}`; c.fillText(SEQ[i], 0, s * 0.76); } } else {
        const two = s > 28 && label; c.font = `700 ${s * (two ? 0.62 : 0.95)}px ${FONT}`; c.fillText(SEQ[i], 0, two ? -s * 0.14 : s * 0.04);
        if (two) { let fs = s * 0.27; c.font = `600 ${fs}px ${FONT}`; const mw = s * 1.55, tw = c.measureText(label).width; if (tw > mw) { fs *= mw / tw; c.font = `600 ${fs}px ${FONT}`; } c.fillText(label, 0, s * 0.42); }
      }
      c.restore();
    }
    function showNext() { nx.setTransform(1, 0, 0, 1, 0, 0); nx.clearRect(0, 0, 80, 80); ball(nx, next, 40, 40, 34, 0, 0); }
    function talk(s) { if (!s) return; say.textContent = s; say.classList.add('on'); clearTimeout(sayT); sayT = setTimeout(() => { say.classList.remove('on'); say.textContent = tip; }, 3600); }
    function mark() { m.querySelectorAll('.pl-seq i').forEach((e) => e.classList.toggle('on', +e.dataset.i <= Math.max(w.top, 2))); }
    function frame(now) {
      if (dead) return; const dt = Math.min(0.033, (now - (last || now)) / 1000); last = now;
      if (dt > 0) for (const j of w.step(dt)) { buzz(8); if (j.i > seen) { seen = j.i; mark(); talk(j.i >= SEQ.length ? g.full : items[j.i] && items[j.i].say); } }
      cool = Math.max(0, cool - dt);
      x.setTransform(k * dpr, 0, 0, k * dpr, 0, 0); x.clearRect(0, 0, W, H);
      x.strokeStyle = w.over > 0.3 ? bad : sep; x.lineWidth = 1; x.beginPath(); x.moveTo(0, w.line); x.lineTo(W, w.line); x.stroke();
      if (!cool) { const r = RAD[cur], cx = Math.max(r, Math.min(W - r, px)); x.strokeStyle = sep; x.beginPath(); x.moveTo(cx, 52); x.lineTo(cx, H); x.stroke(); ball(x, cur, cx, 50, r, 0, 0); }
      for (const o of w.b) ball(x, o.i, o.x, o.y, RAD[o.i], o.a, o.pop);
      m.querySelector('[data-sc]').textContent = w.score.toLocaleString();
      if (w.over > 1.6) return stop(true); raf = requestAnimationFrame(frame);
    }
    const at = (e) => { const r = cv.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * W; };
    cv.addEventListener('pointerdown', (e) => { at(e); try { cv.setPointerCapture(e.pointerId); } catch { /* ignore */ } });
    cv.addEventListener('pointermove', at);
    const drop = () => { if (cool || dead) return; w.add(cur, px, 50); cur = next; next = drawOne(); cool = 0.45; showNext(); };
    cv.addEventListener('pointerup', (e) => { at(e); drop(); });
    const kd = (e) => { if (e.key === 'ArrowLeft') px = Math.max(10, px - 14); else if (e.key === 'ArrowRight') px = Math.min(W - 10, px + 14); else if (e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); drop(); } };
    addEventListener('keydown', kd);
    function stop(end) {
      dead = true; cancelAnimationFrame(raf); clearTimeout(sayT); removeEventListener('keydown', kd);
      if (end) { buzz(60); const r = tier(g.ends, w.score); ending(m, g, { score: w.score, big: w.score.toLocaleString(), title: r.title, text: r.text, share: `${g.title}: ${w.score}. ${r.title}`, again: () => heap(m, g, pic) }); }
    }
    m._stop = () => stop(false); m._heap = w; showNext(); mark(); raf = requestAnimationFrame(frame);
  }

  /* ---------- the form: one file name, more and more demands ---------- */
  const fibs = new Set([1, 2, 3, 5, 8, 13, 21, 34, 55, 89]);
  const chars = (s) => { try { return [...new Intl.Segmenter('he', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment); } catch { return [...s]; } };
  const digits = (s) => (s.match(/\d/g) || []).reduce((a, c) => a + +c, 0);
  const CHECK = {
    has: (s, r) => arr(r.v).some((v) => s.includes(v)), not: (s, r) => !arr(r.v).some((v) => s.includes(v)), end: (s, r) => arr(r.v).some((v) => s.toLowerCase().endsWith(v)),
    num: (s, r) => (s.match(/\d+/g) || []).some((v) => +v >= r.min && +v <= r.max), sum: (s, r) => digits(s) === r.v, fib: (s) => fibs.has(chars(s).length),
    swap: (s, r) => s.includes(r.put) && !s.includes(r.out),
    apart: (s, r) => { const c = chars(s), i = c.indexOf(r.v); return i >= 0 && !/\d/.test(c[i - 1] || '') && !/\d/.test(c[i + 1] || ''); },
  };
  function form(m, g) {
    const rules = arr(g.rules), t0 = Date.now(); let open = 1, edits = 0, sent = 0, jail = false, over = false;
    m.innerHTML = `<div class="pl-form"><div class="pl-hud"><div><small>${E(t('pTime'))}</small><b class="n" data-t>0:00</b></div><div><small>${E(t('pOut'))}</small><b class="n" data-n></b></div><div><small>${E(t('pTries'))}</small><b class="n" data-e>0</b></div></div>
      <label class="pl-in"><span>${E(t('pField'))}</span><textarea rows="2" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="90" placeholder="${E(g.placeholder)}"></textarea></label>
      <div class="pl-keys">${arr(g.keys).map((k) => `<button type="button" data-k="${E(k)}">${E(k)}</button>`).join('')}${g.cheat ? `<button type="button" data-c>${E(g.cheat.key)}</button>` : ''}</div>
      <p class="pl-meter n"></p><button class="rp-btn hide" data-go type="button">${E(t('pSend'))}</button><div class="pl-msg" role="status" aria-live="polite"></div><div class="pl-rules"></div></div>`;
    const ta = m.querySelector('textarea'), list = m.querySelector('.pl-rules'), msg = m.querySelector('.pl-msg'), go = m.querySelector('[data-go]');
    const tick = setInterval(() => { if (!m.isConnected) return clearInterval(tick); m.querySelector('[data-t]').textContent = clock((Date.now() - t0) / 1000); }, 500);
    function retired(i, all) { const r = rules[i]; return r.until != null && all >= r.until; }
    function paint() {
      const s = ta.value; let ok;
      for (;;) { ok = rules.slice(0, open).map((r, i) => retired(i, open) || CHECK[r.k](s, r)); if (ok.every(Boolean) && open < rules.length && s) { open++; buzz(12); } else break; }
      const live = rules.slice(0, open).map((r, i) => ({ r, i, ok: ok[i] })).filter((x) => !retired(x.i, open)).sort((a, b) => (a.ok - b.ok) || (b.i - a.i));
      list.innerHTML = live.map(({ r, i, ok: o }) => `<div class="pl-rule ${o ? 'ok' : ''}"><i aria-hidden="true">${o ? '✓' : ''}</i><div><small>${E(t('pRule', { n: i + 1 }))}</small><p>${E(r.text)}</p>${r.by ? `<cite>${E(r.by)}</cite>` : ''}</div></div>`).join('');
      const c = chars(s).length; m.querySelector('.pl-meter').textContent = c ? [t('pLen', { n: c }), /\d/.test(s) ? t('pSum', { n: digits(s) }) : ''].filter(Boolean).join('  ·  ') : '';
      m.querySelector('[data-n]').textContent = `${ok.filter(Boolean).length}/${rules.length}`; m.querySelector('[data-e]').textContent = edits;
      go.classList.toggle('hide', !(open === rules.length && ok.every(Boolean)));
    }
    ta.addEventListener('input', () => { edits++; paint(); });
    ta.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
    m.querySelectorAll('[data-k]').forEach((b) => { b.onpointerdown = (e) => e.preventDefault(); b.onclick = () => { const a = ta.selectionStart ?? ta.value.length, z = ta.selectionEnd ?? a; ta.setRangeText(b.dataset.k, a, z, 'end'); edits++; paint(); }; });
    const ch = m.querySelector('[data-c]'); if (ch) ch.onclick = () => {
      if (jail) return; jail = true; buzz([40, 60, 40]); let left = 6; ta.disabled = true;
      const iv = setInterval(() => { left--; if (left <= 0 || !m.isConnected) { clearInterval(iv); jail = false; ta.disabled = false; msg.innerHTML = ''; return; } draw(); }, 1000);
      const draw = () => { msg.innerHTML = `<div class="pl-note bad"><b>${E(g.cheat.text)}</b><span>${E(g.cheat.by)} · <span class="n">0:0${left}</span></span></div>`; }; draw();
    };
    go.onclick = () => {
      go.disabled = true; msg.innerHTML = `<div class="pl-note"><span class="rp-spin"></span></div>`;
      setTimeout(() => {
        if (over) return; const no = arr(g.sends)[sent++];
        if (no) { msg.innerHTML = `<div class="pl-note bad"><b>${E(no.title)}</b><span>${E(no.text)}</span></div>`; go.disabled = false; buzz(40); return; }
        over = true; clearInterval(tick); const sec = Math.round((Date.now() - t0) / 1000), r = tier(g.ends, -sec), name = ta.value;
        ending(m, g, { score: Math.max(1, 3600 - sec), big: clock(sec), title: r.title, text: r.text, extra: `<p class="pl-file" dir="auto">${E(name)}</p>`, share: `${g.title}: ${clock(sec)}, ${edits} ${t('pTries')}. ${name}`, again: () => form(m, g) });
        m.querySelector('.pl-best')?.remove();
      }, 1100);
    };
    m._stop = () => { over = true; clearInterval(tick); }; paint();
  }

  /* ---------- the desk: read the request, find the line that is wrong, approve or deny ---------- */
  function desk(m, g, pic) {
    const days = arr(g.days); let d = 0, right = 0, total = 0, wrong = 0, dead = false, iv;
    const face = (c) => { const im = pic(c.name); return im ? `<img class="rp-av" src="${im.src}" alt="">` : `<span class="rp-av" aria-hidden="true">${E(PReport.mono(c.name))}</span>`; };
    function intro() {
      const y = days[d];
      m.innerHTML = `<div class="pl-intro"><p class="pl-eye">${E(t('pDay', { n: d + 1 }))}</p><h3>${E(y.title)}</h3><p>${E(y.text)}</p><div class="rp-list">${days.slice(0, d + 1).flatMap((q, i) => arr(q.rules).map((r) => `<div class="rp-row static ${i === d ? 'new' : ''}"><span class="tx"><b>${E(r)}</b></span></div>`)).reverse().join('')}</div><button class="rp-btn" type="button">${E(t('pStart'))}</button></div>`;
      m.scrollTop = 0; m.querySelector('button').onclick = run;
    }
    function run() {
      const list = shuffle(arr(days[d].cases)).slice(0, days[d].n || 6); let i = 0, left = days[d].sec || 110; const full = left;
      iv = setInterval(() => { if (!m.isConnected || dead) return clearInterval(iv); if (m._hold) return; left--; const b = m.querySelector('[data-cl]'); if (b) { const q = 8 * 60 + (1 - Math.max(0, left) / full) * 540; b.textContent = clock(q); m.querySelector('.pl-day i').style.width = (1 - left / full) * 100 + '%'; } if (left <= 0) { clearInterval(iv); total += list.length - i; m._hold = false; verdict(false, { why: g.closed }, after, true); } }, 1000);
      const after = () => { clearInterval(iv); d++; if (d < days.length && wrong < 8) intro(); else fin(); };
      const show = () => {
        if (i >= list.length) return after();
        const c = list[i]; let pick = -1;
        m.innerHTML = `<div class="pl-desk"><div class="pl-day"><span class="n" data-cl>${clock(8 * 60 + (1 - left / full) * 540)}</span><u><i style="width:${(1 - left / full) * 100}%"></i></u><span class="n">${i + 1}/${list.length}</span></div>
          <div class="pl-who">${face(c)}<div><b>${E(c.name)}</b><p class="pl-bub">${E(c.say)}</p></div></div>
          <div class="pl-doc" role="group"><h4>${E(c.doc)}</h4>${arr(c.rows).map((r, j) => `<button type="button" data-j="${j}" aria-pressed="false"><span>${E(r[0])}</span><b dir="auto">${E(r[1])}</b></button>`).join('')}</div>
          <details class="pl-law"><summary>${E(t('pRules'))}</summary><ul>${days.slice(0, d + 1).flatMap((q) => arr(q.rules)).map((r) => `<li>${E(r)}</li>`).join('')}</ul></details>
          <p class="pl-hint">${E(t('pPick'))}</p><div class="pl-two"><button class="rp-btn2 no" type="button" data-no disabled>${E(t('pNo'))}</button><button class="rp-btn" type="button" data-ok>${E(t('pOk'))}</button></div></div>`;
        const no = m.querySelector('[data-no]');
        m.querySelectorAll('.pl-doc button').forEach((b) => b.onclick = () => { const j = +b.dataset.j; pick = pick === j ? -1 : j; m.querySelectorAll('.pl-doc button').forEach((q) => q.setAttribute('aria-pressed', String(+q.dataset.j === pick))); no.disabled = pick < 0; });
        const judge = (ok) => { total++; i++; const good = ok ? c.bad == null : c.bad === pick; if (good) right++; else wrong++; buzz(good ? 10 : 50); verdict(good, c, show); };
        m.querySelector('[data-ok]').onclick = () => judge(true); no.onclick = () => judge(false);
      };
      show();
    }
    function verdict(good, c, next, late) {
      m._hold = true; const o = document.createElement('div'); o.className = 'pl-ver';
      o.innerHTML = `<div><b class="${good ? 'good' : 'bad'}">${E(late ? t('pDone') : good ? t('pRight') : t('pWrong'))}</b><p>${E(c.why)}</p><button class="rp-btn" type="button">${E(t('pCont'))}</button></div>`;
      m.appendChild(o); const b = o.querySelector('button'); b.focus({ preventScroll: true }); b.onclick = () => { m._hold = false; o.remove(); next(); };
    }
    function fin() { const r = tier(g.ends, total ? Math.round(right / total * 100) : 0); ending(m, g, { score: right, big: `${right}/${total}`, title: r.title, text: r.text, share: `${g.title}: ${right}/${total}. ${r.title}`, again: () => desk(m, g, pic) }); }
    m._stop = () => { dead = true; clearInterval(iv); }; intro();
  }

  /* ---------- the map: put the pin where you think it is ---------- */
  let GEO = null;
  const loadGeo = async () => GEO || (GEO = await (await fetch('geo.json?v=2')).json());
  async function map(m, g) {
    m.innerHTML = `<div class="pl-end"><span class="rp-spin"></span></div>`;
    let geo; try { geo = await loadGeo(); } catch { m.innerHTML = `<div class="pl-end"><p>${E(t('offline'))}</p></div>`; return; }
    const list = arr(g.rounds); let i = 0, sum = 0; const log = [];
    const show = () => {
      if (i >= list.length) { const r = tier(g.ends, sum); return ending(m, g, { score: sum, big: sum.toLocaleString(), title: r.title, text: r.text, extra: `<div class="rp-list pl-log">${log.map((x) => `<div class="rp-row static"><span class="tx"><b>${E(x.q)}</b></span><span class="vl">${E(t('pKm', { n: x.km.toLocaleString() }))}</span></div>`).join('')}</div>`, share: `${g.title}: ${sum.toLocaleString()}. ${r.title}`, again: () => map(m, g) }); }
      const q = list[i], A = geo[q.map], [x0, y0, x1, y1] = q.box || A.box, my = (v) => Math.log(Math.tan(Math.PI / 4 + v * Math.PI / 360)) * 180 / Math.PI;
      const w = x1 - x0, top = my(y1), h = top - my(y0), P = ([a, b]) => [(a - x0) / w * 1000, (top - my(b)) / w * 1000], HH = h / w * 1000;
      const path = (rs) => rs.map((r) => 'M' + r.map((p) => P(p).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z').join('');
      m.innerHTML = `<div class="pl-map"><div class="pl-hud"><div><small>${E(t('pScore'))}</small><b class="n">${sum.toLocaleString()}</b></div><div class="wide"><h3>${E(q.q)}</h3></div><div><small>&nbsp;</small><b class="n">${i + 1}/${list.length}</b></div></div>
        <p class="pl-hint">${E(q.hint || t('pTap'))}</p><div class="pl-sea"><svg viewBox="0 0 1000 ${HH.toFixed(0)}" preserveAspectRatio="xMidYMid meet" role="application" aria-label="${E(q.q)}"><path class="land" fill-rule="evenodd" d="${path(A.land)}"/><path class="lake" d="${path(A.water)}"/>${arr(q.marks).map((k) => { const [a, b] = P([k.lon, k.lat]); return `<circle class="ref" cx="${a}" cy="${b}" r="7"/><text x="${a}" y="${b - 16}" class="ref">${E(k.name)}</text>`; }).join('')}<g data-g></g></svg></div><button class="rp-btn" type="button" disabled>${E(t('pHere'))}</button></div>`;
      const svg = m.querySelector('svg'), sea = svg.parentNode, G = m.querySelector('[data-g]'), btn = m.querySelector('.rp-btn'); let pin = null, done = false;
      /* a tall screen fills the board and trims the sides; a wide one narrows the board */
      if (sea.clientHeight / sea.clientWidth > HH / 1000) svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); else { sea.style.width = Math.round(sea.clientHeight * 1000 / HH) + 'px'; sea.style.alignSelf = 'center'; }
      const at = (e) => { if (done) return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); pin = [Math.max(0, Math.min(1000, p.x)), Math.max(0, Math.min(HH, p.y))]; G.innerHTML = PIN(pin); btn.disabled = false; };
      svg.addEventListener('pointerdown', (e) => { at(e); try { svg.setPointerCapture(e.pointerId); } catch { /* ignore */ } });
      svg.addEventListener('pointermove', (e) => { if (e.buttons) at(e); });
      btn.onclick = () => {
        if (done) { i++; return show(); } done = true; buzz(15);
        const lon = x0 + pin[0] / 1000 * w, yy = top - pin[1] / 1000 * w, lat = (Math.atan(Math.exp(yy * Math.PI / 180)) - Math.PI / 4) * 360 / Math.PI;
        const R = Math.PI / 180, a = Math.sin((q.lat - lat) * R / 2) ** 2 + Math.cos(lat * R) * Math.cos(q.lat * R) * Math.sin((q.lon - lon) * R / 2) ** 2, km = Math.round(12742 * Math.asin(Math.sqrt(a)));
        const near = q.near || 10, pts = km <= near ? 1000 : Math.round(1000 * Math.exp(-(km - near) / (q.scale || 60))); sum += pts; log.push({ q: q.q, km });
        const T0 = P([q.lon, q.lat]);
        G.innerHTML = `<line x1="${pin[0]}" y1="${pin[1]}" x2="${T0[0]}" y2="${T0[1]}"/>` + PIN(pin) + `<circle class="hit" cx="${T0[0]}" cy="${T0[1]}" r="16"/><text x="${T0[0]}" y="${T0[1] + 52}">${E(q.name || q.q)}</text>`;
        const hint = m.querySelector('.pl-hint'); hint.innerHTML = `<b>${E(t('pKm', { n: km.toLocaleString() }))} · <span class="n">+${pts}</span></b><br>${E((km <= near * 2 ? q.good : q.bad) || q.note || '')}`; hint.classList.add('on'); btn.textContent = t('pCont');
      };
    };
    const PIN = ([a, b]) => `<g transform="translate(${a} ${b})"><path class="pin" d="M0 0C-8 -26 -30 -38 -30 -62A30 30 0 1 1 30 -62C30 -38 8 -26 0 0Z"/><circle cx="0" cy="-62" r="11" fill="#fff"/></g>`;
    show();
  }

  const FONT = '-apple-system,BlinkMacSystemFont,Inter,Heebo,system-ui,sans-serif';
  const ENG = { fib: heap, form, shift: desk, map };
  const VALID = { fib: (g) => arr(g.items).length >= 8, form: (g) => arr(g.rules).length >= 3 && g.rules.every((r) => CHECK[r.k]), shift: (g) => arr(g.days).length > 0, map: (g) => arr(g.rounds).length >= 3 };
  window.PPlay = { has: (g) => !!(g && g.title && ENG[g.type] && VALID[g.type](g)), start: (m, g, pic) => ENG[g.type](m, g, pic || (() => null)), best, Heap, SEQ, RAD, CHECK, drawOne };
})();
