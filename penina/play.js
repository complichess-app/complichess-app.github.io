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

  /* ---------- shared by the canvas games: words, one clock that stops when the page is hidden, an opening screen ---------- */
  const X2 = {
    he: { gPause: 'הפסקה', gHow: 'איך משחקים', gRetry: 'לנסות שוב', gLevelUp: 'לשלב הבא', gReal: 'נאמר באמת', gM: '{n} מ׳', rnTap: 'הקשה היא קפיצה. החזקה, או הקשה נוספת באוויר, מביאה גבוה יותר.', rnLow: 'מה שעל הרצפה: לקפוץ מעל', rnHigh: 'מה שתלוי למעלה: להישאר למטה', rnBus: 'אוטובוס: לקפוץ על הגג, לא לעלות', rnDist: 'מרחק', rnLeaves: 'יוצאת בעוד', rnBatt: 'סוללה', rnOn: 'להמשיך לרוץ', plMsgs: 'הודעות', plGoal: 'המטרה: ארבעה ירוקים לפני שנגמרות ההודעות', plGoalN: 'המטרה: כולם ירוקים לפני שנגמרות ההודעות', plYes: 'בעד', plMid: 'מסתייג', plNo: 'נגד', plWait: 'עוד בלי תשובה', plStart: 'בחרו למטה. כל בחירה היא הודעה. נגיעה בפנים של מישהו מזכירה מה מפריע, בחינם.', waTwo: 'שניים על טלפון אחד', waOne: 'מול הטלפון', waHow: 'כל הקשה בחצי שלכם זורקת סטיקר ודוחפת את הקו. קצב אחיד שווה יותר ממהירות.', waGuest: 'מי שתופס ראשון את הסטיקר של {n} מקבל דחיפה גדולה', waSide: 'באיזה צד?', waBot: 'הטלפון', waWin: 'הניצחון: {n}', waDraw: 'תיקו', waGo: 'קדימה', cuHow: 'חתכו כל מילה מלמעלה למטה, בדיוק במקום שבו הקבוצה חתכה אותה', cuNot: 'מילה במסגרת אדומה: לא לגעת', cuHint: 'קו מקווקו מראה איפה לחתוך', cuExact: 'בול', cuNear: 'כמעט', cuFar: 'לא שם', cuWas: 'אצלם', cuWhole: 'אותה השאירו שלמה', cuMiss: 'ברחה', cuLives: 'נשארו {n}' },
    en: { gPause: 'Paused', gHow: 'How to play', gRetry: 'Try again', gLevelUp: 'Next level', gReal: 'Really said', gM: '{n} m', rnTap: 'Tap to jump. Hold, or tap again in the air, to go higher.', rnLow: 'On the ground: jump over it', rnHigh: 'Hanging above: stay down', rnBus: 'A bus: land on the roof, don’t get on', rnDist: 'Distance', rnLeaves: 'Leaves in', rnBatt: 'Battery', rnOn: 'Keep running', plMsgs: 'Messages', plGoal: 'The goal: four greens before the messages run out', plGoalN: 'The goal: everyone green before the messages run out', plYes: 'In', plMid: 'Unsure', plNo: 'Against', plWait: 'No answer yet', plStart: 'Choose below. Every choice costs a message. Tap a face to hear again what’s wrong, for free.', waTwo: 'Two on one phone', waOne: 'Against the phone', waHow: 'Every tap on your half throws a sticker and pushes the line. A steady rhythm beats speed.', waGuest: 'First to catch {n}’s sticker gets a big push', waSide: 'Which side?', waBot: 'The phone', waWin: 'Winner: {n}', waDraw: 'A draw', waGo: 'Go', cuHow: 'Cut every word from top to bottom, exactly where the group cut it', cuNot: 'A word in a red frame: don’t touch', cuHint: 'A dashed line shows where to cut', cuExact: 'Spot on', cuNear: 'Close', cuFar: 'Not there', cuWas: 'Theirs', cuWhole: 'That one they left whole', cuMiss: 'Got away', cuLives: '{n} left' },
    ar: { gPause: 'توقف', gHow: 'طريقة اللعب', gRetry: 'المحاولة مجددًا', gLevelUp: 'المرحلة التالية', gReal: 'قيل فعلًا', gM: '{n} م', rnTap: 'اللمس قفزة. اضغطوا مطوّلًا أو المسوا مجددًا في الهواء للارتفاع أكثر.', rnLow: 'ما على الأرض: اقفزوا فوقه', rnHigh: 'ما هو معلّق: ابقوا في الأسفل', rnBus: 'حافلة: اهبطوا على السطح ولا تركبوا', rnDist: 'المسافة', rnLeaves: 'ينطلق خلال', rnBatt: 'البطارية', rnOn: 'متابعة الركض', plMsgs: 'رسائل', plGoal: 'الهدف: أربعة باللون الأخضر قبل انتهاء الرسائل', plGoalN: 'الهدف: الجميع باللون الأخضر قبل انتهاء الرسائل', plYes: 'موافقة', plMid: 'تردّد', plNo: 'رفض', plWait: 'لا رد بعد', plStart: 'اختاروا في الأسفل. كل اختيار رسالة. لمس وجه أحدهم يذكّر بما يزعجه، مجانًا.', waTwo: 'اثنان على هاتف واحد', waOne: 'ضد الهاتف', waHow: 'كل لمسة في نصفكم ترمي ملصقًا وتدفع الخط. الإيقاع المنتظم أفضل من السرعة.', waGuest: 'من يمسك ملصق {n} أولًا يحصل على دفعة كبيرة', waSide: 'أي جهة؟', waBot: 'الهاتف', waWin: 'الفوز: {n}', waDraw: 'تعادل', waGo: 'هيا', cuHow: 'اقطعوا كل كلمة من أعلى إلى أسفل، في المكان الذي قطعتها فيه المجموعة', cuNot: 'كلمة بإطار أحمر: لا تلمسوها', cuHint: 'الخط المتقطع يبيّن مكان القطع', cuExact: 'تمامًا', cuNear: 'تقريبًا', cuFar: 'ليس هناك', cuWas: 'عندهم', cuWhole: 'هذه تركوها كاملة', cuMiss: 'أفلتت', cuLives: 'بقي {n}' },
    ru: { gPause: 'Пауза', gHow: 'Как играть', gRetry: 'Ещё попытка', gLevelUp: 'Следующий уровень', gReal: 'Сказано на самом деле', gM: '{n} м', rnTap: 'Касание: прыжок. Удержание или второе касание в воздухе: выше.', rnLow: 'На земле: перепрыгнуть', rnHigh: 'Висит сверху: не прыгать', rnBus: 'Автобус: приземлиться на крышу, не садиться', rnDist: 'Расстояние', rnLeaves: 'Отходит через', rnBatt: 'Батарея', rnOn: 'Бежать дальше', plMsgs: 'Сообщения', plGoal: 'Цель: четыре зелёных, пока не кончились сообщения', plGoalN: 'Цель: все зелёные, пока не кончились сообщения', plYes: 'За', plMid: 'Сомнения', plNo: 'Против', plWait: 'Пока без ответа', plStart: 'Выбирайте внизу. Каждый выбор стоит сообщения. Коснитесь лица, чтобы бесплатно вспомнить, что не так.', waTwo: 'Вдвоём на одном телефоне', waOne: 'Против телефона', waHow: 'Каждое касание на своей половине бросает стикер и двигает линию. Ровный ритм важнее скорости.', waGuest: 'Кто первым поймает стикер {n}, получит большой толчок', waSide: 'За кого?', waBot: 'Телефон', waWin: 'Победа: {n}', waDraw: 'Ничья', waGo: 'Вперёд', cuHow: 'Режьте каждое слово сверху вниз там, где его разрезала группа', cuNot: 'Слово в красной рамке: не трогать', cuHint: 'Пунктир показывает, где резать', cuExact: 'Точно', cuNear: 'Почти', cuFar: 'Не там', cuWas: 'У них', cuWhole: 'Его не резали', cuMiss: 'Упало', cuLives: 'Осталось {n}' },
    es: { gPause: 'En pausa', gHow: 'Cómo se juega', gRetry: 'Otra vez', gLevelUp: 'Siguiente nivel', gReal: 'Dicho de verdad', gM: '{n} m', rnTap: 'Toca para saltar. Mantén, o toca otra vez en el aire, para subir más.', rnLow: 'En el suelo: salta por encima', rnHigh: 'Colgado arriba: quédate abajo', rnBus: 'Un autobús: cae en el techo, no subas', rnDist: 'Distancia', rnLeaves: 'Sale en', rnBatt: 'Batería', rnOn: 'Seguir corriendo', plMsgs: 'Mensajes', plGoal: 'El objetivo: cuatro verdes antes de quedarte sin mensajes', plGoalN: 'El objetivo: todos en verde antes de quedarte sin mensajes', plYes: 'A favor', plMid: 'Con dudas', plNo: 'En contra', plWait: 'Sin respuesta', plStart: 'Elige abajo. Cada elección gasta un mensaje. Toca una cara para recordar gratis qué le molesta.', waTwo: 'Dos en un teléfono', waOne: 'Contra el teléfono', waHow: 'Cada toque en tu mitad lanza un sticker y empuja la línea. El ritmo constante vale más que la velocidad.', waGuest: 'Quien atrape primero el sticker de {n} gana un gran empujón', waSide: '¿De qué lado?', waBot: 'El teléfono', waWin: 'Victoria: {n}', waDraw: 'Empate', waGo: 'Ya', cuHow: 'Corta cada palabra de arriba abajo, justo donde la cortó el grupo', cuNot: 'Palabra con marco rojo: no la toques', cuHint: 'La línea de puntos muestra dónde cortar', cuExact: 'Exacto', cuNear: 'Casi', cuFar: 'Ahí no', cuWas: 'Ellos', cuWhole: 'Esa la dejaron entera', cuMiss: 'Se escapó', cuLives: 'Quedan {n}' },
    fr: { gPause: 'En pause', gHow: 'Comment jouer', gRetry: 'Réessayer', gLevelUp: 'Niveau suivant', gReal: 'Vraiment dit', gM: '{n} m', rnTap: 'Touchez pour sauter. Maintenez, ou touchez encore en l’air, pour aller plus haut.', rnLow: 'Au sol : sautez par-dessus', rnHigh: 'Suspendu : restez en bas', rnBus: 'Un bus : atterrissez sur le toit, ne montez pas', rnDist: 'Distance', rnLeaves: 'Départ dans', rnBatt: 'Batterie', rnOn: 'Continuer à courir', plMsgs: 'Messages', plGoal: 'Le but : quatre verts avant la fin des messages', plGoalN: 'Le but : tout le monde au vert avant la fin des messages', plYes: 'Pour', plMid: 'Hésitation', plNo: 'Contre', plWait: 'Pas de réponse', plStart: 'Choisissez en bas. Chaque choix coûte un message. Touchez un visage pour revoir gratuitement ce qui gêne.', waTwo: 'À deux sur un téléphone', waOne: 'Contre le téléphone', waHow: 'Chaque touche sur votre moitié lance un sticker et pousse la ligne. Un rythme régulier vaut mieux que la vitesse.', waGuest: 'Qui attrape le premier le sticker de {n} gagne une grosse poussée', waSide: 'De quel côté ?', waBot: 'Le téléphone', waWin: 'Victoire : {n}', waDraw: 'Égalité', waGo: 'Partez', cuHow: 'Coupez chaque mot de haut en bas, là où le groupe l’a coupé', cuNot: 'Mot au cadre rouge : n’y touchez pas', cuHint: 'Les pointillés montrent où couper', cuExact: 'Pile', cuNear: 'Presque', cuFar: 'Pas là', cuWas: 'Chez eux', cuWhole: 'Celui-là, ils l’ont laissé entier', cuMiss: 'Échappé', cuLives: 'Reste {n}' },
  };
  for (const l in X2) if (T[l]) Object.assign(T[l], X2[l]);
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clampN = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a), one = (a) => a[Math.floor(Math.random() * a.length)];
  const isRtl = (el) => getComputedStyle(el).direction === 'rtl';
  const skin = () => ({ bg: css('--rp-bg'), card: css('--rp-card'), card2: css('--rp-card2'), ink: css('--rp-label'), ink2: css('--rp-2'), ink3: css('--rp-3'), sep: css('--rp-sep'), fill: css('--rp-fill'), tint: css('--rp-tint'), on: css('--rp-on'), green: css('--rp-green'), red: css('--rp-red') });
  function box(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function film(m, step) {
    let raf, last = 0, off = false, held = false;
    const tick = (now) => { if (off) return; raf = requestAnimationFrame(tick); const dt = Math.min(0.034, Math.max(0, (now - (last || now)) / 1000)); last = now; if (!held && dt) step(dt); };
    const pause = () => {
      if (off || held) return; held = true; const o = document.createElement('div'); o.className = 'pl-ver';
      o.innerHTML = `<div><b>${E(t('gPause'))}</b><p></p><button class="rp-btn" type="button">${E(t('pCont'))}</button></div>`; m.appendChild(o);
      o.querySelector('button').onclick = () => { o.remove(); held = false; last = 0; };
    };
    const hide = () => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange', hide); raf = requestAnimationFrame(tick);
    return { pause, get held() { return held; }, stop() { off = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', hide); } };
  }
  /* the opening: what it is, how it is played, and the buttons */
  function opening(m, g, how, btns) {
    m.innerHTML = `<div class="pl-intro pl-open"><h3>${E(g.title)}</h3><p>${E(g.lead || g.intro || '')}</p><div class="rp-list">${how.filter(Boolean).map((h) => `<div class="rp-row static">${h[0] ? `<span class="pl-key">${h[0]}</span>` : ''}<span class="tx"><b dir="auto">${E(h[1])}</b></span></div>`).join('')}</div>${btns.map((b, i) => `<button class="${b.second ? 'rp-btn2' : 'rp-btn'}" type="button" data-n="${i}">${E(b.label)}</button>`).join('')}</div>`;
    m.scrollTop = 0; m.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => btns[+b.dataset.n].go());
  }
  const quoted = (q) => (q && q.text ? `<blockquote class="pl-q" dir="auto">${E(q.text)}${q.by ? `<cite>${E(q.by)}</cite>` : ''}</blockquote>` : '');
  /* draws an emoji, or a short word on a small sign */
  function thing(c, s, x, y, size, k) {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (/\p{Extended_Pictographic}/u.test(s)) { c.fillStyle = '#000'; c.font = `${size}px ${FONT}`; c.fillText(s, x, y + size * 0.06); return size; }
    c.font = `700 17px ${FONT}`; const w = Math.max(40, c.measureText(s).width + 20); box(c, x - w / 2, y - 16, w, 32, 8); c.fillStyle = k.ink; c.fill(); c.fillStyle = k.card; c.fillText(s, x, y + 1); return w;
  }

  /* ---------- the runner: one thumb, a train that leaves, a phone that is dying ---------- */
  const PXM = 18, RUNX = 92;
  function run(m, g, pic) {
    const sw = (p) => `<svg viewBox="0 0 40 28" aria-hidden="true">${p}</svg>`;
    opening(m, g, [
      [sw('<path d="M6 24q14-30 28 0" fill="none" stroke="var(--rp-tint)" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="20" cy="9" r="5" fill="var(--rp-tint)"/>'), t('rnTap')],
      [sw('<path d="M2 25h36" stroke="var(--rp-3)" stroke-width="2"/><rect x="13" y="11" width="14" height="14" rx="3" fill="var(--rp-label)"/>'), t('rnLow')],
      [sw('<path d="M14 0v7M26 0v7M2 27h36" stroke="var(--rp-3)" stroke-width="2"/><rect x="7" y="6" width="26" height="10" rx="3" fill="var(--rp-label)"/>'), t('rnHigh')],
      g.bus && [sw('<path d="M2 26h36" stroke="var(--rp-3)" stroke-width="2"/><rect x="4" y="8" width="32" height="15" rx="4" fill="#F2A900"/><path d="M8 12h24v5H8z" fill="#fff"/><circle cx="12" cy="24" r="3" fill="var(--rp-label)"/><circle cx="28" cy="24" r="3" fill="var(--rp-label)"/>'), t('rnBus')],
    ], [{ label: t('pStart'), go: () => race(m, g, pic, false) }]);
    if (g.hud && g.hud.bus && g.bus) m.querySelectorAll('.rp-row b')[3].textContent = g.hud.bus;
    m._stop = () => {};
  }
  function race(m, g, pic, endless) {
    const D = (g.goal || 1000), things = arr(g.things), low = things.filter((o) => o.kind === 'low'), high = things.filter((o) => o.kind === 'high'), pick = things.filter((o) => o.kind === 'pick'), power = pick.filter((o) => o.charge), sweets = pick.filter((o) => !o.charge);
    m.innerHTML = `<div class="pl-run"><div class="pl-hud"><div><small>${E(t('rnDist'))}</small><b class="n" data-d>0</b></div><div class="ctr ${endless ? 'hide' : ''}"><small>${E(S(g.hud && g.hud.left) || t('rnLeaves'))}</small><b class="n" data-c></b></div><div class="end"><small>${E(S(g.hud && g.hud.meter) || t('rnBatt'))}</small><b class="n pl-batt"><u><i></i></u><span data-b></span></b></div></div><div class="pl-road ${endless ? 'hide' : ''}"><i></i></div><div class="pl-board"><canvas></canvas><div class="pl-say" aria-live="polite"></div></div></div>`;
    const bx = m.querySelector('.pl-board'), cv = bx.querySelector('canvas'), sayEl = m.querySelector('.pl-say'), road = m.querySelector('.pl-road i');
    const W = 400, bw = Math.min(bx.clientWidth || 358, 560), k = bw / W, H = Math.round(clampN((m.clientHeight - 104) / k, 380, 820)), GY = Math.round(H * 0.74), dpr = Math.min(3, devicePixelRatio || 1), rtl = isRtl(m), quiet = calm();
    cv.width = W * k * dpr; cv.height = H * k * dpr; cv.style.width = bw + 'px'; cv.style.height = H * k + 'px';
    const c = cv.getContext('2d'), sx = (x) => (rtl ? W - x : x), head = pic(g.hero);
    let K = skin(), kT = 0;
    const G = { d: endless ? D * PXM : 0, v: 250, slow: 1, h: 0, vy: 0, on: true, jumps: 0, hold: false, holdT: 0, coy: 0, buf: 0, batt: endless ? 40 : (g.start || 29), left: g.time || 62, objs: [], bits: [], phase: 'go', t: 0, run: 0, sq: 0, safe: 0, shake: 0, next: 0, nextBus: 0, nextPow: 0, seen: 0, hits: 0 };
    G.next = G.d + 620; G.nextBus = G.d + 290 * PXM; G.nextPow = G.d + 110 * PXM;
    /* real lines, one at a time */
    const talk = []; let talkT = 0;
    const told = new Set(), say = (q, now) => { if (!q || !q.text || told.has(q.text)) return; told.add(q.text); if (now) { talk.length = 0; talkT = 0; } if (talk.length < 3) talk.push(q); };
    const story = arr(g.lines).filter((q) => (endless ? q.at >= D : q.at < D)).sort((a, b) => a.at - b.at), bat = endless ? [] : arr(g.battery).map((q) => ({ ...q }));
    const puff = (n, x, h, col, s) => { if (quiet) n = Math.min(n, 2); for (let i = 0; i < n; i++) G.bits.push({ x, h, vx: rnd(-1, 1) * s, vh: rnd(0.1, 1) * s, r: rnd(2, 4.5), t: rnd(0.3, 0.6), c: col }); };
    const deck = (list) => { let a = []; return () => { if (!a.length) a = shuffle(list); return a.pop(); }; };
    const nLow = deck(low), nHigh = deck(high), nSweet = deck(sweets), nPow = deck(power);
    const add = (o, kind, x, h) => { G.objs.push({ o, kind, x, w: kind === 'bus' ? 128 : kind === 'high' ? 74 : 32, h0: kind === 'high' ? 70 : kind === 'pick' ? h : 0, h1: kind === 'high' ? 104 : kind === 'bus' ? 62 : kind === 'pick' ? h + 32 : 32 }); };
    function spawn() {
      const edge = G.d + W - RUNX + 90; if (!endless && G.next > D * PXM - 320) return;
      while (G.next < edge) {
        const x = G.next, sec = Math.max(300, G.v), m0 = (x / PXM), lv = endless ? 1 : m0 / D; let gap = sec * rnd(1.0, 1.45);
        if (g.bus && x > G.nextBus) { add(g.bus, 'bus', x); gap += 150; G.nextBus = x + rnd(230, 330) * PXM; if (sweets.length && Math.random() < 0.6) add(nSweet(), 'pick', x + 48, 84); }
        else if (power.length && x > G.nextPow) { add(nPow(), 'pick', x, rnd(0, 1) < 0.5 ? 8 : 78); gap *= 0.72; G.nextPow = x + rnd(150, 210) * PXM; }
        else {
          const r = Math.random();
          if (high.length && r < 0.26) { add(nHigh(), 'high', x); gap *= 1.05; if (sweets.length && Math.random() < 0.5) add(nSweet(), 'pick', x + 21, 8); }
          else if (r < 0.26 + lv * 0.26) { add(nLow(), 'low', x); add(nLow(), 'low', x + 44); gap += 70; }
          else { add(nLow(), 'low', x); if (sweets.length && Math.random() < 0.35) add(nSweet(), 'pick', x, 92); }
        }
        G.next = x + gap;
      }
    }
    const press = (e) => { if (e) e.preventDefault(); if (G.phase !== 'go') return; G.buf = 0.13; G.hold = true; };
    const free = () => { G.hold = false; };
    cv.addEventListener('pointerdown', press); addEventListener('pointerup', free); addEventListener('pointercancel', free);
    const kd = (e) => { if ((e.key === ' ' || e.key === 'ArrowUp') && !loop.held) { if (!e.repeat) press(e); else e.preventDefault(); } }, ku = (e) => { if (e.key === ' ' || e.key === 'ArrowUp') free(); };
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    const jump = (v) => { G.vy = v; G.on = false; G.coy = 0; G.buf = 0; G.holdT = 0.24; G.jumps++; G.sq = -0.22; buzz(6); puff(5, G.d, G.h, K.ink3, 60); };
    function hit(o) {
      o.hit = true; G.hits++; G.slow = 0.42; G.safe = 1.1; G.shake = quiet ? 0 : 0.28; G.batt -= endless ? 6 : 2; G.sq = 0.3; buzz([28, 30, 28]); puff(10, G.d + 16, 24, K.ink2, 150); say(o.o.line && { text: o.o.line, by: o.o.by }, true);
    }
    const end = (how) => { G.phase = how; G.t = 0; G.hold = false; };
    function step(dt) {
      if ((kT += dt) > 1) { kT = 0; K = skin(); }
      G.t += dt; G.safe = Math.max(0, G.safe - dt); G.shake = Math.max(0, G.shake - dt); G.sq *= Math.exp(-dt * 11); G.buf = Math.max(0, G.buf - dt);
      const metres = G.d / PXM, base = endless ? clampN(380 + (metres - D) * 0.05, 380, 480) : 250 + 165 * Math.min(1, metres / D);
      G.slow = Math.min(1, G.slow + dt * 0.62); let v = base * G.slow;
      if (G.phase === 'ride') { v = -(g.bus.back || 60) * PXM / 1.3; if (G.t > 1.3) { G.phase = 'go'; G.safe = 1.4; G.slow = 0.7; G.next = Math.max(G.d + 420, G.d + 1); G.objs = []; G.h = 62; G.on = false; G.jumps = 1; } }
      if (G.phase === 'late' || G.phase === 'flat') v = base * Math.max(0, 1 - G.t * 1.6);
      if (G.phase === 'in') v = G.d < D * PXM + 150 ? 330 : 0;
      G.v = Math.abs(v); G.d = Math.max(0, G.d + v * dt); G.run += G.v * dt * 0.045;
      /* up and down */
      if (G.phase !== 'ride') {
        let floor = 0; for (const o of G.objs) if (o.kind === 'bus' && !o.hit && Math.abs(o.x - G.d) < o.w / 2 + 8 && G.h >= o.h1 - 14) floor = o.h1;
        if (G.on && G.h > floor + 1) { G.on = false; G.coy = 0.1; if (!G.jumps) G.jumps = 0; }
        G.coy = Math.max(0, G.coy - dt);
        if (G.buf > 0) { if (G.on || G.coy > 0) { G.jumps = 0; jump(640); } else if (G.jumps < 2 && !(G.vy < 0 && G.h - floor < 16)) { G.jumps = 1; jump(590); } }
        if (!G.on) {
          const soft = G.hold && G.vy > 0 && G.holdT > 0; if (soft) G.holdT -= dt;
          G.vy -= (soft ? 900 : G.vy > 0 ? 2350 : 2750) * dt; G.h += G.vy * dt;
          if (G.h <= floor && G.vy <= 0) { G.h = floor; G.on = true; G.sq = clampN(-G.vy / 2600, 0.1, 0.32); G.vy = 0; G.jumps = 0; puff(4, G.d, floor, K.ink3, 70); }
        }
      }
      if (G.phase === 'go') {
        spawn(); G.batt -= dt * (endless ? 0.9 : 0.36); if (!endless) G.left -= dt;
        for (const o of G.objs) {
          if (o.hit) continue; const dx = Math.abs(o.x - G.d), lo = G.h + 4, hi = G.h + 48;
          if (o.kind === 'pick') { if (dx < 32 && hi > o.h0 - 6 && lo < o.h1 + 6) { o.hit = o.gone = true; buzz(10); puff(8, o.x, o.h0 + 16, o.o.charge ? K.green : K.tint, 120); if (o.o.charge) G.batt = Math.min(100, G.batt + o.o.charge); else { G.slow = Math.max(G.slow, 1); if (!endless) G.left += o.o.sec || 0.5; else G.batt += 1; } say(o.o.line && { text: o.o.line, by: o.o.by }); } continue; }
          if (G.safe) continue;
          if (o.kind === 'bus') { if (dx < o.w / 2 && G.h < o.h1 - 14) { o.hit = true; G.phase = 'ride'; G.t = 0; G.h = 0; G.on = true; buzz([30, 40, 60]); say(g.bus.line && { text: g.bus.line, by: g.bus.by }, true); } continue; }
          if (dx < o.w / 2 + 3 && hi > o.h0 + 6 && lo < o.h1 - 7) hit(o);
        }
        G.objs = G.objs.filter((o) => o.x > G.d - 260 && !(o.gone));
        while (story.length && metres >= story[0].at) say(story.shift());
        const lvl = Math.ceil(G.batt); for (const q of bat) if (!q.done && lvl <= q.at) { q.done = true; say(q); }
        if (G.batt <= 0) { G.batt = 0; end('flat'); } else if (!endless && metres >= D) end('in'); else if (!endless && G.left <= 0) { G.left = 0; end('late'); buzz([60, 60, 60]); }
      } else if (G.phase === 'in' && G.t > 3.7) return fin();
      else if (G.phase === 'late' && G.t > 2.4) return fin();
      else if (G.phase === 'flat' && G.t > 1.7) return fin();
      for (const b of G.bits) { b.t -= dt; b.x += b.vx * dt; b.h += b.vh * dt; b.vh -= 420 * dt; } G.bits = G.bits.filter((b) => b.t > 0);
      talkT -= dt; if (talkT <= 0) { const q = talk.shift(); if (q) { sayEl.innerHTML = `<div dir="auto"><p>${E(q.text)}</p>${q.by ? `<small>${E(q.by)}</small>` : ''}</div>`; talkT = clampN(1.2 + q.text.length * 0.04, 1.8, 3.2); } else if (sayEl.innerHTML && talkT < -0.25) sayEl.innerHTML = ''; }
      draw(); hud();
    }
    let hd = '';
    function hud() {
      const mm = Math.floor(G.d / PXM), s = `${mm}|${Math.ceil(G.left)}|${Math.ceil(G.batt)}`; if (s === hd) return; hd = s;
      m.querySelector('[data-d]').textContent = endless ? mm.toLocaleString() : `${Math.min(mm, D).toLocaleString()}/${D.toLocaleString()}`; const q = m.querySelector('[data-c]'); q.textContent = clock(Math.max(0, Math.ceil(G.left))); q.classList.toggle('bad', G.left < 10);
      const p = m.querySelector('.pl-batt'); p.querySelector('span').textContent = Math.ceil(G.batt) + '%'; p.querySelector('i').style.width = clampN(G.batt, 4, 100) + '%'; p.classList.toggle('bad', G.batt <= 10); p.classList.toggle('full', G.batt > 30);
      road.style.width = clampN(mm / D * 100, 0, 100) + '%';
    }
    function limb(x, y, a, b, l1, l2, w, col) { const kx = x + Math.sin(a) * l1, ky = y + Math.cos(a) * l1, ex = kx + Math.sin(a + b) * l2, ey = ky + Math.cos(a + b) * l2; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(kx, ky); c.lineTo(ex, ey); c.stroke(); return [ex, ey]; }
    function man(x, y) {
      c.save(); c.translate(sx(x), y); c.scale(rtl ? -1 : 1, 1); c.scale(1 + G.sq * 0.7, 1 - G.sq); c.lineCap = c.lineJoin = 'round';
      const p = G.run, air = !G.on, still = G.v < 20, A = still ? 0 : 1, leg = (s) => (air ? [s > 0 ? 0.95 : -0.5, s > 0 ? -1.1 : -0.9] : [Math.sin(p + (s > 0 ? 0 : Math.PI)) * 0.85 * A, -Math.max(0.12, Math.cos(p + (s > 0 ? 0 : Math.PI)) * 1.25) * A]), dark = '#4A6FA5', skinC = '#E3B08A', far = '#39577F';
      const [a1, b1] = leg(-1), [a2, b2] = leg(1), bob = air || still ? 0 : Math.abs(Math.cos(p)) * 2.5; c.translate(0, -bob); c.rotate(air ? 0.06 : 0.13 * A);
      const f1 = limb(-1, -21, a1, b1, 11, 11, 6.5, far); c.fillStyle = '#8E8E93'; c.beginPath(); c.ellipse(f1[0] + 2.5, f1[1], 5, 3, 0, 0, 7); c.fill();
      limb(0, -37, -a1 * 0.9, 1.1, 8, 8, 5, '#A80D3F');
      box(c, -14, -40, 10, 17, 4); c.fillStyle = '#5B7F4B'; c.fill();
      c.strokeStyle = '#C9104A'; c.lineWidth = 13; c.beginPath(); c.moveTo(0, -25); c.lineTo(1, -35); c.stroke();
      const f2 = limb(1, -21, a2, b2, 11, 11, 7, dark); c.fillStyle = '#fff'; c.strokeStyle = dark; c.lineWidth = 1; c.beginPath(); c.ellipse(f2[0] + 2.5, f2[1], 5.5, 3.2, 0, 0, 7); c.fill(); c.stroke();
      const hnd = limb(1, -36, -a2 * 0.9, 1.15, 8, 8, 5.5, '#DE2A62'); c.fillStyle = skinC; c.beginPath(); c.arc(hnd[0], hnd[1], 3, 0, 7); c.fill();
      if (head) { c.save(); c.translate(3, -52); c.scale(rtl ? -1 : 1, 1); c.beginPath(); c.arc(0, 0, 13, 0, 7); c.clip(); const q = Math.max(26 / head.naturalWidth, 26 / head.naturalHeight); c.drawImage(head, -head.naturalWidth * q / 2, -head.naturalHeight * q / 2, head.naturalWidth * q, head.naturalHeight * q); c.restore(); }
      else { c.fillStyle = skinC; c.beginPath(); c.arc(3, -50, 9.5, 0, 7); c.fill(); c.fillStyle = '#2B2321'; c.beginPath(); c.arc(2, -52, 9.8, Math.PI * 0.86, Math.PI * 1.93); c.quadraticCurveTo(5, -52, -3, -51); c.closePath(); c.fill(); c.beginPath(); c.arc(8.5, -50, 1.3, 0, 7); c.fill(); }
      c.restore();
    }
    function bus(x, o) {
      const X = sx(x); c.fillStyle = '#F2A900'; box(c, X - 64, GY - 62, 128, 52, 9); c.fill(); c.fillStyle = '#FFF6DF'; for (let i = 0; i < 4; i++) { box(c, X - 56 + i * 28, GY - 52, 23, 17, 3); c.fill(); }
      c.fillStyle = '#1C1C1E'; for (const q of [-38, 38]) { c.beginPath(); c.arc(X + q, GY - 10, 10, 0, 7); c.fill(); } c.fillStyle = '#AEAEB2'; for (const q of [-38, 38]) { c.beginPath(); c.arc(X + q, GY - 10, 4, 0, 7); c.fill(); }
      c.fillStyle = '#1C1C1E'; c.font = `700 14px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(S(o.e || ''), X, GY - 24, 118);
    }
    function train(x, open) {
      c.save(); for (let i = 0; i < 3; i++) {
        const X = sx(x + i * 246); c.fillStyle = '#1F62C4'; box(c, X - 120, GY - 108, 240, 98, 14); c.fill(); c.fillStyle = '#F2F2F7'; c.fillRect(X - 120, GY - 36, 240, 7);
        c.fillStyle = '#DCEBF5'; for (const w of [-114, -80, 50, 84]) { box(c, X + w, GY - 92, 30, 34, 5); c.fill(); }
        const gap = i ? 0 : open * 19; c.fillStyle = '#14325F'; c.fillRect(X - 20, GY - 94, 40, 82); c.fillStyle = '#E9EEF5'; c.fillRect(X - 20 - gap, GY - 94, 20, 82); c.fillRect(X + gap, GY - 94, 20, 82);
        c.fillStyle = '#1C1C1E'; for (const w of [-84, -52, 52, 84]) { c.beginPath(); c.arc(X + w, GY - 7, 8, 0, 7); c.fill(); }
      } c.restore();
    }
    /* the other goal: a small room with one door, free or taken */
    function room(x, open, taken) {
      const X = sx(x); c.fillStyle = '#1F62C4'; box(c, X - 62, GY - 124, 124, 124, 10); c.fill(); c.fillStyle = '#F2F2F7'; box(c, X - 24, GY - 90, 48, 90, 4); c.fill();
      if (!taken) { c.fillStyle = '#FFE9A8'; c.fillRect(X - 20, GY - 86, 40, 86); c.fillStyle = '#FFFFFF'; box(c, X - 9, GY - 40, 18, 18, 3); c.fill(); box(c, X - 13, GY - 24, 26, 12, 6); c.fill(); c.fillRect(X - 6, GY - 13, 12, 13); }
      c.fillStyle = '#DCEBF5'; const w = taken ? 40 : 40 * (1 - open * 0.82); c.fillRect(X - 20, GY - 86, w, 86); c.fillStyle = '#1C1C1E'; if (w > 12) { c.beginPath(); c.arc(X - 20 + w - 7, GY - 42, 3, 0, 7); c.fill(); }
      c.fillStyle = taken ? '#D70015' : '#248A3D'; box(c, X - 22, GY - 116, 44, 20, 5); c.fill(); c.fillStyle = '#fff'; c.font = `700 13px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(S(taken ? g.goalTaken || '✕' : g.goalSign || 'WC'), X, GY - 105, 40);
    }
    const isRoom = g.goalArt === 'room';
    const tall = clampN((GY - 250) / 260, 0.5, 1.25), sky = Array.from({ length: 14 }, (_, i) => [i * 68, 40 + ((i * 53) % 88) * tall, 46 + ((i * 29) % 18)]), far = Array.from({ length: 12 }, (_, i) => [i * 80, (110 + ((i * 67) % 130)) * tall, 54 + ((i * 31) % 22)]);
    function draw() {
      c.setTransform(k * dpr, 0, 0, k * dpr, 0, 0); c.clearRect(0, 0, W, H); if (G.shake) c.translate(rnd(-4, 4) * G.shake * 3, rnd(-3, 3) * G.shake * 3);
      c.fillStyle = '#FFCC00'; c.globalAlpha = 0.9; c.beginPath(); c.arc(sx(W * 0.76), GY - 250 * tall - 30, 30, 0, 7); c.fill();
      for (const [list, span, sp, al] of [[far, 960, 0.07, 0.45], [sky, 952, 0.16, 1]]) { c.fillStyle = K.fill; c.globalAlpha = al; for (const [x, h, w] of list) { const X = ((x - G.d * sp) % span + span) % span - 80; c.fillRect(rtl ? W - X - w : X, GY - h, w, h); } } c.globalAlpha = 1;
      c.strokeStyle = K.ink3; c.lineWidth = 2; for (let i = 0; i < 4; i++) { const X = ((i * 190 - G.d * 0.5) % 760 + 760) % 760 - 60, q = sx(X); c.beginPath(); c.moveTo(q, GY); c.lineTo(q, GY - 118); c.stroke(); c.beginPath(); c.moveTo(q - 14, GY - 118); c.lineTo(q + 14, GY - 118); c.stroke(); }
      c.fillStyle = K.card; c.fillRect(-10, GY, W + 20, H - GY + 10); c.fillStyle = K.fill; c.fillRect(-10, GY, W + 20, H - GY + 10); c.fillStyle = K.ink3; c.fillRect(-10, GY, W + 20, 2);
      c.font = `600 13px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = K.ink2;
      for (let q = Math.floor((G.d - 120) / (50 * PXM)); q * 50 * PXM < G.d + W; q++) { const X = sx(RUNX + q * 50 * PXM - G.d); if (q > 0 && (endless || q * 50 <= D)) { c.fillText(t('gM', { n: (q * 50).toLocaleString() }), X, GY + 40); c.fillRect(X - 1, GY + 10, 2, 12); } }
      c.fillStyle = K.sep; for (let i = -1; i < 9; i++) { const X = i * 56 - (G.d % 56); c.fillRect(rtl ? W - X - 26 : X, GY + 66, 26, 3); }
      const tr = D * PXM + 150; if (!endless && G.phase !== 'late' && G.d > tr - W - 200) { const wait = G.d >= tr - 1, T0 = G.phase === 'in' ? G.t : 0, at = G.inAt || (wait && (G.inAt = T0)), since = wait ? T0 - at : 0; G.aboard = wait; const go = Math.max(0, since - 1); if (isRoom) room(RUNX + tr - G.d, wait ? 1 - clampN((since - 0.25) * 2.4, 0, 1) : 1, wait && since > 0.7); else train(RUNX + tr - G.d + go * go * 260, wait ? 1 - clampN(since * 2.4, 0, 1) : 1); }
      if (G.phase === 'late') isRoom ? room(280, 0, true) : train(60 + Math.pow(Math.max(0, G.t), 2) * 150 + 90, 0);
      for (const o of G.objs) {
        const x = RUNX + o.x - G.d; if (x < -120 || x > W + 120) continue;
        if (o.kind === 'bus') { bus(x, o.o); continue; }
        if (o.hit) c.globalAlpha = 0.35;
        if (o.kind === 'high') { const X = sx(x); c.strokeStyle = K.ink3; c.lineWidth = 1.5; c.beginPath(); c.moveTo(X - 24, 0); c.lineTo(X - 24, GY - 103); c.moveTo(X + 24, 0); c.lineTo(X + 24, GY - 103); c.stroke(); box(c, X - 37, GY - 104, 74, 34, 7); c.fillStyle = '#1C1C1E'; c.fill(); c.strokeStyle = K.sep; c.lineWidth = 1; c.stroke(); c.fillStyle = '#FFCC00'; c.font = `700 ${/\p{Extended_Pictographic}/u.test(o.o.e) ? 24 : 18}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(S(o.o.e), X, GY - 86, 66); }
        else if (o.kind === 'pick') { const X = sx(x), y = GY - o.h0 - 16 - (quiet ? 0 : Math.sin(G.run * 0.4 + o.x) * 3); c.fillStyle = o.o.charge ? K.green : K.tint; c.beginPath(); c.arc(X, y, 18, 0, 7); c.fill(); c.fillStyle = K.card; c.beginPath(); c.arc(X, y, 15.5, 0, 7); c.fill(); if (o.o.charge && !o.o.plain) { c.fillStyle = K.green; c.beginPath(); c.moveTo(X + 3, y - 10); c.lineTo(X - 6, y + 2); c.lineTo(X - 0.5, y + 2); c.lineTo(X - 3, y + 10); c.lineTo(X + 6, y - 2); c.lineTo(X + 0.5, y - 2); c.closePath(); c.fill(); } else thing(c, S(o.o.e), X, y, 19, K); }
        else thing(c, S(o.o.e), sx(x), GY - 16, 36, K);
        c.globalAlpha = 1;
      }
      for (const b of G.bits) { c.globalAlpha = Math.min(1, b.t * 3); c.fillStyle = b.c; c.beginPath(); c.arc(sx(RUNX + b.x - G.d), GY - b.h, b.r, 0, 7); c.fill(); } c.globalAlpha = 1;
      if (G.phase === 'ride') { bus(RUNX, g.bus); } else if (!G.aboard) { c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.ellipse(sx(RUNX), GY + 4, clampN(17 - G.h * 0.06, 7, 17), 3, 0, 0, 7); c.fill(); if (!(G.safe && Math.floor(G.safe * 12) % 2 && !quiet)) man(RUNX, GY - G.h); }
    }
    const loop = film(m, step);
    const stop = () => { loop.stop(); removeEventListener('pointerup', free); removeEventListener('pointercancel', free); removeEventListener('keydown', kd); removeEventListener('keyup', ku); };
    function fin() {
      stop(); const mm = Math.floor(G.d / PXM), won = G.phase === 'in', r = won ? g.win : endless ? tier(g.ends, mm) : G.phase === 'flat' ? g.flat : g.late, score = won ? D : Math.min(mm, endless ? mm : D - 1);
      const o = r && r.title ? r : tier(g.ends, mm);
      ending(m, g, { score, big: won ? '0:01' : score.toLocaleString(), title: o.title, text: o.text, extra: quoted(o.quote) + (won ? `<button class="rp-btn" data-on type="button">${E(t('rnOn'))}</button>` : ''), share: `${g.title}: ${t('gM', { n: score.toLocaleString() })}. ${o.title}`, again: () => race(m, g, pic, endless) });
      const on = m.querySelector('[data-on]'); if (on) { on.onclick = () => race(m, g, pic, true); const a = m.querySelector('[data-a]'); a.className = 'rp-btn2'; a.onclick = () => race(m, g, pic, false); on.parentNode.insertBefore(on, a); on.focus({ preventScroll: true }); }
      m._stop = () => {};
    }
    m._stop = stop; m._run = G; draw(); hud();
  }

  /* ---------- the plan: everyone has conditions nobody says out loud, and the messages run out ---------- */
  /* a rule is broken when one of its patterns fits. A pattern is {slot: 'a|b+!c'}: a, or b without c. Tags come from the chosen option; its own key is a tag too. */
  const PLAN = {
    fits(word, tags) { return S(word).split('|').some((alt) => alt.split('+').every((w) => (w[0] === '!' ? !tags.includes(w.slice(1)) : tags.includes(w)))); },
    hit(rule, pick) { return arr(rule.bad).some((p) => { const ks = Object.keys(p); return ks.length && pick[ks[0]] && ks.every((q) => PLAN.fits(p[q], pick[q] ? [pick[q].k, ...arr(pick[q].tags)] : [])); }); },
    level(g, i) { const l = g.levels[i]; return { ...l, slots: arr(g.slots).concat(arr(l.extra)).map((s) => (l.slots && l.slots[s.k] ? { ...s, opts: l.slots[s.k] } : s)), people: arr(g.people).map((p) => ({ ...p, rules: arr(p.rules).filter((r) => (!r.from || i + 1 >= r.from) && !arr(r.not).includes(i + 1)).concat(arr(l.rules).filter((r) => r.who === p.name)) })) }; },
    mood(p, pick) { const b = p.rules.filter((r) => PLAN.hit(r, pick)); return { b, s: !Object.values(pick).some(Boolean) ? 'wait' : !b.length ? 'yes' : b.length > 1 || b[0].hard ? 'no' : 'mid' }; },
    won(l, pick) { return l.slots.every((s) => pick[s.k]) && l.people.every((p) => PLAN.mood(p, pick).s === 'yes'); },
    solve(l) { const out = []; (function go(i, pick) { if (i === l.slots.length) { if (PLAN.won(l, pick)) out.push(Object.fromEntries(Object.entries(pick).map(([a, b]) => [a, b.k]))); return; } for (const o of l.slots[i].opts) go(i + 1, { ...pick, [l.slots[i].k]: o }); })(0, {}); return out; },
  };
  const MOOD = { wait: '<circle cx="8" cy="8" r="1.3"/><circle cx="3.5" cy="8" r="1.3"/><circle cx="12.5" cy="8" r="1.3"/>', yes: '<path d="M3.5 8.500l3 3 6-7" class="l"/>', mid: '<path d="M3 9c1.7-2.6 3.3-2.6 5-1s3.3 1.6 5-1" class="l"/>', no: '<path d="M4 4l8 8M12 4l-8 8" class="l"/>' };
  function plan(m, g, pic) {
    const levels = arr(g.levels); let at = 0, points = 0, stars = 0, timers = [], dead = false;
    const later = (f, ms) => timers.push(setTimeout(() => { if (!dead) f(); }, ms));
    const face = (n) => { const im = pic(n); return im ? `<img class="rp-av" src="${im.src}" alt="">` : `<span class="rp-av" aria-hidden="true">${E(PReport.mono(n))}</span>`; };
    function intro() {
      const l = levels[at];
      m.innerHTML = `<div class="pl-intro pl-open"><p class="pl-eye">${E(t('level', { n: at + 1 }))}/${levels.length}</p><h3>${E(l.title)}</h3><p>${E(l.text)}</p><p class="pl-goal" dir="auto">${E(t(arr(g.people).length === 4 ? 'plGoal' : 'plGoalN'))}</p><button class="rp-btn" type="button">${E(t('pStart'))}</button></div>`;
      m.scrollTop = 0; m.querySelector('button').onclick = play;
    }
    function play() {
      const l = PLAN.level(g, at), pick = {}, total = l.msgs || 9; let left = total, slot = 0, over = false, mood = Object.fromEntries(l.people.map((p) => [p.name, { s: 'wait', b: [] }])), yesN = {};
      m.innerHTML = `<div class="pl-plan"><div class="pl-hud"><div><small>${E(t('level', { n: at + 1 }))}</small><h4>${E(l.title)}</h4></div><div class="end"><small>${E(t('plMsgs'))}</small><b class="n" data-l>${left}</b></div></div>
        <div class="pl-crew">${l.people.map((p, i) => `<button type="button" data-p="${i}" data-s="wait">${face(p.name)}<i><svg viewBox="0 0 16 16" aria-hidden="true">${MOOD.wait}</svg></i><b>${E(p.name)}</b><span class="sr"></span></button>`).join('')}</div>
        <div class="pl-talk" role="log" aria-live="polite"><p class="pl-hint" dir="auto">${E(t('plStart'))}</p></div>
        <div class="pl-slots" role="tablist">${l.slots.map((s, i) => `<button type="button" role="tab" data-i="${i}"><small>${E(s.label)}</small><b>·</b></button>`).join('')}</div><div class="pl-chips"></div></div>`;
      const log = m.querySelector('.pl-talk'), chips = m.querySelector('.pl-chips'), tabs = [...m.querySelectorAll('.pl-slots button')];
      const bubble = (who, text, mine, real, cls) => { log.querySelector('.pl-hint')?.remove(); const d = document.createElement('div'); d.className = `pl-b ${mine ? 'me' : ''} ${cls || ''}`; d.innerHTML = `${who ? `<small>${E(who)}${real ? `<em>${E(t('gReal'))}</em>` : ''}</small>` : ''}<p dir="auto">${E(text)}</p>`; log.appendChild(d); log.scrollTo({ top: 1e6, behavior: calm() ? 'auto' : 'smooth' }); };
      const show = (i) => {
        slot = i; const s = l.slots[i]; tabs.forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
        chips.innerHTML = s.opts.map((o, j) => `<button type="button" data-j="${j}" aria-pressed="${pick[s.k] === o}">${E(o.t)}</button>`).join('');
        chips.querySelectorAll('button').forEach((b) => b.onclick = () => choose(s, s.opts[+b.dataset.j]));
      };
      const paint = () => {
        l.people.forEach((p, i) => { const e = m.querySelector(`[data-p="${i}"]`), s = mood[p.name].s; if (e.dataset.s !== s) { e.dataset.s = s; e.querySelector('svg').innerHTML = MOOD[s]; } e.querySelector('.sr').textContent = t({ wait: 'plWait', yes: 'plYes', mid: 'plMid', no: 'plNo' }[s]); });
        tabs.forEach((b, i) => { const o = pick[l.slots[i].k]; b.querySelector('b').textContent = o ? o.s || o.t : '·'; b.classList.toggle('set', !!o); }); const L = m.querySelector('[data-l]'); L.textContent = left; L.classList.toggle('bad', left <= 2);
      };
      function choose(s, o) {
        if (over || pick[s.k] === o) return; pick[s.k] = o; left--; buzz(8);
        timers.forEach(clearTimeout); timers = []; log.querySelectorAll('.type').forEach((e) => e.remove()); flush();
        bubble('', o.say || o.t, true);
        const was = mood; mood = Object.fromEntries(l.people.map((p) => [p.name, PLAN.mood(p, pick)]));
        /* first whoever just got a reason to complain, then whoever was won over */
        const out = []; for (const p of l.people) { const now = mood[p.name], old = was[p.name], fresh = now.b.filter((r) => !old.b.includes(r)); if (fresh.length) out.push([p, fresh[0], 0]); else if (now.b.length && old.b.length > now.b.length) out.push([p, now.b[0], 1]); else if (!now.b.length && old.b.length) { const y = arr(p.yes), n = yesN[p.name] = (yesN[p.name] ?? -1) + 1; if (y.length) out.push([p, y[n % y.length], 2]); } }
        out.sort((a, b) => a[2] - b[2]); show(slot); paint();
        pending = out.slice(0, 3).map(([p, r]) => () => bubble(p.name, r.say, false, r.real)); pending.forEach((f, i) => later(() => { if (pending[0]) pending.shift()(); }, 320 + i * 520));
        const win = PLAN.won(l, pick), wait = 320 + Math.min(3, out.length) * 520;
        if (win) { over = true; lock(); later(() => { arr(g.win).forEach((q, i) => later(() => bubble(q.by, q.text, false, q.real), i * 600)); buzz([20, 40, 20]); later(() => finish(true), 700 + arr(g.win).length * 600); }, wait); return; }
        if (left <= 0) { over = true; lock(); later(() => { bubble(g.quit.by, g.quit.text, false, g.quit.real, 'quit'); buzz(70); later(() => finish(false), 900); }, wait + 200); return; }
        const nx = l.slots.findIndex((q) => !pick[q.k]); if (nx >= 0) later(() => show(nx), 260);
      }
      let pending = []; const flush = () => { pending.forEach((f) => f()); pending = []; };
      const lock = () => m.querySelectorAll('.pl-slots button,.pl-chips button').forEach((b) => { b.disabled = true; });
      function finish(ok) {
        flush(); const foot = document.createElement('div'); foot.className = 'pl-foot';
        if (ok) { points += 100 + left * 20; stars++; }
        foot.innerHTML = `<p>${E(ok ? l.done : g.quit.after)}</p><button class="rp-btn" type="button">${E(ok ? (at < levels.length - 1 ? t('gLevelUp') : t('pCont')) : t('gRetry'))}</button>${ok ? '' : `<button class="rp-btn2" type="button">${E(t('pDone'))}</button>`}`;
        m.querySelector('.pl-slots').remove(); chips.replaceWith(foot); log.scrollTop = 1e6;
        const [a, b] = foot.querySelectorAll('button'); a.focus({ preventScroll: true });
        a.onclick = () => { if (!ok) { points = Math.max(0, points - 30); return play(); } at++; if (at < levels.length) intro(); else fin(); }; if (b) b.onclick = fin;
      }
      m.querySelectorAll('[data-p]').forEach((b) => b.onclick = () => { const p = l.people[+b.dataset.p], q = mood[p.name].b; if (over || !q.length) return; flush(); q.forEach((r) => bubble(p.name, r.say, false, r.real)); });
      tabs.forEach((b, i) => b.onclick = () => { if (!over) { timers.forEach(clearTimeout); timers = []; flush(); show(i); } });
      m._plan = { l, pick, get left() { return left; }, solve: () => PLAN.solve(l) }; show(0); paint();
    }
    function fin() { const r = tier(g.ends, stars); ending(m, g, { score: points, big: `${stars}/${levels.length}`, title: r.title, text: r.text, share: `${g.title}: ${stars}/${levels.length}. ${r.title}`, again: () => plan(m, g, pic) }); }
    m._stop = () => { dead = true; timers.forEach(clearTimeout); }; intro();
  }

  /* ---------- the sticker war: a line between two halves of one phone ---------- */
  const ART = {
    cool(c) { disc(c, 50, 50, 40, '#FFCC00'); c.fillStyle = '#1C1C1E'; box(c, 16, 36, 31, 19, 7); c.fill(); box(c, 53, 36, 31, 19, 7); c.fill(); c.fillRect(44, 39, 12, 5); arc(c, 52, 60, 15, 0.25, 2.3, '#1C1C1E', 5); },
    laugh(c) { disc(c, 50, 50, 40, '#FFCC00'); arc(c, 34, 46, 8, 3.5, 5.9, '#1C1C1E', 5); arc(c, 66, 46, 8, 3.5, 5.9, '#1C1C1E', 5); c.fillStyle = '#7A1F1F'; c.beginPath(); c.arc(50, 56, 21, 0, Math.PI); c.closePath(); c.fill(); disc(c, 50, 71, 7, '#FF6B6B'); c.fillStyle = '#4DB5FF'; c.beginPath(); c.ellipse(15, 58, 6, 10, 0.5, 0, 7); c.ellipse(85, 58, 6, 10, -0.5, 0, 7); c.fill(); },
    cat(c) { c.fillStyle = '#8E8E93'; tri(c, 16, 50, 20, 10, 48, 26); tri(c, 84, 50, 80, 10, 52, 26); c.beginPath(); c.ellipse(50, 56, 37, 33, 0, 0, 7); c.fill(); c.fillStyle = '#FFB3C1'; tri(c, 24, 32, 25, 20, 36, 27); tri(c, 76, 32, 75, 20, 64, 27); for (const x of [36, 64]) { disc(c, x, 52, 9, '#fff'); disc(c, x + 2, 53, 5, '#1C1C1E'); } c.fillStyle = '#FF8FA3'; tri(c, 45, 64, 55, 64, 50, 70); arc(c, 45, 71, 5, 0, 3, '#1C1C1E', 3); arc(c, 55, 71, 5, 0.1, 3.1, '#1C1C1E', 3); },
    pizza(c) { c.fillStyle = '#FFD15C'; tri(c, 14, 26, 86, 26, 50, 92); c.strokeStyle = '#C98736'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, 23); c.quadraticCurveTo(50, 8, 86, 23); c.stroke(); disc(c, 38, 38, 8, '#D8392B'); disc(c, 62, 42, 8, '#D8392B'); disc(c, 50, 62, 7, '#D8392B'); },
    guitar(c) { c.save(); c.translate(50, 50); c.rotate(0.7); c.fillStyle = '#6B3E1E'; c.fillRect(-4, -48, 8, 50); c.fillStyle = '#3A2010'; c.fillRect(-7, -52, 14, 11); disc(c, 0, 6, 15, '#E08A2E'); disc(c, 0, 27, 21, '#E08A2E'); disc(c, 0, 15, 7, '#3A2010'); c.fillStyle = '#3A2010'; c.fillRect(-9, 32, 18, 4); c.restore(); },
    frog(c) { disc(c, 29, 29, 15, '#41B04A'); disc(c, 71, 29, 15, '#41B04A'); c.fillStyle = '#41B04A'; c.beginPath(); c.ellipse(50, 58, 41, 30, 0, 0, 7); c.fill(); for (const x of [29, 71]) { disc(c, x, 28, 9, '#fff'); disc(c, x, 30, 5, '#1C1C1E'); } arc(c, 50, 50, 24, 0.35, 2.79, '#1E5B25', 5); },
    burger(c) { c.fillStyle = '#E09A3E'; c.beginPath(); c.ellipse(50, 41, 40, 29, 0, Math.PI, 0); c.fill(); c.fillStyle = '#5FB04A'; box(c, 7, 41, 86, 9, 4); c.fill(); c.fillStyle = '#7A3E22'; box(c, 10, 50, 80, 14, 6); c.fill(); c.fillStyle = '#FFCC00'; tri(c, 26, 50, 62, 50, 44, 62); c.fillStyle = '#E09A3E'; box(c, 10, 65, 80, 17, 8); c.fill(); c.fillStyle = '#FFF3D6'; for (const [x, y] of [[34, 26], [50, 20], [66, 27]]) { c.beginPath(); c.ellipse(x, y, 3.5, 2.2, 0, 0, 7); c.fill(); } },
    turtle(c) { disc(c, 84, 52, 12, '#8BC66A'); c.fillStyle = '#8BC66A'; box(c, 22, 62, 14, 20, 6); c.fill(); box(c, 56, 62, 14, 20, 6); c.fill(); c.fillStyle = '#3F7D45'; c.beginPath(); c.ellipse(46, 65, 36, 42, 0, Math.PI, 0); c.fill(); c.fillStyle = '#5FA066'; for (const [x, y] of [[46, 40], [28, 52], [64, 52]]) { c.beginPath(); c.ellipse(x, y, 8, 7, 0, 0, 7); c.fill(); } disc(c, 88, 49, 2.5, '#1C1C1E'); },
  };
  const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const arc = (c, x, y, r, a, b, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r, a, b); c.stroke(); };
  const tri = (c, a, b, d, e, f, h) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.lineTo(f, h); c.closePath(); c.fill(); };
  /* a drawing with the white line of a cut-out sticker around it */
  function sticker(name, px) {
    const a = document.createElement('canvas'), n = Math.round(px * 1.16); a.width = a.height = n; const q = a.getContext('2d'), s = px / 100; q.translate(n / 2 - px / 2, n / 2 - px / 2); q.scale(s, s);
    if (ART[name]) ART[name](q); else { q.font = `80px ${FONT}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(S(name), 50, 56); }
    const w = document.createElement('canvas'); w.width = w.height = n; const o = w.getContext('2d'), r = px * 0.055; for (let i = 0; i < 20; i++) o.drawImage(a, Math.cos(i / 20 * 6.283) * r, Math.sin(i / 20 * 6.283) * r); o.globalCompositeOperation = 'source-in'; o.fillStyle = '#fff'; o.fillRect(0, 0, n, n); o.globalCompositeOperation = 'source-over'; o.drawImage(a, 0, 0); return w;
  }
  const SIDE = ['#0A7AFF', '#30B050'];
  function war(m, g, pic) {
    const names = arr(g.sides).map((s) => S(s.name || s));
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="var(--rp-tint)"/><circle cx="${x}" cy="${y}" r="9" fill="none" stroke="var(--rp-tint)" stroke-width="1.5"/>`;
    const menu = () => opening(m, g, [[`<svg viewBox="0 0 40 28" aria-hidden="true"><path d="M2 14h36" stroke="var(--rp-3)" stroke-width="2"/>${hand(20, 14)}</svg>`, t('waHow')], g.guest && [`<canvas width="84" height="84" data-gs></canvas>`, t('waGuest', { n: g.guest.name })]], [{ label: t('waTwo'), go: () => fight(-1) }, { label: t('waOne'), second: true, go: side }]);
    function paintGuest() { const q = m.querySelector('[data-gs]'); if (q) q.getContext('2d').drawImage(sticker(g.guest.art || 'cool', 72), 0, 0); }
    function side() { m.innerHTML = `<div class="pl-intro pl-open"><h3>${E(t('waSide'))}</h3><div class="pl-sides">${names.map((n, i) => `<button type="button" data-i="${i}"><canvas width="168" height="168"></canvas><b>${E(n)}</b></button>`).join('')}</div></div>`; m.querySelectorAll('[data-i]').forEach((b) => { b.querySelector('canvas').getContext('2d').drawImage(sticker(arr(g.sides)[+b.dataset.i].art || 'cat', 144), 0, 0); b.onclick = () => fight(+b.dataset.i); }); }
    /* solo: the chosen side sits at the bottom and the phone plays the top */
    function fight(mine) {
      const solo = mine >= 0, who = solo ? [names[1 - mine], names[mine]] : [names[0], names[1]], ink = solo ? [SIDE[1 - mine], SIDE[mine]] : SIDE, LEN = g.sec || 20, quiet = calm();
      m.innerHTML = `<div class="pl-war"><canvas></canvas>${[0, 1].map((i) => `<div class="pl-half ${i ? 'dn' : 'up'} ${solo && !i ? 'bot' : ''}" data-h="${i}"><div class="in"><b class="cnt n">0</b><span class="nm">${E(who[i])}${solo && !i ? ` · ${E(t('waBot'))}` : ''}</span><span class="cb"><i></i><i></i><i></i><em class="n"></em></span><span class="tm n">${LEN}</span></div></div>`).join('')}<div class="pl-big3 n"></div></div>`;
      const root = m.querySelector('.pl-war'), cv = root.querySelector('canvas'), half = [...root.querySelectorAll('.pl-half')], big = root.querySelector('.pl-big3'), dpr = Math.min(2.5, devicePixelRatio || 1);
      let W, H, c; const size = () => { W = root.clientWidth; H = root.clientHeight; cv.width = W * dpr; cv.height = H * dpr; c = cv.getContext('2d'); }; size(); addEventListener('resize', size);
      const px = clampN(W * 0.15, 52, 76), set = arr(g.stickers).length ? g.stickers : Object.keys(ART), pics2 = set.map((n) => sticker(n, px * dpr)), rare = g.guest && sticker(g.guest.art || 'cool', 92 * dpr);
      let K = skin(), kT = 0;
      const P = [0, 1].map(() => ({ n: 0, last: 0, gap: 0, run: 0, tier: 0, flash: 0 })), F = { pos: 0.5, see: 0.5, left: LEN, t: -2.4, fly: [], stuck: [], guest: null, guestAt: rnd(LEN * 0.35, LEN * 0.6), bots: 0, over: false, clock: 0, rings: [], skill: +(best(g) > 110) + +(best(g) > 90) };
      const MULT = [1, 1.3, 1.6, 2], STEP = [5, 12, 22];
      function thr(i, x, y) {
        if (F.t < 0 || F.over) return; const p = P[i], now = F.clock, gap = now - p.last; p.last = now; p.n++;
        /* rhythm: every gap close to the one before it */
        if (p.gap && gap < 0.62 && gap > 0.07 && Math.abs(gap - p.gap) < Math.max(0.05, p.gap * 0.34)) p.run++; else p.run = Math.max(0, p.run - (gap > 0.62 ? 99 : 3)); p.gap = p.gap && gap < 0.62 ? p.gap * 0.5 + gap * 0.5 : gap;
        const was = p.tier; p.tier = STEP.filter((s) => p.run >= s).length; if (p.tier > was) buzz(16); else buzz(5);
        const to = i ? rnd(0.17, Math.max(0.19, F.pos - 0.06)) : rnd(Math.min(0.81, F.pos + 0.06), 0.83);
        F.fly.push({ i, x0: x, y0: y, x1: clampN(x + rnd(-0.35, 0.35) * W, px * 0.6, W - px * 0.6), y1: to, t: 0, im: one(pics2), a: rnd(-0.5, 0.5), s: 0.85 + p.tier * 0.16, f: 0.011 * MULT[p.tier] }); F.rings.push({ x, y, t: 0, i }); hudOne(i);
      }
      function hudOne(i) { const h = half[i], p = P[i]; h.querySelector('.cnt').textContent = p.n; h.querySelectorAll('.cb i').forEach((e, j) => e.classList.toggle('on', p.tier > j)); h.querySelector('.cb em').textContent = p.tier ? '×' + MULT[p.tier] : ''; }
      function grab(i) { const q = F.guest; F.guest = null; F.pos = clampN(F.pos + (i ? -0.13 : 0.13), 0.13, 0.87); F.stuck.push({ x: q.x, y: F.see, im: rare, a: 0.1, s: 1, t: 2.2, i, big: 1 }); buzz([20, 30, 60]); word(g.guest.line || g.guest.name, i); }
      let wT; const word = (s, i, hold) => { big.textContent = s; big.className = `pl-big3 n on ${i === 0 && !solo ? 'up' : ''} ${S(s).length > 3 ? 'txt' : ''}`; clearTimeout(wT); if (!hold) wT = setTimeout(() => big.classList.remove('on'), 900); };
      half.forEach((h, i) => h.addEventListener('pointerdown', (e) => {
        e.preventDefault(); if (solo && !i) { if (!F.guest) return; } const r = root.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, q = F.guest;
        if (q && Math.hypot(x - q.x, y - F.see * H) < 64) return grab(solo ? 1 : i); if (!(solo && !i)) thr(i, x, y);
      }));
      const nc = (e) => { if (e.key === ' ' && !e.repeat && !loop.held) { e.preventDefault(); thr(1, W * rnd(0.3, 0.7), H * 0.8); } else if (e.key === ' ') e.preventDefault(); }; addEventListener('keydown', nc);
      const block = (e) => e.preventDefault(); root.addEventListener('touchmove', block, { passive: false }); root.addEventListener('contextmenu', block);
      let cd = 3, tens = LEN;
      function step(dt) {
        if ((kT += dt) > 1) { kT = 0; K = skin(); } F.clock += dt; F.t += dt;
        if (F.t < 0) { const n = Math.ceil(-F.t / 0.8); if (n !== cd || !big.classList.contains('on')) { cd = n; word(String(n), 1, true); buzz(8); } } else if (cd) { cd = 0; word(t('waGo'), 1); }
        if (F.t >= 0 && !F.over) {
          F.left -= dt; const s = Math.max(0, Math.ceil(F.left)); if (s !== tens) { tens = s; half.forEach((h) => { const e = h.querySelector('.tm'); e.textContent = s; e.classList.toggle('bad', s <= 5); }); if (s <= 3 && s) { word(String(s), 1); buzz(10); } }
          [0, 1].forEach((i) => { const p = P[i]; if (p.tier && F.clock - p.last > 0.7) { p.run = 0; p.tier = 0; hudOne(i); } });
          if (solo && (F.bots -= dt) <= 0) { const slow = 0.235 - F.skill * 0.03, lead = (0.5 - F.pos) * 0.1; F.bots = Math.max(0.12, slow - lead + (Math.random() < 0.09 ? 0.45 : rnd(-0.02, 0.02))); thr(0, rnd(0.2, 0.8) * W, rnd(0.1, 0.3) * H); }
          if (g.guest && !F.done && LEN - F.left > F.guestAt) { F.done = true; const d = Math.random() < 0.5 ? 1 : -1; F.guest = { x: d > 0 ? -50 : W + 50, v: d * (W + 100) / 3.2, t: 0, bot: rnd(0.9, 2.1) - F.skill * 0.2 }; }
          if (F.guest) { const q = F.guest; q.x += q.v * dt; q.t += dt; if (solo && q.t > q.bot && q.x > 20 && q.x < W - 20) grab(0); else if (q.t > 3.2) F.guest = null; }
          if (F.left <= 0) finish();
        }
        for (const f of F.fly) { f.t += dt / 0.34; if (f.t >= 1 && !f.hit) { f.hit = true; if (!F.over) F.pos = clampN(F.pos + (f.i ? -f.f : f.f) * (1 - Math.max(0, f.i ? 0.5 - F.pos : F.pos - 0.5) * 1.9), 0.13, 0.87); F.stuck.push({ x: f.x1, y: f.y1, im: f.im, a: f.a, s: f.s, t: 1.7, i: f.i }); } }
        F.fly = F.fly.filter((f) => !f.hit); for (const s of F.stuck) s.t -= dt; F.stuck = F.stuck.filter((s) => s.t > 0).slice(-46); for (const r of F.rings) r.t += dt * 3.2; F.rings = F.rings.filter((r) => r.t < 1);
        F.see += (F.pos - F.see) * Math.min(1, dt * 12); draw();
      }
      const put = (im, x, y, a, s) => { const w = im.width / dpr * s; c.save(); c.translate(x, y); c.rotate(a); c.drawImage(im, -w / 2, -w / 2, w, w); c.restore(); };
      function draw() {
        c.setTransform(dpr, 0, 0, dpr, 0, 0); const y = F.see * H; c.fillStyle = K.card; c.fillRect(0, 0, W, H); c.globalAlpha = 0.2; c.fillStyle = ink[0]; c.fillRect(0, 0, W, y); c.fillStyle = ink[1]; c.fillRect(0, y, W, H - y); c.globalAlpha = 1;
        for (const s of F.stuck) { c.globalAlpha = Math.min(1, s.t * 2.5); const pop = !quiet && s.t > (s.big ? 2.1 : 1.6) ? 1.18 : 1; put(s.im, s.x, s.y * H, s.a, s.s * pop); } c.globalAlpha = 1;
        c.fillStyle = K.ink; c.fillRect(0, y - 1.5, W, 3);
        for (const r of F.rings) { c.globalAlpha = 1 - r.t; c.strokeStyle = ink[r.i]; c.lineWidth = 3; c.beginPath(); c.arc(r.x, r.y, 14 + r.t * 26, 0, 7); c.stroke(); } c.globalAlpha = 1;
        for (const f of F.fly) { const q = f.t, e = q * (2 - q); put(f.im, f.x0 + (f.x1 - f.x0) * e, f.y0 + (f.y1 * H - f.y0) * e, f.a * q * 2, f.s * (0.7 + 0.5 * Math.sin(Math.min(1, q) * Math.PI) + 0.3 * q)); }
        if (F.guest) { put(rare, F.guest.x, y, quiet ? 0 : Math.sin(F.guest.t * 6) * 0.12, 1.05); c.font = `700 14px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(g.guest.name).width + 18; c.fillStyle = K.ink; box(c, F.guest.x - w / 2, y + 46, w, 24, 12); c.fill(); c.fillStyle = K.card; c.fillText(g.guest.name, F.guest.x, y + 59); }
      }
      const timers = [];
      function finish() {
        F.over = true; F.guest = null; buzz([60, 50, 120]); const win = Math.abs(F.pos - 0.5) < 0.012 ? -1 : F.pos < 0.5 ? 1 : 0; clearTimeout(wT); big.classList.remove('on');
        half.forEach((h, i) => h.classList.add('fin', i === win ? 'won' : 'lost')); const t0 = performance.now();
        const roll = setInterval(() => { const q = Math.min(1, (performance.now() - t0) / 1100); half.forEach((h, i) => { h.querySelector('.cnt').textContent = Math.round(P[i].n * (1 - Math.pow(1 - q, 3))); }); if (q >= 1) { clearInterval(roll); if (g.last) word(g.last.text, 1, true); } }, 30); timers.push(roll);
        timers.push(setTimeout(() => {
          stop(); const mineN = solo ? P[1].n : Math.max(P[0].n, P[1].n), r = solo ? (win === 1 ? g.won : win === 0 ? g.lost : null) || tier(g.ends, mineN) : tier(g.ends, P[0].n + P[1].n);
          ending(m, g, { score: mineN, big: `${P[1].n}:${P[0].n}`, title: win < 0 ? t('waDraw') : t('waWin', { n: who[win] + (solo && !win ? ` (${t('waBot')})` : '') }), text: `${r.title}. ${r.text}`, extra: `<p class="pl-vs">${E(who[1])} <span class="n">${P[1].n}</span> · ${E(who[0])} <span class="n">${P[0].n}</span></p>${quoted(g.last)}`, share: `${g.title}: ${who[1]} ${P[1].n}, ${who[0]} ${P[0].n}`, again: () => fight(mine) });
          const a = m.querySelector('[data-a]'), b = document.createElement('button'); b.className = 'rp-btn2'; b.type = 'button'; b.textContent = solo ? t('waTwo') : t('waOne'); b.onclick = () => (solo ? fight(-1) : side()); a.after(b); m._stop = () => {};
        }, 3400));
      }
      const loop = film(m, step);
      const stop = () => { loop.stop(); clearTimeout(wT); timers.forEach((x) => { clearTimeout(x); clearInterval(x); }); removeEventListener('resize', size); removeEventListener('keydown', nc); };
      m._stop = stop; m._war = { F, P }; draw();
    }
    m._stop = () => {}; menu(); paintGuest();
  }

  /* ---------- the cut: words fall, a finger splits them where the group split them ---------- */
  const isHeb = (s) => /[\u0590-\u05FF\u0600-\u06FF]/.test(s);
  function cut(m, g) {
    opening(m, g, [
      [`<svg viewBox="0 0 40 28" aria-hidden="true"><rect x="3" y="7" width="34" height="14" rx="4" fill="var(--rp-fill)"/><path d="M22 1L18 27" stroke="var(--rp-tint)" stroke-width="3" stroke-linecap="round"/></svg>`, t('cuHow')],
      [`<svg viewBox="0 0 40 28" aria-hidden="true"><rect x="3" y="7" width="34" height="14" rx="4" fill="var(--rp-fill)"/><path d="M22 5v18" stroke="var(--rp-label)" stroke-width="2" stroke-dasharray="3 3"/></svg>`, t('cuHint')],
      arr(g.whole).length && [`<svg viewBox="0 0 40 28" aria-hidden="true"><rect x="3" y="7" width="34" height="14" rx="4" fill="none" stroke="var(--rp-red)" stroke-width="2.5"/></svg>`, t('cuNot')],
    ], [{ label: t('pStart'), go: () => slice(m, g) }]); m._stop = () => {};
  }
  function slice(m, g) {
    m.innerHTML = `<div class="pl-cut"><div class="pl-hud"><div><small>${E(t('pScore'))}</small><b class="n" data-s>0</b></div><div class="ctr"><small data-l></small><b class="n" data-k></b></div><div class="end"><small data-hl></small><b class="pl-hp"></b></div></div><div class="pl-board"><canvas></canvas><div class="pl-big3"></div></div><p class="pl-hint" aria-live="polite"></p></div>`;
    const bx = m.querySelector('.pl-board'), cv = bx.querySelector('canvas'), big = m.querySelector('.pl-big3'), hint = m.querySelector('.pl-hint'), W = 360, bw = Math.min(bx.clientWidth || 358, 480), k = bw / W, H = Math.round(clampN((m.clientHeight - 132) / k, 380, 640)), dpr = Math.min(3, devicePixelRatio || 1), quiet = calm();
    cv.width = W * k * dpr; cv.height = H * k * dpr; cv.style.width = bw + 'px'; cv.style.height = H * k + 'px'; const c = cv.getContext('2d');
    const words = shuffle(arr(g.words)), L = arr(g.levels).length ? g.levels : [{ n: 6, speed: 84, max: 1, whole: 0 }, { n: 8, speed: 112, max: 2, whole: 2 }, { n: 10, speed: 145, max: 3, whole: 3 }];
    let K = skin(), kT = 0, lv = -1, queue = [], tiles = [], parts = [], notes = [], trail = [], score = 0, hp = 3, streak = 0, next = 0, over = false, rest = 0, pool = [...words], exact = 0, seen = 0;
    const or = (w) => w.or || (/[\u0600-\u06FF]/.test(w.a) ? 'أو' : isHeb(w.a) ? 'או' : 'or'), said = (w, a, b) => `${a} ${or(w)} ${b}?`;
    const hud = () => { m.querySelector('[data-s]').textContent = score.toLocaleString(); m.querySelector('[data-l]').textContent = t('level', { n: lv + 1 }); m.querySelector('[data-k]').textContent = `${clampN(seen, 0, L[lv].n)}/${L[lv].n}`; m.querySelector('[data-hl]').textContent = t('cuLives', { n: hp }); m.querySelector('.pl-hp').innerHTML = [0, 1, 2].map((i) => `<i class="${i < hp ? 'on' : ''}"></i>`).join(''); };
    function level() {
      lv++; seen = 0; const q = L[lv]; if (pool.length < q.n) pool = pool.concat(shuffle(words.filter((w) => !pool.includes(w)))); queue = pool.splice(0, q.n).map((w, i) => ({ w, mark: lv === 0 && i < 2 }));
      const w = shuffle(arr(g.whole)).slice(0, q.whole || 0); w.forEach((x) => queue.splice(Math.floor(rnd(1, queue.length)), 0, { no: true, w: { a: S(x), b: '' } })); rest = 1.3; next = 0; big.textContent = t('level', { n: lv + 1 }); big.className = 'pl-big3 txt on'; hud();
    }
    function make(q) {
      const s = q.w.a + q.w.b, ch = chars(s), rtl = isHeb(s); let fs = 46; c.font = `700 ${fs}px ${FONT}`; const mw = c.measureText(s).width; if (mw > 270) { fs *= 270 / mw; c.font = `700 ${fs}px ${FONT}`; }
      const tw = c.measureText(s).width, at = []; for (let i = 1; i < ch.length; i++) { const p = c.measureText(ch.slice(0, i).join('')).width; at.push(rtl ? tw / 2 - p : p - tw / 2); }
      const w = tw + 36; return { mark: q.mark, no: q.no, word: q.w, s, ch, rtl, fs, tw, at, real: chars(q.w.a).length, w, h: 78, x: rnd(w / 2 + 8, W - w / 2 - 8), y: -44, v: L[lv].speed * (q.no ? 1.05 : rnd(0.94, 1.08)), a: quiet ? 0 : rnd(-0.03, 0.03) };
    }
    function face2(o, x, y, a, clip) {
      c.save(); c.translate(x, y); c.rotate(a); if (clip) { c.beginPath(); const e = clip.side > 0 ? 400 : -400; c.moveTo(clip.x + clip.t, -90); c.lineTo(e, -90); c.lineTo(e, 90); c.lineTo(clip.x - clip.t, 90); c.closePath(); c.clip(); }
      box(c, -o.w / 2, -o.h / 2, o.w, o.h, 16); if (o.no) { c.fillStyle = K.card; c.fill(); c.strokeStyle = K.red; c.lineWidth = 3; c.stroke(); } else { c.fillStyle = o.tone || K.card2; c.fill(); }
      c.fillStyle = o.no ? K.red : o.tone ? K.card : K.ink; c.font = `700 ${o.fs}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = o.rtl ? 'rtl' : 'ltr'; c.fillText(o.s, 0, 2);
      if (o.mark && !clip) { c.strokeStyle = K.ink2; c.lineWidth = 2; c.setLineDash([5, 5]); const q = o.at[o.real - 1]; c.beginPath(); c.moveTo(q, -o.h / 2); c.lineTo(q, o.h / 2); c.stroke(); c.setLineDash([]); } c.restore();
    }
    const tip = (o) => (o.y > 130 ? o.y - 82 : o.y + 84);
    const note = (x, y, s, sub, col) => { notes = notes.filter((n) => Math.abs(n.y - y) > 64 || Math.abs(n.x - x) > 190); notes.push({ x: clampN(x, 90, W - 90), y, s, sub, col, t: 1.5 }); };
    function lose(s) { hp--; streak = 0; buzz([40, 40, 40]); hint.textContent = s; hint.classList.add('on'); bx.classList.remove('bump'); void bx.offsetWidth; bx.classList.add('bump'); hud(); if (hp <= 0) { over = true; rest = 1.2; } }
    function chop(o, x, tilt) {
      if (o.cut || over) return; o.cut = true; seen += o.no ? 0 : 1;
      if (o.no) { o.tone = K.red; halves(o, clampN(x, -o.tw / 2, o.tw / 2), tilt); note(o.x, tip(o), t('cuWhole'), '', K.red); return lose(t('cuWhole') + ': ' + o.s); }
      let bi = 0; o.at.forEach((p, i) => { if (Math.abs(p - x) < Math.abs(o.at[bi] - x)) bi = i; }); const i = bi + 1, off = Math.abs(i - o.real), A = o.ch.slice(0, i).join(''), B = o.ch.slice(i).join(''), good = off === 0;
      streak = good ? streak + 1 : 0; if (good) exact++; const pts = (good ? 100 : off === 1 ? 50 : 10) + (good ? Math.min(5, streak - 1) * 20 : 0); score += pts; buzz(good ? 14 : 6);
      o.tone = good ? K.green : ''; halves(o, o.at[bi], tilt); note(o.x, tip(o), said(o.word, A, B), `${t(good ? 'cuExact' : off === 1 ? 'cuNear' : 'cuFar')} +${pts}`, good ? K.green : off === 1 ? K.ink : K.ink2);
      hint.textContent = good ? [o.word.by, o.word.note].filter(Boolean).join(': ') : `${t('cuWas')}: ${said(o.word, o.word.a, o.word.b)}`; hint.classList.add('on'); hud();
    }
    function halves(o, x, tilt) { for (const side of [1, -1]) parts.push({ o: { ...o, mark: false }, side, cx: x, tilt: clampN(tilt || 0, -18, 18), x: o.x, y: o.y, vx: side * rnd(70, 120), vy: -rnd(120, 190), a: o.a, va: side * rnd(0.6, 1.6), t: 1.5 }); if (!quiet) for (let i = 0; i < 8; i++) parts.push({ dot: true, x: o.x + x, y: o.y + rnd(-34, 34), vx: rnd(-130, 130), vy: rnd(-180, 40), t: 0.6, col: o.tone || K.ink3, r: rnd(2, 4) }); }
    const at = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
    let id = null, prev = null;
    function seg(p, q) { for (const o of tiles) { if (o.cut || (p.y - o.y) * (q.y - o.y) > 0 || p.y === q.y) continue; const f = (o.y - p.y) / (q.y - p.y), x = p.x + (q.x - p.x) * f - o.x; if (Math.abs(x) <= o.w / 2 + 4) { const sl = (q.x - p.x) / Math.max(1, Math.abs(q.y - p.y)) * Math.sign(q.y - p.y || 1); chop(o, x, -sl * 39); } } }
    const dn = (e) => { if (id != null) return; e.preventDefault(); id = e.pointerId; prev = at(e); prev.y0 = prev.y; prev.x0 = prev.x; trail = [{ ...prev, t: 1 }]; try { cv.setPointerCapture(id); } catch { /* ignore */ } };
    const mv = (e) => { if (e.pointerId !== id) return; for (const q of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) { const p = at(q); seg(prev, p); p.x0 = prev.x0; p.y0 = prev.y0; prev = p; trail.push({ ...p, t: 1 }); } };
    /* a tap, or a short stroke that began or ended inside the word, counts too */
    const up = (e) => { if (e.pointerId !== id) return; id = null; if (e.type === 'pointerup') { const p = at(e), mx = (p.x + prev.x0) / 2, o = tiles.find((q) => !q.cut && Math.abs(p.x - q.x) < q.w / 2 + 2 && Math.abs(p.y - q.y) < q.h / 2 + 4); if (o && (Math.hypot(p.x - prev.x0, p.y - prev.y0) < 10 || Math.abs(p.y - prev.y0) > 14)) chop(o, mx - o.x, 0); } };
    cv.addEventListener('pointerdown', dn); cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    function step(dt) {
      if ((kT += dt) > 1) { kT = 0; K = skin(); }
      for (const p of parts) { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 760 * dt; p.a += (p.va || 0) * dt; } parts = parts.filter((p) => p.t > 0 && p.y < H + 120); for (const n of notes) { n.t -= dt; if (!quiet) n.y -= 16 * dt; } notes = notes.filter((n) => n.t > 0); for (const p of trail) p.t -= dt * 5; trail = trail.filter((p) => p.t > 0);
      if (rest > 0) { rest -= dt; if (rest <= 0) { big.classList.remove('on'); if (over) return fin(false); if (lv < 0) level(); } } else if (!over) {
        next -= dt; if (queue.length && next <= 0 && tiles.length < L[lv].max) { const o = make(queue.shift()); let best2 = o.x, room = -1; for (let i = 0; i < 6; i++) { const x = rnd(o.w / 2 + 8, W - o.w / 2 - 8), d = Math.min(...tiles.map((q) => Math.abs(q.x - x) + Math.abs(q.y - o.y)), 999); if (d > room) { room = d; best2 = x; } } o.x = best2; if (!tiles.some((q) => q.y < 64)) { tiles.push(o); next = lv ? 120 / L[lv].speed : 0.35; } else queue.unshift({ w: o.word, mark: o.mark, no: o.no }); }
        for (const o of tiles) { o.y += o.v * dt; if (!o.cut && o.y > H + 40) { o.cut = true; if (!o.no) { seen++; note(o.x, H - 40, t('cuMiss'), '', K.red); lose(`${t('cuWas')}: ${said(o.word, o.word.a, o.word.b)}`); } } } tiles = tiles.filter((o) => !o.cut); hudK();
        if (!over && !queue.length && !tiles.length) { if (lv < L.length - 1) level(); else { over = true; setTimeout(() => { if (!gone) fin(true); }, 1300); } }
      } else tiles = tiles.filter((o) => !o.cut);
      draw();
    }
    const hudK = () => { const e = m.querySelector('[data-k]'), s = `${clampN(seen, 0, L[lv].n)}/${L[lv].n}`; if (e.textContent !== s) e.textContent = s; };
    function draw() {
      c.setTransform(k * dpr, 0, 0, k * dpr, 0, 0); c.clearRect(0, 0, W, H);
      for (const o of tiles) if (!o.cut) face2(o, o.x, o.y, o.a);
      for (const p of parts) { c.globalAlpha = clampN(p.t * 1.6, 0, 1); if (p.dot) disc(c, p.x, p.y, p.r, p.col); else face2(p.o, p.x + p.side * 4, p.y, p.a, { x: p.cx, t: p.tilt, side: p.side }); } c.globalAlpha = 1;
      c.textAlign = 'center'; c.textBaseline = 'middle'; for (const n of notes) { c.globalAlpha = clampN(n.t * 2, 0, 1); c.direction = isHeb(n.s) ? 'rtl' : 'ltr'; c.lineJoin = 'round'; c.strokeStyle = K.card; c.lineWidth = 7; c.font = `700 24px ${FONT}`; c.strokeText(n.s, n.x, n.y, 340); c.fillStyle = n.col; c.fillText(n.s, n.x, n.y, 340); if (n.sub) { c.direction = isHeb(n.sub) ? 'rtl' : 'ltr'; c.font = `600 15px ${FONT}`; c.strokeText(n.sub, n.x, n.y + 24); c.fillText(n.sub, n.x, n.y + 24); } } c.globalAlpha = 1;
      if (trail.length > 1) { c.strokeStyle = K.tint; c.lineCap = 'round'; for (let i = 1; i < trail.length; i++) { c.lineWidth = Math.max(0.5, trail[i].t * 7); c.beginPath(); c.moveTo(trail[i - 1].x, trail[i - 1].y); c.lineTo(trail[i].x, trail[i].y); c.stroke(); } }
    }
    const loop = film(m, step); let gone = false; const stop = () => { gone = true; loop.stop(); };
    function fin(won) { if (gone) return; stop(); const r = (!won && g.lost) || tier(g.ends, score), n = L.reduce((a, q) => a + q.n, 0); ending(m, g, { score, big: score.toLocaleString(), title: r.title, text: r.text, extra: `<p class="pl-vs">${E(t('cuExact'))}: <span class="n">${exact}/${n}</span></p>`, share: `${g.title}: ${score}. ${r.title}`, again: () => slice(m, g) }); m._stop = () => {}; }
    m._stop = stop; m._cut = { get tiles() { return tiles; }, get hp() { return hp; }, get score() { return score; }, get level() { return lv; }, W, H }; level(); draw();
  }
  Object.assign(ENG, { run, plan, war, cut });
  Object.assign(VALID, { run: (g) => arr(g.things).some((o) => o.kind === 'low'), plan: (g) => arr(g.levels).length > 0 && arr(g.slots).length > 1 && arr(g.people).length > 1 && !!g.quit, war: (g) => arr(g.sides).length === 2, cut: (g) => arr(g.words).filter((w) => w && w.a && w.b).length >= 6 });
  window.PPlay.PLAN = PLAN;
})();
