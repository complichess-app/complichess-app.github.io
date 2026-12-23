/* Thinking Farm · © 2026 Bar Lvovski. All rights reserved.
   The duel (דו קרב): two players, the same topic questions from past days, one answer each per round.
   The rarer answer's belt pushes the other one back; out of the ring loses. Everything is decided on the
   server (tf_duel_* in supabase/thinking_farm_duel.sql); this screen polls the state and sends answers. */
(() => {
  'use strict';
  const TF = window.TF;
  if (!TF) return;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $('#app');
  const { esc } = TF;

  const BELTS = [
    { n: 'בלי תשובה', c: '#4b4672', k: 'none' },
    { n: 'לבנה', c: '#f4f1ea', k: 'w' }, { n: 'צהובה', c: '#ffd84a', k: 'y' }, { n: 'כתומה', c: '#f39a3d', k: 'o' },
    { n: 'ירוקה', c: '#5fd068', k: 'g' }, { n: 'כחולה', c: '#3d7bff', k: 'b' }, { n: 'חומה', c: '#9a5b2e', k: 'br' },
    { n: 'שחורה', c: '#111018', k: 'bk' },
  ];
  const ANIMALS = ['🐓', '🐐', '🐄', '🐑', '🐖', '🦆', '🐇', '🐴'];
  const ERR = {
    login: 'צריך להתחבר. נסו לרענן את הדף.', busy: 'יותר מדי קרבות בזמן קצר. נסו שוב בעוד כמה דקות.',
    no_games: 'עוד אין מספיק משחקים קודמים לדו קרב.', no_duel: 'הקרב הזה לא נמצא. אולי הקישור שגוי?',
    full: 'בקרב הזה כבר יש שני שחקנים.', old: 'הקישור הזה כבר לא בתוקף. בקשו מהחבר קישור חדש.',
    not_yours: 'זה לא הקרב שלך.', over: 'הסיבוב הזה כבר נגמר.', time_up: 'נגמר הזמן בסיבוב הזה.',
    not_word: 'רק אותיות בעברית, בלי מספרים או סימנים.', too_many: 'יותר מדי ניסיונות בסיבוב הזה.', not_yet: 'רגע, הסיבוב עוד לא התחיל.',
    net: 'אין חיבור לשרת כרגע. מנסים שוב…',
  };
  const errText = (e) => ERR[e && e.code] || ERR.net;

  let D = null;            // the last tf_duel_state
  let id = null;           // the duel on screen
  let pollT = 0, tickT = 0, waitSince = 0;
  let startAt = 0;         // this device's time when the current round's clock starts
  let shownLog = 0;        // rounds already revealed on screen
  let view = '';           // which screen is drawn: lobby, wait, round, end
  let sending = false, lastTick = -1, failed = 0, revealUntil = 0, said = 0;

  const name = () => TF.store.get('tf.duel.name', '');
  const animal = () => TF.store.get('tf.duel.animal', ANIMALS[0]);
  const meSide = () => (D ? D.me : 1);
  const my = (k) => (D ? D[k + meSide()] : '');
  const their = (k) => (D ? D[k + (3 - meSide())] : '');
  const adv = () => (D ? (meSide() === 1 ? D.pos : -D.pos) : 0);   // >0: I pushed them back
  const beltPill = (t, s) => { const b = BELTS[t || 0]; return `<span class="belt ${b.k}"><i style="--c:${b.c}"></i>${t ? `חגורה ${b.n} <b><bdi dir="ltr">+${t}</bdi></b>` : b.n}</span>`; };

  /* ---------------------------------------------------------------- open, leave */
  const api = window.TFDuel = {
    on: false,
    open(code) {
      api.on = true; TF.leaveGame(); document.body.classList.add('duel');
      $('#dayLabel').textContent = 'דו קרב';
      const cur = sessionStorage.getItem('tf.duel.cur');
      if (code) return joinScreen(code);
      if (cur) { id = cur; return poll(true); }
      lobby();
    },
    close() {
      stop(); id = null; D = null; view = ''; sessionStorage.removeItem('tf.duel.cur');
      document.getElementById('ddock')?.remove(); document.body.classList.remove('duel', 'play');
      api.on = false; TF.home();
    },
  };
  function stop() { clearTimeout(pollT); clearInterval(tickT); pollT = 0; tickT = 0; try { window.TFS && window.TFS.clock(false); } catch {} }
  function setDuel(newId) {
    stop(); id = newId; D = null; shownLog = 0; view = ''; revealUntil = 0; waitSince = Date.now();
    sessionStorage.setItem('tf.duel.cur', newId);
    poll(true);
  }

  /* ---------------------------------------------------------------- lobby */
  function pickerHTML() {
    return `<label class="sr" for="dName">השם שלך בזירה</label>
      <input id="dName" class="dname" maxlength="16" placeholder="השם שלך בזירה" value="${esc(name())}" autocomplete="nickname">
      <div class="animals" role="radiogroup" aria-label="החיה שלך">${ANIMALS.map((a) => `<button type="button" role="radio" aria-checked="${a === animal()}" data-a="${a}">${a}</button>`).join('')}</div>`;
  }
  function wirePicker() {
    $('#dName')?.addEventListener('input', (e) => TF.store.set('tf.duel.name', e.target.value.trim().slice(0, 16)));
    app.querySelectorAll('.animals button').forEach((b) => b.addEventListener('click', () => {
      TF.store.set('tf.duel.animal', b.dataset.a);
      app.querySelectorAll('.animals button').forEach((x) => x.setAttribute('aria-checked', x === b));
      TF.sfx('nav');
    }));
  }
  function lobby(note) {
    stop(); view = 'lobby'; id = null; D = null; sessionStorage.removeItem('tf.duel.cur');
    document.getElementById('ddock')?.remove(); document.body.classList.remove('play');
    app.innerHTML = `
      <section class="stage dstage"><div class="solvedword">⚔️ דו קרב</div><div class="heatlab">דחפו את היריב מחוץ לזירה</div></section>
      <section class="card">
        ${note ? `<div class="msg"><div class="info">${esc(note)}</div></div>` : ''}
        <div class="drule">${beltPill(7)} <span>מול</span> ${beltPill(1)} <span>=</span> <b>דחיפה של 6</b></div>
        <p class="cat">שני שחקנים, אותה שאלה, 20 שניות לתשובה אחת נכונה. ככל שהתשובה נדירה יותר החגורה גבוהה יותר, וההפרש בין החגורות דוחף את היריב לאחור. מי שיוצא מהזירה מפסיד. אחרי 7 סיבובים מנצח מי שדחף רחוק יותר. השאלות מימים קודמים, כך שהמשחק היומי לא נחשף.</p>
        ${pickerHTML()}
        <div class="dbtns">
          <button class="btn main big" type="button" data-m="online">קרב אונליין</button>
          <button class="btn big" type="button" data-m="friend">קרב עם חבר</button>
          <button class="btn big" type="button" data-m="bot">אימון מול הדחליל 🤖</button>
        </div>
        <p class="cat" id="drec"></p>
      </section>
      <p class="acct"><button type="button" class="linkish" id="dHome">חזרה למשחק היומי</button></p>`;
    wirePicker();
    app.querySelectorAll('.dbtns button').forEach((b) => b.addEventListener('click', () => start(b.dataset.m)));
    $('#dHome').addEventListener('click', api.close);
    TF.ensureUser().then(() => TF.rpc('tf_duel_record')).then((r) => {
      const el = $('#drec'); if (!el || !r) return;
      const parts = [];
      if (r.won || r.lost || r.draw) parts.push(`המאזן שלך: <b>${r.won}</b> ניצחונות, <b>${r.lost}</b> הפסדים${r.draw ? `, <b>${r.draw}</b> תיקו` : ''}`);
      if (r.online) parts.push(`<b>${r.online}</b> ${r.online === 1 ? 'שחקן מחכה' : 'שחקנים מחכים'} לקרב אונליין עכשיו`);
      el.innerHTML = parts.join(' · ');
    }).catch(() => {});
    window.scrollTo(0, 0);
  }
  async function start(mode) {
    if (sending) return;
    sending = true;
    try {
      await TF.ensureUser();
      const r = await TF.rpc('tf_duel_new', { p_mode: mode, p_name: name() || 'אורח', p_animal: animal() });
      TF.sfx('start');
      setDuel(r.id);
    } catch (e) { TF.toast(errText(e)); } finally { sending = false; }
  }
  function joinScreen(code) {
    stop(); view = 'join';
    app.innerHTML = `
      <section class="stage dstage"><div class="solvedword">⚔️ הוזמנת לדו קרב</div><div class="heatlab">קוד הקרב: <bdi dir="ltr">${esc(code)}</bdi></div></section>
      <section class="card">
        <p class="cat">חבר מחכה לך בזירה. בחרו שם וחיה ולחצו "לזירה".</p>
        ${pickerHTML()}
        <div class="dbtns"><button class="btn main big" type="button" id="dJoin">לזירה</button></div>
      </section>
      <p class="acct"><button type="button" class="linkish" id="dLobby">ללובי של הדו קרב</button></p>`;
    wirePicker();
    $('#dLobby').addEventListener('click', () => lobby());
    $('#dJoin').addEventListener('click', async () => {
      if (sending) return; sending = true;
      try {
        await TF.ensureUser();
        const r = await TF.rpc('tf_duel_join', { p_code: code, p_name: name() || 'אורח', p_animal: animal() });
        TF.sfx('start'); setDuel(r.id);
      } catch (e) { lobby(errText(e)); } finally { sending = false; }
    });
  }

  /* ---------------------------------------------------------------- polling */
  async function poll(now) {
    clearTimeout(pollT);
    if (!api.on || !id) return;
    const myId = id;
    try {
      const st = await TF.rpc('tf_duel_state', { p_id: myId });
      if (myId !== id) return;
      failed = 0;
      apply(st);
    } catch (e) {
      if (myId !== id) return;
      if (e.code === 'no_duel' || e.code === 'not_yours') { lobby(errText(e)); return; }
      if (++failed === 3) TF.toast(ERR.net);
    }
    if (!api.on || myId !== id) return;
    clearTimeout(pollT);
    if (D && (D.status === 'done' || D.status === 'gone')) return;   // the end screen listens for a rematch on its own
    pollT = setTimeout(poll, !D || D.status === 'wait' ? 1600 : 850);
  }
  function apply(st) {
    const first = !D;
    D = st;
    if (D.start_ms != null) {
      const s = Date.now() + D.start_ms;
      if (!startAt || Math.abs(s - startAt) > 350) startAt = s;
    }
    if (D.status === 'wait') return drawWait();
    if (D.status === 'gone') return lobby('הקרב בוטל.');
    // a round that just ended is shown before anything else
    if ((D.log || []).length > shownLog) {
      if (first) shownLog = D.log.length - 1;
      return reveal();
    }
    if (Date.now() < revealUntil) return;
    if (D.status === 'done') return drawEnd();
    drawRound();
  }

  /* ---------------------------------------------------------------- waiting for the other player */
  function drawWait() {
    const friend = D.mode === 'friend';
    const link = `${location.origin}/thinking-farm/?duel=${D.code}`;
    const waited = Math.floor((Date.now() - waitSince) / 1000);
    if (view === 'wait') { const w = $('#dwaited'); if (w) w.textContent = waited; if (!friend && waited >= 20) $('#dlonely')?.removeAttribute('hidden'); return; }
    view = 'wait';
    app.innerHTML = `
      <section class="stage dstage"><div class="dspin" aria-hidden="true">${esc(my('a'))}</div>
        <div class="solvedword">${friend ? 'מחכים לחבר' : 'מחפשים יריב…'}</div>
        <div class="heatlab"><span id="dwaited">${waited}</span> שניות</div></section>
      <section class="card">
        ${friend ? `<p class="cat">שלחו לחבר את הקישור. כשהוא ייכנס, הקרב יתחיל לבד.</p>
          <div class="dcode"><bdi dir="ltr">${esc(D.code)}</bdi></div>
          <div class="dbtns"><button class="btn main big" type="button" id="dShare">שליחת הקישור</button>
            <a class="btn big" id="dWa" href="https://wa.me/?text=${encodeURIComponent(`בוא לדו קרב בחוות חשיבה! ⚔️\n${link}`)}" target="_blank" rel="noopener">בוואטסאפ</a></div>`
        : `<p class="cat">מחכים לשחקן נוסף שלוחץ "קרב אונליין". זה יכול לקחת קצת זמן.</p>
          <div id="dlonely" ${waited >= 20 ? '' : 'hidden'}><p class="cat">אין אף אחד בזירה כרגע. אפשר להזמין חבר או להתאמן מול הדחליל.</p>
          <div class="dbtns"><button class="btn big" type="button" id="dToFriend">קרב עם חבר</button><button class="btn big" type="button" id="dToBot">אימון מול הדחליל 🤖</button></div></div>`}
        <div class="row" style="margin-top:10px"><button class="btn ghost" type="button" id="dCancel">ביטול</button></div>
      </section>`;
    $('#dCancel').addEventListener('click', async () => { const x = id; lobby(); try { await TF.rpc('tf_duel_leave', { p_id: x }); } catch {} });
    $('#dShare')?.addEventListener('click', async () => {
      const text = `בוא לדו קרב בחוות חשיבה! ⚔️ קוד: ${D.code}`;
      try { if (navigator.share) { await navigator.share({ text, url: link }); return; } } catch { return; }
      try { await navigator.clipboard.writeText(`${text}\n${link}`); TF.toast('הקישור הועתק'); } catch { TF.toast(link); }
    });
    const swap = async (m) => { const x = id; try { await TF.rpc('tf_duel_leave', { p_id: x }); } catch {} start(m); };
    $('#dToFriend')?.addEventListener('click', () => swap('friend'));
    $('#dToBot')?.addEventListener('click', () => swap('bot'));
  }

  /* ---------------------------------------------------------------- the ring */
  function arenaHTML() {
    return `<div class="arena" aria-hidden="true" dir="ltr">
      <div class="dohyo"><i class="edge l"></i><i class="edge r"></i><i class="line"></i></div>
      <div class="fighter opp" id="fOpp"><span>${esc(their('a'))}</span></div>
      <div class="fighter me" id="fMe"><span>${esc(my('a'))}</span></div>
    </div>`;
  }
  function place(animate) {
    const a = Math.max(-D.edge - 3, Math.min(D.edge + 3, adv())), x = 50 - (a * 30) / D.edge;   // the contact point, in % from the left
    const me = $('#fMe'), op = $('#fOpp'); if (!me || !op) return;
    for (const f of [me, op]) f.classList.toggle('still', !animate);
    me.style.left = `${x}%`; op.style.left = `${x}%`;
    const out = D.status === 'done' && D.how === 'ko';
    me.classList.toggle('out', out && a < 0); op.classList.toggle('out', out && a > 0);
  }
  function headHTML() {
    const a = adv();
    return `<div class="dhead">
      <div class="side me"><b>${esc(my('a'))} ${esc(my('n'))}</b><small>את/ה</small></div>
      <div class="dmid"><b>סיבוב ${Math.min(D.round, 99)}${D.round <= D.rounds ? `/${D.rounds}` : ' · הכרעה'}</b><small>${a > 0 ? `דחפת ${a} צעדים` : a < 0 ? `נדחפת ${-a} צעדים` : 'באמצע הזירה'}</small></div>
      <div class="side opp"><b>${esc(their('n'))} ${esc(their('a'))}</b><small>${D.mode === 'bot' ? 'בוט' : 'יריב'}</small></div>
    </div>
    <div class="pips">${Array.from({ length: Math.max(D.rounds, (D.log || []).length) }, (_, i) => {
      const l = (D.log || [])[i]; if (!l) return `<i class="${i + 1 === D.round ? 'cur' : ''}"></i>`;
      const p = meSide() === 1 ? l.push : -l.push; return `<i class="${p > 0 ? 'win' : p < 0 ? 'lose' : 'even'}"></i>`;
    }).join('')}</div>`;
  }

  /* ---------------------------------------------------------------- a round */
  function phase() {
    const t = Date.now();
    if (t < startAt) return 'count';
    if (D.mine) return 'locked';
    if (t < startAt + D.secs * 1000) return 'answer';
    return 'over';
  }
  const roundKey = (ph) => `round${D.round}:${ph}:${D.prompt ? 1 : 0}`;
  function drawRound() {
    const ph = phase();
    const key = roundKey(ph);
    if (view === key) return refreshRound(ph);
    const wasAnswer = view.startsWith(`round${D.round}:answer`);
    view = key;
    document.body.classList.add('play');
    const prompt = D.prompt && ph !== 'count' ? `<h2 class="prompt" id="dq">${esc(D.prompt)}</h2>${D.examples && D.examples.length ? `<p class="cat">למשל: <b>${D.examples.map(esc).join(', ')}</b></p>` : ''}${D.complete ? '<p class="cat">✓ רשימה מלאה: כל תשובה נכונה מתקבלת.</p>' : ''}` : '';
    app.innerHTML = `
      <section class="stage dstage">${headHTML()}${arenaHTML()}
        ${ph === 'count' ? `<div class="heat clock" id="dclock">${Math.max(1, Math.ceil((startAt - Date.now()) / 1000))}</div><div class="heatlab">סיבוב ${D.round} מתחיל…</div>`
        : ph === 'answer' ? `<div class="heat clock" id="dclock" role="timer">${secsLeft()}</div><div class="tbar"><i id="dbar"></i></div>`
        : ''}
      </section>
      <section class="card">
        ${ph === 'count' ? `<h2>מוכנים?</h2><p class="cat">עוד רגע תופיע שאלה. 20 שניות לתשובה אחת נכונה. תשובה לא נכונה לא ננעלת, אפשר לנסות שוב.</p>` : prompt}
        ${ph === 'locked' ? `<div class="dlock"><span>ננעל: <b>${esc(D.mine.w)}</b></span>${beltPill(D.mine.t)}</div>` : ''}
        ${ph === 'over' && !D.mine ? `<div class="dlock"><span>נגמר הזמן בלי תשובה</span>${beltPill(0)}</div>` : ''}
        ${ph !== 'count' ? `<p class="cat dopp" id="dopp">${oppText()}</p>` : ''}
      </section>
      <p class="acct"><button type="button" class="linkish" id="dQuit">יציאה מהקרב</button></p>`;
    place(false);
    $('#dQuit').addEventListener('click', quit);
    dock(ph === 'answer');
    if (ph === 'answer' && !wasAnswer) TF.sfx('start');
    if (ph === 'answer' && D.prompt && said !== D.round) { said = D.round; TF.say(`סיבוב ${D.round}: ${D.prompt}`); }
    runTick();
  }
  const secsLeft = () => Math.max(0, Math.ceil((startAt + D.secs * 1000 - Date.now()) / 1000));
  const oppText = () => (D.opp_done ? `✓ ${esc(their('n'))} נעל/ה תשובה` : `${esc(their('n'))} חושב/ת…`);
  function refreshRound() { const o = $('#dopp'); if (o) o.innerHTML = oppText(); }
  function runTick() {
    if (tickT) return;
    tickT = setInterval(() => {
      if (!D || D.status !== 'play') return;
      const ph = phase();
      if (Date.now() < revealUntil) return;
      if (roundKey(ph) !== view && view.startsWith('round')) { drawRound(); if (ph === 'answer' && !D.prompt) poll(); return; }
      const c = $('#dclock');
      if (ph === 'count' && c) c.textContent = Math.max(1, Math.ceil((startAt - Date.now()) / 1000));
      if (ph === 'answer') {
        const left = secsLeft();
        if (c && c.textContent !== String(left)) { c.textContent = left; c.classList.toggle('low', left <= 5); if (left <= 5 && left > 0 && left !== lastTick) { lastTick = left; TF.sfx('tick', left); } }
        const b = $('#dbar'); if (b) b.style.setProperty('--w', `${(100 * Math.max(0, startAt + D.secs * 1000 - Date.now())) / (D.secs * 1000)}%`);
      }
      try { window.TFS && window.TFS.clock(ph === 'answer', ph === 'answer' ? secsLeft() : 99); } catch {}
    }, 200);
  }

  function dock(show) {
    let d = $('#ddock');
    if (!show) { d?.remove(); return; }
    if (!d) {
      d = document.createElement('div'); d.id = 'ddock'; d.className = 'dock';
      d.innerHTML = `<div class="msg" id="dmsg" role="status"></div>
        <form id="dForm" autocomplete="off"><label class="sr" for="dIn">התשובה שלך</label>
          <input id="dIn" dir="rtl" lang="he" inputmode="text" enterkeyhint="send" autocapitalize="off" spellcheck="false" maxlength="40" placeholder="כתבו תשובה…" required>
          <button class="btn main" type="submit">שלח</button></form>`;
      document.body.appendChild(d);
      $('#dForm').addEventListener('submit', (e) => { e.preventDefault(); answer(); });
      $('#dIn').addEventListener('focus', () => { setTimeout(() => window.scrollTo(0, 0), 60); setTimeout(() => window.scrollTo(0, 0), 350); });
    }
    setTimeout(() => $('#dIn')?.focus({ preventScroll: true }), 30);
  }
  const dmsg = (h) => { const m = $('#dmsg'); if (m) m.innerHTML = h; };
  async function answer() {
    const input = $('#dIn'); if (!input || sending) return;
    const raw = input.value, w = TF.norm(raw);
    if (!w) return;
    if (!TF.validShape(w)) { dmsg(`<div class="bad">${ERR.not_word}</div>`); shake(); TF.sfx('bad'); return; }
    sending = true; input.value = ''; dmsg(`<div class="info">בודק "${esc(w)}"…</div>`);
    try {
      const r = await TF.rpc('tf_duel_answer', { p_id: id, p_word: w });
      if (r.s == null) {
        TF.sfx('bad'); shake(); dmsg(`<div class="bad">"${esc(r.w || w)}" לא ברשימה. נסו תשובה אחרת!</div>`); TF.say(`${w}: לא התקבלה, נסו שוב`);
        input.focus({ preventScroll: true }); return;
      }
      D.mine = { w: r.w, s: r.s, t: r.t, f: r.fix };
      TF.sfx(r.fix ? 'fix' : 'good', r.s); TF.heat(r.t / 7);
      TF.say(`ננעל: ${r.w}, חגורה ${BELTS[r.t].n}`);
      drawRound(); poll();
    } catch (e) {
      if (e.code === 'locked' && e.data) { D.mine = { w: e.data.w, s: e.data.s, t: e.data.t }; drawRound(); }
      else if (e.code === 'time_up' || e.code === 'over') poll();
      else { dmsg(`<div class="bad">${errText(e)}</div>`); if (e.code === 'not_word') shake(); }
    } finally { sending = false; }
  }
  function shake() { const f = $('#dForm'); if (!f || document.body.classList.contains('less')) return; f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); }
  async function quit() {
    if (!window.confirm(D && D.status === 'play' ? 'לצאת מהקרב? זה ייחשב הפסד.' : 'לצאת מהקרב?')) return;
    const x = id; stop(); lobby();
    try { await TF.rpc('tf_duel_leave', { p_id: x }); } catch {}
  }

  /* ---------------------------------------------------------------- after a round: both answers and the push */
  function reveal() {
    const l = D.log[shownLog]; shownLog++;
    const mine = meSide() === 1 ? l.a1 : l.a2, theirs = meSide() === 1 ? l.a2 : l.a1;
    const push = meSide() === 1 ? l.push : -l.push;
    view = `reveal${l.r}`;
    revealUntil = Date.now() + (D.status === 'done' ? 3200 : 5200);
    document.getElementById('ddock')?.remove(); document.body.classList.add('play');
    const before = { ...D, pos: l.pos - l.push, status: 'play', round: l.r }, after = D;
    D = before;
    app.innerHTML = `
      <section class="stage dstage">${headHTML()}${arenaHTML()}
        <div class="dpush ${push > 0 ? 'win' : push < 0 ? 'lose' : ''}">${push > 0 ? `דחיפה של ${push}! 💥` : push < 0 ? `נדחפת ${-push} אחורה` : 'אף אחד לא זז'}</div>
      </section>
      <section class="card">
        <p class="cat">${esc(l.prompt || '')}</p>
        <div class="dvs">
          <div class="dans me"><small>${esc(my('a'))} את/ה</small><b>${mine ? esc(mine.f || mine.w) : '—'}</b>${beltPill(mine ? mine.t : 0)}</div>
          <div class="dvsmid">מול</div>
          <div class="dans opp"><small>${esc(their('n'))} ${esc(their('a'))}</small><b>${theirs ? esc(theirs.f || theirs.w) : '—'}</b>${beltPill(theirs ? theirs.t : 0)}</div>
        </div>
      </section>`;
    place(false);
    D = after;
    requestAnimationFrame(() => requestAnimationFrame(() => { place(true); if (push) { TF.sfx('push', push); bump(push > 0 ? 'fMe' : 'fOpp'); } }));
    TF.say(`${mine ? mine.w : 'בלי תשובה'} מול ${theirs ? theirs.w : 'בלי תשובה'}. ${push > 0 ? `דחפת ${push}` : push < 0 ? `נדחפת ${-push}` : 'תיקו בסיבוב'}`);
    setTimeout(() => { if (!api.on || !D) return; if ((D.log || []).length > shownLog) reveal(); else if (D.status === 'done') drawEnd(); else { view = ''; drawRound(); } }, revealUntil - Date.now());
  }
  function bump(elId) { const f = document.getElementById(elId); if (!f) return; f.classList.remove('hit'); void f.offsetWidth; f.classList.add('hit'); }

  /* ---------------------------------------------------------------- the end */
  function drawEnd() {
    const won = D.winner === meSide(), draw = D.winner === 0;
    const key = `end:${D.rematch ? JSON.stringify(D.rematch) : ''}`;
    const listen = () => { if (D.mode !== 'bot' && api.on) { clearTimeout(pollT); pollT = setTimeout(poll, 2500); } };   // a rematch from the other side
    if (view === key) return listen();
    const firstTime = !view.startsWith('end');
    view = key;
    stop(); document.getElementById('ddock')?.remove(); document.body.classList.remove('play');
    if (firstTime) sessionStorage.removeItem('tf.duel.cur');
    const how = D.how === 'ko' ? (won ? `דחפת את ${their('n')} מחוץ לזירה!` : `${their('n')} דחף/ה אותך מחוץ לזירה`)
      : D.how === 'left' ? (won ? `${their('n')} יצא/ה מהקרב` : 'יצאת מהקרב')
      : D.how === 'draw' ? 'אף אחד לא הצליח לדחוף' : won ? 'דחפת רחוק יותר אחרי 7 סיבובים' : `${their('n')} דחף/ה רחוק יותר`;
    const rm = D.rematch;
    app.innerHTML = `
      <section class="stage dstage">${arenaHTML()}
        <div class="solvedword">${draw ? 'תיקו 🤝' : won ? 'ניצחת! 🏆' : 'הפסדת'}</div><div class="heatlab">${esc(how)}</div></section>
      <section class="card done">
        <h2>הסיבובים</h2>
        <ol class="drounds">${(D.log || []).map((l) => {
          const mine = meSide() === 1 ? l.a1 : l.a2, theirs = meSide() === 1 ? l.a2 : l.a1, p = meSide() === 1 ? l.push : -l.push;
          return `<li><small>${esc(l.prompt || '')}</small><div><span>${mine ? esc(mine.f || mine.w) : '—'} ${beltPill(mine ? mine.t : 0)}</span><b class="${p > 0 ? 'win' : p < 0 ? 'lose' : ''}"><bdi dir="ltr">${p > 0 ? `+${p}` : p}</bdi></b><span>${theirs ? esc(theirs.f || theirs.w) : '—'} ${beltPill(theirs ? theirs.t : 0)}</span></div></li>`;
        }).join('')}</ol>
        ${rm && !rm.mine ? `<div class="msg"><div class="info">${esc(their('n'))} רוצה קרב חוזר!</div></div>` : ''}
        <div class="dbtns">
          ${D.mode === 'bot' ? '<button class="btn main big" type="button" id="dAgain">עוד קרב מול הדחליל</button>'
            : D.how === 'left' && !rm ? '' : `<button class="btn main big" type="button" id="dAgain">${rm && !rm.mine ? 'יאללה, קרב חוזר' : rm && rm.mine ? 'מחכים ליריב…' : 'קרב חוזר'}</button>`}
          <button class="btn big" type="button" id="dShareRes">שיתוף התוצאה</button>
          <button class="btn big" type="button" id="dLobby">ללובי</button>
        </div>
      </section>
      <p class="acct"><button type="button" class="linkish" id="dHome">חזרה למשחק היומי</button></p>`;
    place(false);
    if (firstTime) {
      if (D.how === 'ko') TF.sfx('ko');
      setTimeout(() => TF.sfx(won ? 'finale' : draw ? 'hint' : 'give', 6), D.how === 'ko' ? 700 : 0);
      TF.shout(draw ? 'תיקו' : won ? 'ניצחת!' : 'הפסדת');
    }
    $('#dAgain')?.addEventListener('click', async () => {
      if (sending || (rm && rm.mine)) return; sending = true;
      try { const r = await TF.rpc('tf_duel_rematch', { p_id: id }); TF.sfx('start'); setDuel(r.id); }
      catch (e) { TF.toast(errText(e)); } finally { sending = false; }
    });
    $('#dShareRes').addEventListener('click', shareResult);
    $('#dLobby').addEventListener('click', () => lobby());
    $('#dHome').addEventListener('click', api.close);
    listen();
  }
  async function shareResult() {
    const won = D.winner === meSide();
    const line = (D.log || []).map((l) => { const p = meSide() === 1 ? l.push : -l.push; return p > 0 ? '🟩' : p < 0 ? '🟥' : '⬜'; }).join('');
    const text = `חוות חשיבה · דו קרב ⚔️\n${D.winner === 0 ? 'תיקו' : won ? `ניצחתי את ${their('n')}` : `${their('n')} ניצח/ה אותי`}${D.how === 'ko' ? ' בנוקאאוט' : ''}\n${line}\nbarusik.com/thinking-farm`;
    try { if (navigator.share) { await navigator.share({ text }); return; } } catch { return; }
    try { await navigator.clipboard.writeText(text); TF.toast('התוצאה הועתקה'); } catch { TF.toast(text); }
  }

  /* ---------------------------------------------------------------- is it there yet?
     Until supabase/thinking_farm_duel.sql has run, the database says it doesn't know the function and every way in stays hidden.
     (Someone who isn't signed in yet gets "permission denied" instead, and that means it is there.) */
  TF.rpc('tf_duel_record').then(() => true, (e) => !!e.pg && e.pg !== 'PGRST202').then((there) => document.body.classList.toggle('has-duel', there));

  /* ---------------------------------------------------------------- start from a link or a duel in progress */
  const q = new URLSearchParams(location.search), code = (q.get('duel') || '').trim();
  if (code) {
    q.delete('duel');
    history.replaceState(null, '', location.pathname + (q.toString() ? `?${q}` : '') + location.hash);
    setTimeout(() => api.open(code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8)), 0);
  } else if (sessionStorage.getItem('tf.duel.cur')) setTimeout(() => api.open(), 0);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && api.on && id) poll(); });
})();
