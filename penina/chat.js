/* Penina · chat reader. Runs only in the browser: opens a WhatsApp export (.txt or .zip), parses it,
   computes the statistics and prepares the short excerpt that goes to the report writer.
   © Bar Lvovski. All rights reserved. */
(function (root) {
  'use strict';

  /* ---------- zip: just enough to pull _chat.txt out of a WhatsApp export ----------
     Reads only the directory at the end and the one text entry, so an export "with media" of a few GB
     never has to fit in the phone's memory. ZIP64 is handled for exports over 4 GB. */
  const n64 = (dv, o) => dv.getUint32(o, true) + dv.getUint32(o + 4, true) * 4294967296;
  const bytes = async (blob, from, to) => new Uint8Array(await blob.slice(from, to).arrayBuffer());
  function decode(u8) {
    if (u8[0] === 0xff && u8[1] === 0xfe) return new TextDecoder('utf-16le').decode(u8);
    if (u8[0] === 0xfe && u8[1] === 0xff) return new TextDecoder('utf-16be').decode(u8);
    return new TextDecoder().decode(u8);
  }
  async function readZip(src) {
    const file = src instanceof Blob ? src : new Blob([src]), size = file.size;
    const tailFrom = Math.max(0, size - 65600), tail = await bytes(file, tailFrom, size), tdv = new DataView(tail.buffer);
    let e = -1;
    for (let i = tail.length - 22; i >= 0; i--) if (tdv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('zip');
    let count = tdv.getUint16(e + 10, true), cdSize = tdv.getUint32(e + 12, true), cdOff = tdv.getUint32(e + 16, true);
    if ((count === 0xffff || cdSize === 0xffffffff || cdOff === 0xffffffff) && e >= 20 && tdv.getUint32(e - 20, true) === 0x07064b50) {
      const at = n64(tdv, e - 20 + 8), h = await bytes(file, at, at + 56), hdv = new DataView(h.buffer);
      if (h.length >= 56 && hdv.getUint32(0, true) === 0x06064b50) { count = n64(hdv, 32); cdSize = n64(hdv, 40); cdOff = n64(hdv, 48); }
    }
    const cd = await bytes(file, cdOff, cdOff + cdSize), dv = new DataView(cd.buffer);
    const files = []; let p = 0;
    for (let n = 0; n < count && p + 46 <= cd.length; n++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true); let csize = dv.getUint32(p + 20, true), usize = dv.getUint32(p + 24, true);
      const nlen = dv.getUint16(p + 28, true), xlen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true);
      let local = dv.getUint32(p + 42, true);
      const name = new TextDecoder().decode(cd.subarray(p + 46, p + 46 + nlen));
      if (csize === 0xffffffff || usize === 0xffffffff || local === 0xffffffff) {
        for (let q = p + 46 + nlen, end = q + xlen; q + 4 <= end;) {
          const id = dv.getUint16(q, true), len = dv.getUint16(q + 2, true);
          if (id === 1) { let r = q + 4; if (usize === 0xffffffff) { usize = n64(dv, r); r += 8; } if (csize === 0xffffffff) { csize = n64(dv, r); r += 8; } if (local === 0xffffffff) local = n64(dv, r); break; }
          q += 4 + len;
        }
      }
      files.push({ name, method, csize, local });
      p += 46 + nlen + xlen + clen;
    }
    const txt = files.filter((f) => /\.txt$/i.test(f.name) && !/__MACOSX|(^|\/)\._/.test(f.name));
    const f = txt.find((x) => /_chat\.txt$/i.test(x.name)) || txt.sort((a, b) => b.csize - a.csize)[0];
    if (!f) throw new Error('no txt');
    const lh = await bytes(file, f.local, f.local + 30), ldv = new DataView(lh.buffer);
    if (lh.length < 30 || ldv.getUint32(0, true) !== 0x04034b50) throw new Error('zip');
    const start = f.local + 30 + ldv.getUint16(26, true) + ldv.getUint16(28, true);
    const data = file.slice(start, start + f.csize);
    if (f.method === 0) return decode(new Uint8Array(await data.arrayBuffer()));
    if (f.method !== 8) throw new Error('zip method');
    if (typeof DecompressionStream === 'undefined') throw new Error('nodeflate');
    return decode(new Uint8Array(await new Response(data.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()));
  }

  async function readFile(file) {
    const head = await bytes(file, 0, 4);
    if (head[0] === 0x50 && head[1] === 0x4b) return readZip(file);
    return decode(new Uint8Array(await file.arrayBuffer()));
  }

  /* ---------- parse ---------- */
  const INVIS = /[‎‏‪-‮⁦-⁩﻿]/g;
  const IOS = /^\[(\d{1,4})[./-](\d{1,2})[./-](\d{1,4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([AaPp]\.?\s?[Mm]\.?|ص|م|(?:לפנה|אחה)[״"]צ)?\]\s+([\s\S]+)$/;
  const AND = /^(\d{1,4})[./-](\d{1,2})[./-](\d{1,4}),?\s+(?:à\s+)?(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([AaPp]\.?\s?[Mm]\.?|ص|م|(?:לפנה|אחה)[״"]צ)?\s+[-–]\s+([\s\S]+)$/;
  const MEDIA = /(omitted|הושמט|לא נכלל|<attached:|‏?<.+>$|\.(jpg|jpeg|png|webp|opus|mp4|pdf) \(file attached\)|קובץ מצורף)/i;
  const DELETED = /^(this message was deleted|you deleted this message|ההודעה נמחקה|מחקת את ההודעה הזו|تم حذف هذه الرسالة|данное сообщение удалено|se eliminó este mensaje|ce message a été supprimé)\.?$/i;

  function parse(text) {
    const lines = text.replace(/\r\n?/g, '\n').replace(/[  ]/g, ' ').split('\n');
    const raw = [];
    for (let line of lines) {
      line = line.replace(INVIS, '');
      // Arabic-Indic digits and the Arabic comma in the date part
      if (/[٠-٩۰-۹،]/.test(line.slice(0, 40))) line = line.slice(0, 40).replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x6f0).replace(/،/g, ',') + line.slice(40);
      const m = line.match(IOS) || line.match(AND);
      if (m) {
        const rest = m[8]; const c = rest.indexOf(': ');
        // a name never has a line break and rarely passes 40 chars; anything else is a system line
        if (c > 0 && c < 60) raw.push({ d: [m[1], m[2], m[3]], h: +m[4], mi: +m[5], s: +(m[6] || 0), ap: m[7], who: rest.slice(0, c).trim(), text: rest.slice(c + 2) });
        else raw.push({ d: [m[1], m[2], m[3]], h: +m[4], mi: +m[5], s: +(m[6] || 0), ap: m[7], who: null, text: rest });
      } else if (raw.length && line) raw[raw.length - 1].text += '\n' + line;
    }
    // day/month order: Israel exports are day-first; switch only when the data says so
    let dmy = true, ymd = false;
    for (const r of raw) { if (+r.d[0] > 31) ymd = true; if (+r.d[1] > 12) dmy = false; }
    const msgs = [];
    for (const r of raw) {
      if (!r.who) continue;
      let [a, b, c] = r.d.map(Number); let y, mo, da;
      if (ymd) { y = a; mo = b; da = c; } else if (dmy) { da = a; mo = b; y = c; } else { mo = a; da = b; y = c; }
      if (y < 100) y += 2000;
      let h = r.h; if (r.ap) { const pm = /p|م|אחה/i.test(r.ap); if (pm && h < 12) h += 12; if (!pm && h === 12) h = 0; }
      const t = new Date(y, mo - 1, da, h, r.mi, r.s).getTime();
      if (isNaN(t)) continue;
      const text = r.text.trim();
      msgs.push({ t, who: r.who, text, media: MEDIA.test(text), deleted: DELETED.test(text) });
    }
    msgs.sort((a, b) => a.t - b.t);
    // someone not saved in the phone shows up as a phone number: give them a plain label instead, it never leaves the device
    const nums = new Map();
    for (const m of msgs) if (/^[\s+\d()\u200e\u200f-]{8,}$/.test(m.who) && /\d{3}/.test(m.who)) { if (!nums.has(m.who)) nums.set(m.who, '👤' + (nums.size + 1)); m.who = nums.get(m.who); }
    return msgs;
  }

  /* ---------- statistics ---------- */
  const EMOJI = /\p{Extended_Pictographic}(‍\p{Extended_Pictographic})*/gu;
  const LAUGH = /(ח{3,}|חחח|haha|hahaha|lol|lmao|xd|😂|🤣|ههه|ахах|хаха|jaja|mdr)/i;
  const SORRY = /(סליחה|סורי|מצטער|מצטערת|sorry|my bad|آسف|прости|извини|perdón|lo siento|désolé)/i;
  const LOVE = /(אוהב|אוהבת|❤️|❤|😍|🥰|love you|ily|أحبك|люблю|te quiero|je t'aime|t'aime)/i;
  const QUESTION = /\?\s*$|^(מה|למה|מתי|איפה|מי|איך|כמה|what|why|when|where|who|how)\b/i;
  const STOP = new Set(('את של על עם זה זו גם לא כן אני אתה את הוא היא אנחנו הם הן יש אין אבל או אם כי מה מי לי לך לו לה לנו שלי שלך שלו שלה רק עוד כל כבר אז פה שם היה הייתי יהיה טוב אוקי אוקיי סבבה ok okay the a an and or but to of in on for is it i you he she we they me my your that this was be are not no yes so just what with at have do like').split(' '));

  function stats(msgs) {
    const people = {}; const P = (n) => people[n] || (people[n] = { name: n, msgs: 0, words: 0, chars: 0, media: 0, deleted: 0, starts: 0, replies: [], night: 0, laughs: 0, sorry: 0, love: 0, questions: 0, doubles: 0, emojis: {}, vocab: {}, ignored: 0 });
    const hours = new Array(24).fill(0), weekdays = new Array(7).fill(0), days = new Set();
    const GAP = 6 * 3600e3; let prev = null, runStart = null;
    const allVocab = {};
    for (let i = 0; i < msgs.length; i++) {
      const m = msgs[i], p = P(m.who), dt = new Date(m.t);
      p.msgs++; hours[dt.getHours()]++; weekdays[dt.getDay()]++; days.add(dt.toDateString());
      if (dt.getHours() < 5) p.night++;
      if (m.media) p.media++; if (m.deleted) p.deleted++;
      if (!m.media && !m.deleted) {
        const w = m.text.split(/\s+/).filter(Boolean); p.words += w.length; p.chars += m.text.length;
        if (LAUGH.test(m.text)) p.laughs++; if (SORRY.test(m.text)) p.sorry++; if (LOVE.test(m.text)) p.love++; if (QUESTION.test(m.text)) p.questions++;
        for (const e of m.text.match(EMOJI) || []) p.emojis[e] = (p.emojis[e] || 0) + 1;
        for (let x of w) { x = x.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''); if (x.length < 3 || STOP.has(x) || /\d{3}/.test(x) || LAUGH.test(x)) continue; p.vocab[x] = (p.vocab[x] || 0) + 1; allVocab[x] = (allVocab[x] || 0) + 1; }
      }
      if (!prev || m.t - prev.t > GAP) {
        p.starts++;
        // the opener of the previous conversation got no answer from anyone else
        if (runStart != null && !msgs.slice(runStart, i).some((x) => x.who !== msgs[runStart].who)) P(msgs[runStart].who).ignored++;
        runStart = i;
      } else if (prev.who !== m.who) p.replies.push(m.t - prev.t);
      else if (m.t - prev.t > 20 * 60e3) p.doubles++; // wrote again after 20 minutes of silence
      prev = m;
    }
    const total = msgs.length;
    const list = Object.values(people).sort((a, b) => b.msgs - a.msgs);
    const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
    // signature words: used a lot by this person, relatively little by the others
    const signature = (p) => Object.entries(p.vocab).filter(([w, c]) => c >= 3).map(([w, c]) => [w, c / (allVocab[w] || 1) * Math.log(1 + c)]).sort((a, b) => b[1] - a[1]).slice(0, 6).map((x) => x[0]);
    let streak = 0, best = 0, last = null;
    for (const d of [...days].map((s) => new Date(s).getTime()).sort((a, b) => a - b)) { streak = last && d - last <= 36 * 3600e3 ? streak + 1 : 1; best = Math.max(best, streak); last = d; }
    const span = total ? msgs[total - 1].t - msgs[0].t : 0;
    return {
      total, from: total ? msgs[0].t : null, to: total ? msgs[total - 1].t : null, activeDays: days.size, spanDays: Math.round(span / 864e5) + 1, bestStreakDays: best,
      busiestHour: hours.indexOf(Math.max(...hours)), hours, weekdays,
      people: list.map((p) => ({
        name: p.name, msgs: p.msgs, share: +(p.msgs / total * 100).toFixed(1), avgWords: p.msgs ? +(p.words / Math.max(1, p.msgs - p.media - p.deleted)).toFixed(1) : 0,
        media: p.media, deleted: p.deleted, starts: p.starts, startedNoAnswer: p.ignored,
        medianReplyMin: median(p.replies) == null ? null : +(median(p.replies) / 60e3).toFixed(1),
        nightPct: +(p.night / p.msgs * 100).toFixed(1), laughs: p.laughs, sorry: p.sorry, love: p.love, questions: p.questions, doubleTexts: p.doubles,
        topEmojis: Object.entries(p.emojis).sort((a, b) => b[1] - a[1]).slice(0, 5).map((x) => x[0]),
        signatureWords: signature(p),
      })),
    };
  }

  /* ---------- excerpt for the writer: whole conversations spread across the history, private details masked ---------- */
  const mask = (s) => s.replace(/\b[\w.+-]+@[\w-]+\.[\w.]+\b/g, '[email]').replace(/https?:\/\/\S+/g, '[link]').replace(/(\+?\d[\d\s-]{7,}\d)/g, '[phone]').replace(/\b\d{9}\b/g, '[id]');
  /* the whole chat when it fits; otherwise whole days (the busiest first, then spread evenly), never cut mid-conversation */
  function excerpt(msgs, budget = 330000, cut = 500, newest = false) {
    const useful = msgs.filter((m) => !m.deleted);
    const pad = (n) => String(n).padStart(2, '0');
    const lines = []; let prevMedia = null;
    for (const m of useful) {
      if (m.media && prevMedia === m.who) continue; // a run of pictures from one person is one line
      prevMedia = m.media ? m.who : null;
      const d = new Date(m.t), day = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      const body = m.media ? '[media]' : mask(m.text).replace(/\n+/g, ' / ').slice(0, cut);
      lines.push({ day, s: `${day} ${pad(d.getHours())}:${pad(d.getMinutes())} | ${m.who}: ${body}` });
    }
    const total = lines.reduce((n, l) => n + l.s.length + 1, 0);
    if (total <= budget) return lines.map((l) => l.s).join('\n');
    if (newest) { let left = budget, i = lines.length; while (i > 0 && left > lines[i - 1].s.length + 1) left -= lines[--i].s.length + 1; return lines.slice(i).map((l) => l.s).join('\n'); }
    const days = new Map();
    for (const l of lines) { if (!days.has(l.day)) days.set(l.day, { size: 0, n: 0, rows: [] }); const g = days.get(l.day); g.rows.push(l.s); g.size += l.s.length + 1; g.n++; }
    const order = [...days.keys()], keep = new Set(); let used = 0;
    const take = (k) => { const g = days.get(k); if (keep.has(k) || used + g.size > budget) return; keep.add(k); used += g.size; };
    [...order].sort((a, b) => days.get(b).n - days.get(a).n).forEach((k) => { if (used < budget * 0.6) take(k); });
    for (let step = Math.max(1, Math.floor(order.length / 40)); step >= 1 && used < budget * 0.98; step = Math.floor(step / 2)) {
      for (let i = 0; i < order.length; i += step) take(order[i]);
      if (step === 1) break;
    }
    const out = []; let last = -2;
    order.forEach((k, i) => { if (!keep.has(k)) return; if (i !== last + 1) out.push('…'); out.push(...days.get(k).rows); last = i; });
    return out.join('\n').slice(0, budget);
  }

  /* the whole chat as it goes to Bar: the same lines with the same masking, nothing skipped (past 11 million characters, the oldest go) */
  const full = (msgs) => excerpt(msgs, 11e6, 4000, true);

  /* the whole job in one call: read, parse, count. Runs in a worker when it can, so a long chat never freezes the page */
  async function analyze(file) {
    const msgs = parse(await readFile(file));
    if (!msgs.length) throw new Error('bad');
    return msgs.length < 50 ? { n: msgs.length } : { n: msgs.length, stats: stats(msgs), excerpt: excerpt(msgs), full: full(msgs) };
  }
  const SRC = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : null;
  function open(file) {
    if (!SRC || typeof Worker === 'undefined') return analyze(file);
    return new Promise((res, rej) => {
      let w, done = false;
      const inline = () => { if (done) return; done = true; try { w && w.terminate(); } catch { /* gone */ } analyze(file).then(res, rej); };
      try { w = new Worker(SRC); } catch { return inline(); }
      w.onerror = (ev) => { ev.preventDefault && ev.preventDefault(); inline(); };
      w.onmessage = (ev) => {
        done = true; w.terminate(); const d = ev.data || {};
        if (d.ok) return res(d.out);
        const err = new Error(d.message || 'bad'); if (d.name === 'RangeError') err.name = 'RangeError'; rej(err);
      };
      w.postMessage(file);
    });
  }
  if (typeof document === 'undefined' && typeof self !== 'undefined' && typeof importScripts === 'function') {
    self.onmessage = async (ev) => {
      try { self.postMessage({ ok: true, out: await analyze(ev.data) }); }
      catch (e) { self.postMessage({ ok: false, name: e && e.name, message: String((e && e.message) || e) }); }
    };
  }

  root.PeninaChat = { readFile, parse, stats, excerpt, readZip, analyze, open };
})(typeof window !== 'undefined' ? window : globalThis);
