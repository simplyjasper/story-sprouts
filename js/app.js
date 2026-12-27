/* Story Sprouts · 故事芽芽 — © 2027 Jasper Ang. All rights reserved. */
(() => {
const D = window.STORIES, CL = window.CLIPS;
const $ = s => document.querySelector(s), app = $('#app');
const KEY = 'story-sprouts-v1';
const COLORS = ['#2f9e5a', '#ff6b6b', '#4cb4f0', '#8a63d2', '#f0a020', '#e8579b'];
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick = a => a[Math.random() * a.length | 0];

/* ---------- saved state (this device only) ---------- */
let S = {readers: [], cur: null, speed: 'normal', pinyin: true};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) {} };
const reader = () => S.readers.find(r => r.id === S.cur) || null;
function addReader(name) {
  const r = {id: 'r' + Date.now().toString(36), name: name.trim().slice(0, 20) || 'Reader', color: COLORS[S.readers.length % COLORS.length], stars: 0, done: {}};
  S.readers.push(r); S.cur = r.id; save(); return r;
}
function me() { return reader() || addReader('Reader') }
const starsFor = (lang, id) => (reader()?.done || {})[lang + '-' + id] || 0;

/* ---------- audio: recorded narration, device voice only as fallback ---------- */
const GAP = {slow: 1000, normal: 700, fast: 450};
let ac; const actx = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume() } catch (e) {} return ac };
addEventListener('pointerdown', actx, true);
const synth = window.speechSynthesis, bufs = {}; let seq = 0, playing = null, reading = false;
function sprite(g, sp) { const n = g + '-' + sp; return bufs[n] || (bufs[n] = fetch('audio/' + n + '.mp3', {cache: 'no-cache'}).then(r => { if (!r.ok) throw 0; return r.arrayBuffer() }).then(ab => new Promise((res, rej) => actx().decodeAudioData(ab, res, rej))).catch(() => { delete bufs[n]; return null })) }
async function clip(k) { const c = CL[k]; if (!c) return null; const sp = S.speed, b = await sprite(c.g, sp); if (!b) return null; const [o, d] = c[sp]; return {b, o, d, w: (c.W && c.W[sp]) || c.w.map(t => t * d / c.L)} }
function stopVoice() { seq++; if (playing) { try { playing.stop() } catch (e) {} playing = null } if (synth) try { synth.cancel() } catch (e) {} document.querySelectorAll('.reading,.w.on').forEach(e => e.classList.remove('reading', 'on')); setReading(false) }
function playClip(c, el, my) { return new Promise(res => { try { const a = actx(), s = a.createBufferSource(); s.buffer = c.b; s.connect(a.destination);
  const ws = el ? [...el.querySelectorAll('.w')] : []; let raf = 0, cur = -1; const t0 = a.currentTime + .02;
  const tick = () => { if (my !== seq) { ws.forEach(w => w.classList.remove('on')); return } const t = a.currentTime - t0; let i = -1; for (let j = 0; j < c.w.length; j++) if (t >= c.w[j]) i = j;
    if (i !== cur && ws.length === c.w.length) { if (ws[cur]) ws[cur].classList.remove('on'); if (ws[i]) ws[i].classList.add('on'); cur = i } raf = requestAnimationFrame(tick) };
  s.onended = () => { cancelAnimationFrame(raf); ws.forEach(w => w.classList.remove('on')); if (playing === s) playing = null; res() }; playing = s; s.start(t0, c.o, c.d); if (ws.length) raf = requestAnimationFrame(tick) } catch (e) { res() } }) }
function device(text, lang) { return new Promise(res => { if (!synth) return res(); try { const u = new SpeechSynthesisUtterance(text); u.lang = lang === 'zh' ? 'zh-CN' : 'en-US'; u.rate = .8; u.onend = u.onerror = () => res(); synth.speak(u); setTimeout(res, 8000) } catch (e) { res() } }) }
async function speak(list, lang) { stopVoice(); const my = seq; for (const [text, el] of list) { if (my !== seq) return; if (el) el.classList.add('reading'); const c = await clip(lang + '|' + text); if (my !== seq) return; c ? await playClip(c, el, my) : await device(text, lang); if (el) el.classList.remove('reading'); if (list.length > 1) await new Promise(r => setTimeout(r, GAP[S.speed])) } if (my === seq) setReading(false) }
function setReading(on) { reading = on; const b = $('#readBtn'); if (b) { b.innerHTML = on ? `<svg><use href="#stop"/></svg>${V.lang === 'zh' ? '停一停' : 'Stop'}` : `<svg><use href="#play"/></svg>${V.lang === 'zh' ? '读给我听' : 'Read to me'}` } }

/* ---------- sounds & confetti ---------- */
function tone(fs, dur = .16, gap = .09, vol = .12) { try { actx(); const t0 = ac.currentTime + .01; fs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; const s = t0 + i * gap; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + .015); g.gain.exponentialRampToValueAtTime(.001, s + dur); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + dur + .05) }) } catch (e) {} }
const sfx = {ok: () => tone([523, 659, 784, 1047]), no: () => tone([260, 200], .22, .13, .08), win: () => tone([523, 659, 784, 1047, 1319, 1568], .2, .08)};
const cv = $('#fx'), cx = cv.getContext('2d'); let parts = [], raf = 0; const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(n = 90) { if (reduce) return; const d = devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); const cols = ['#2f9e5a', '#7ed36a', '#ffc23c', '#ff6b6b', '#4cb4f0', '#8a63d2'];
  for (let i = 0; i < n; i++) parts.push({x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .4, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 5, r: Math.random() * 6 + 5, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: pick(cols)}); if (!raf) raf = requestAnimationFrame(step) }
function step() { cx.clearRect(0, 0, innerWidth, innerHeight); parts = parts.filter(p => p.y < innerHeight + 30); for (const p of parts) { p.vy += .38; p.x += p.vx; p.y += p.vy; p.a += p.va; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * .66); cx.restore() } raf = parts.length ? requestAnimationFrame(step) : 0 }

/* ---------- small renderers ---------- */
const PICS = window.PICS || {};
const scene = (id, lang, big) => { const k = (lang || V.lang || 'en') + '-' + id; if (PICS[k]) return `<img src="${big ? PICS[k] : PICS[k].replace('.jpg', '-s.jpg')}" alt="" ${big ? '' : 'loading="lazy"'} decoding="async">`;
  if (!SCENES[id]) return `<svg viewBox="0 0 400 250" ${big ? 'preserveAspectRatio="xMidYMid slice"' : ''} role="img" aria-label=""><defs><linearGradient id="ph-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf6e3"/><stop offset="1" stop-color="#e4f2dc"/></linearGradient></defs><rect width="400" height="250" fill="url(#ph-${id})"/><use href="#sprout" x="160" y="65" width="80" height="80" opacity=".55"/><text x="200" y="182" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" fill="#6b8f5e">Picture coming soon · 图画即将完成</text></svg>`;
  return `<svg viewBox="0 0 400 250" ${big ? 'preserveAspectRatio="xMidYMid slice"' : ''} role="img" aria-label="">${SCENES[id].split('id="sk"').join(`id="sk-${id}"`).split('url(#sk)').join(`url(#sk-${id})`)}</svg>` };
const icon = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
const stars3 = n => `<span class="stars3" aria-label="${n} of 3 stars">${[0, 1, 2].map(i => icon(i < n ? 'star' : 'star0')).join('')}</span>`;
const ruby = arr => { const out = []; for (const [c, p] of arr) { if (p) out.push(`<ruby class="w">${esc(c)}<rt>${esc(p)}</rt></ruby>`); else if (out.length && /^[。，！？、：”）]$/.test(c)) out[out.length - 1] = `<span class="nb">${out[out.length - 1]}${esc(c)}</span>`; else out.push(esc(c)) } return out.join('') };
const words = t => t.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ');
const av = r => `<span class="av" style="background:${r.color}">${esc((r.name || '?').trim().charAt(0).toUpperCase())}</span>`;
const LANG = {en: {name: 'English Stories', short: 'English', blurb: 'Short stories built from simple CVC words (cat, bug, sun) and first sight words.', flag: 'English'},
              zh: {name: '中文故事', short: '中文', blurb: '用一年级常用字写的小故事，每个字都有拼音，可以打开或关上。', flag: '中文 · 拼音'}};
const progress = lang => { const list = D[lang], r = reader(); const done = list.filter(s => (r?.done || {})[lang + '-' + s.id]).length; const st = list.reduce((a, s) => a + ((r?.done || {})[lang + '-' + s.id] || 0), 0); return {done, total: list.length, stars: st} };

/* ---------- views ---------- */
let V = {view: 'home'};
function header() {
  const r = reader(), cur = V.lang;
  return `<header class="bar"><div class="wrap">
  <a class="brand" href="#home" aria-label="Story Sprouts home"><svg><use href="#mark"/></svg><span><b>Story Sprouts</b><small>故事芽芽</small></span></a>
  <nav class="tabs" aria-label="Languages"><a href="#en" ${cur === 'en' ? 'aria-current="page"' : ''}>English</a><a href="#zh" class="zhf" ${cur === 'zh' ? 'aria-current="page"' : ''}>中文</a></nav>
  ${r ? `<button class="who-btn" data-act="readers" aria-label="Change reader">${av(r)}<span class="nm">${esc(r.name)}</span><span class="starn">${icon('star')}<b id="starN">${r.stars}</b></span></button>` : ''}
  </div></header>`;
}
function whoBox() {
  const r = reader();
  if (!S.readers.length) return `<div class="whobox"><h3>Who's reading today? · 谁来读故事？</h3>
    <form class="addrow" id="firstForm"><input id="firstName" maxlength="20" placeholder="Child's first name" aria-label="Child's first name" autocomplete="off"><button class="btn" type="submit">Let's read</button></form></div>`;
  return `<div class="whobox"><h3>Who's reading? · 谁在读？</h3><div class="chips">${S.readers.map(x => `<button class="rchip" data-act="setreader" data-v="${x.id}" aria-pressed="${x.id === S.cur}">${av(x)}${esc(x.name)}</button>`).join('')}
    <button class="rchip" data-act="readers" aria-label="Add or manage readers"><span class="av" style="background:var(--soft);color:var(--green-d)">+</span>Add</button></div></div>`;
}
function home() {
  const langCard = lang => { const p = progress(lang), L = LANG[lang], hero = lang === 'en' ? 'pig' : 'panda';
    return `<a class="lang" href="#${lang}"><div class="pic">${scene(hero, lang)}<span class="flag ${lang === 'zh' ? 'zhf' : ''}">${L.flag}</span></div>
    <div class="body"><h3 class="${lang === 'zh' ? 'zhf' : ''}">${L.name}</h3><p class="${lang === 'zh' ? 'zhf' : ''}">${L.blurb}</p>
    <div class="meter" aria-hidden="true"><i style="width:${p.done / p.total * 100}%"></i></div>
    <div class="row"><span>${p.done} of ${p.total} stories read · ${p.stars} ★</span><span class="btn" style="min-height:44px">${p.done ? 'Continue' : 'Start reading'} →</span></div></div></a>` };
  const steps = [['i-read', '#e7f6e3', '#2f9e5a', 'Read along', 'Tap “Read to me” and every word lights up as it’s spoken. Tap any sentence to hear it again.'],
                 ['i-q', '#fff3cf', '#b07800', 'Answer two questions', 'Tap the speaker to hear each question and its answers. A wrong answer just fades away so they can try again.'],
                 ['i-star', '#ffe3e3', '#d44a4a', 'Collect stars', 'Up to three stars per story. The bookshelf shows what’s been read, so it’s easy to pick up where they left off.']];
  const feats = [['i-voice', 'Natural narration', 'Every sentence is recorded and checked for correct pronunciation, including Chinese tones.'],
                 ['i-speed', 'Three reading speeds', 'Slow, Normal and Fast, so beginners can follow along and confident readers keep pace.'],
                 ['i-hl', 'Word-by-word highlighting', 'Connects each spoken word to the printed word, the core of early reading.'],
                 ['i-py', 'Pinyin on or off', 'Show pinyin while learning characters, hide it when they’re ready to read on their own.'],
                 ['i-kids', 'Siblings welcome', 'Add each child by name. Stars and progress are kept separately for every reader.'],
                 ['i-lock', 'Private by design', 'No sign-up, no ads, no tracking. Progress is saved only on this device.']];
  return `<main class="wrap">
  <section class="hero"><div>
    <h1>Little stories,<br><em>big readers.</em></h1>
    <p class="lede">Read-along picture stories in English and Chinese for children aged 5 to 7. Words light up as they’re read, and two quick questions check understanding.<span class="zhf">中英双语有声绘本，陪孩子一字一句读故事。</span></p>
    ${whoBox()}
  </div>
  <div class="art" aria-hidden="true"><div class="card c1">${scene('fox', 'en')}</div><div class="card c2">${scene('moon', 'zh')}</div><div class="card c3">${scene('duck', 'en')}</div><svg class="mascot" viewBox="0 0 120 120"><use href="#sprout"/></svg></div></section>
  <section class="sec" id="choose"><h2 class="sech">Choose a language <span class="zhf" style="color:var(--muted);font-size:.7em">选择语言</span></h2><p class="sub">${STORIES.en.length} stories in each, with pictures, narration and questions.</p>
    <div class="langs">${langCard('en')}${langCard('zh')}</div></section>
  <section class="sec"><h2 class="sech">How it works</h2><p class="sub">Five calm minutes a story: read, listen, answer.</p>
    <div class="steps">${steps.map(([ic, bg, fg, h, p]) => `<div class="step"><div class="ic" style="background:${bg};color:${fg}">${icon(ic)}</div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>
  <section class="sec"><div class="parents"><h2 class="sech">For grown-ups</h2><p class="sub">Made by a parent, for reading together or on their own.</p>
    <div class="feats">${feats.map(([ic, h, p]) => `<div class="feat"><svg style="color:var(--green)" aria-hidden="true"><use href="#${ic}"/></svg><div><b>${h}</b><span>${p}</span></div></div>`).join('')}</div></div></section>
  <footer class="foot"><span>© 2027 Jasper Ang · Story Sprouts 故事芽芽. All rights reserved.</span><span>Stories and pictures are original.</span></footer>
  </main>`;
}
function lib() {
  const lang = V.lang, list = D[lang], L = LANG[lang], p = progress(lang), r = reader();
  const next = list.findIndex(s => !(r?.done || {})[lang + '-' + s.id]);
  return `<main class="wrap"><section class="libhead"><div><h1 class="${lang === 'zh' ? 'zhf' : ''}">${L.name}</h1><p class="${lang === 'zh' ? 'zhf' : ''}">${L.blurb}</p></div>
  <div class="libstat"><div class="n"><span>${p.done} of ${p.total} read</span><span class="starn">${icon('star')}${p.stars}</span></div><div class="meter"><i style="width:${p.done / p.total * 100}%"></i></div>
  ${next >= 0 ? `<a class="btn" href="#${lang}-${next + 1}">${p.done ? 'Continue' : 'Start'}: #${next + 1} <span class="${lang === 'zh' ? 'zhf' : ''}">${esc(list[next].title)}</span></a>` : `<span style="font-weight:800;color:var(--green-d)">All stories read. Well done!</span>`}</div></section>
  <div class="grid">${list.map((s, i) => { const g = starsFor(lang, s.id); return `<a class="book" href="#${lang}-${i + 1}"><div class="pic">${scene(s.id, lang)}<span class="num">#${i + 1}</span>${g ? `<span class="badge">Read</span>` : ''}</div>
    <div class="meta"><b class="${lang === 'zh' ? 'zhf' : ''}">${esc(s.title)}</b>${stars3(g)}</div></a>` }).join('')}</div>
  <footer class="foot"><span>© 2027 Jasper Ang · Story Sprouts 故事芽芽</span><a href="#home">Back to overview</a></footer></main>`;
}
function qHTML(q, qi, st) {
  const zh = V.lang === 'zh', done = st.q[qi] === true;
  const t = zh ? ruby(q.py_q) : esc(q.q).replace('___', `<span class="blank">${done ? esc(q.opts[q.ans]) : '&nbsp;'}</span>`);
  return `<div class="q"><div class="qrow"><button class="say" data-act="sayq" data-v="${qi}" aria-label="${zh ? '听问题和答案' : 'Hear the question and answers'}">${icon('spk')}</button><div class="qtext">${qi + 1}. ${t}</div></div>
  <div class="opts">${q.opts.map((o, oi) => { const cls = done && oi === q.ans ? 'yes' : (st.wrong[qi] || []).includes(oi) ? 'no' : ''; return `<button class="opt ${cls}" data-act="ans" data-q="${qi}" data-o="${oi}" ${done || cls === 'no' ? 'disabled' : ''}>${zh ? ruby(q.py_opts[oi]) : esc(o)}</button>` }).join('')}</div></div>`;
}
function story() {
  const lang = V.lang, zh = lang === 'zh', list = D[lang], s = list[V.i], st = V.st, n = list.length, r = reader();
  const all = s.qs.every((_, i) => st.q[i] === true);
  const T = (e, z) => zh ? z : e;
  return `<main class="wrap storyw ${zh ? 'zhp' : ''} ${S.pinyin ? '' : 'nopy'}">
  <div class="navwrap"><nav class="snav" aria-label="Story navigation"><a class="btn ghost" href="#${lang}-${V.i}" ${V.i ? '' : 'disabled aria-disabled="true"'} aria-label="${T('Previous story', '上一个')}">◀ <span class="lbl">${T('Back', '上一个')}</span></a>
   <div class="mid"><a class="btn ghost" href="#${lang}">${T('All stories', '全部故事')}</a></div>
   <a class="btn" href="#${lang}-${V.i + 2}" ${V.i < n - 1 ? '' : 'disabled aria-disabled="true"'}><span class="lbl">${T('Next', '下一个')}</span> ▶</a></nav>
  <div class="strip" id="strip">${list.map((x, i) => `<a class="chip ${i === V.i ? 'cur' : ''}" href="#${lang}-${i + 1}" aria-label="${i + 1}. ${esc(x.title)}" ${i === V.i ? 'aria-current="page"' : ''}>${scene(x.id, lang)}<span class="cn">${i + 1}</span>${starsFor(lang, x.id) ? `<span class="ok">${icon('check')}</span>` : ''}</a>`).join('')}</div></div>
  <div class="story"><section class="card piccard">
    <div class="phead"><span class="tag">#${V.i + 1}</span><h1 id="ttl">${zh ? ruby(s.py_title) : words(s.title)}</h1>${zh ? `<button class="toggle" data-act="py" aria-pressed="${S.pinyin}">拼音<i></i></button>` : ''}</div>
    <div class="ppic">${scene(s.id, lang, true)}</div>
    <div class="player"><button class="btn" id="readBtn" data-act="readall">${icon('play')}${T('Read to me', '读给我听')}</button>
      <div class="spd" role="group" aria-label="${T('Reading speed', '朗读速度')}">${[['slow', T('Slow', '慢')], ['normal', T('Normal', '中')], ['fast', T('Fast', '快')]].map(([k, l]) => `<button data-act="speed" data-v="${k}" aria-pressed="${S.speed === k}">${l}</button>`).join('')}</div></div></section>
  <section class="card textcard"><div class="text" aria-label="Story">${s.lines.map((l, i) => `<button class="line" data-act="line" data-v="${i}">${zh ? ruby(s.py_lines[i]) : words(l)}</button>`).join('')}</div>

    <p class="hint">${T('Tip: tap any sentence to hear it.', '小提示：点一句话就能听。')}</p>
  </section>
  <aside class="qpanel">
    <section class="qcard" aria-label="Questions"><h2>${T('Questions', '想一想')} <small>${s.qs.filter((_, i) => st.q[i] === true).length} / ${s.qs.length}</small></h2>${s.qs.map((q, i) => qHTML(q, i, st)).join('')}</section>
    ${all ? `<section class="donecard"><svg class="m" viewBox="0 0 120 120" aria-hidden="true"><use href="#sprout"/></svg><h3>${T(`Well done, ${esc(r?.name || 'reader')}!`, `${esc(r?.name || '')}，真棒！`)}</h3>${stars3(st.score)}
      ${V.i < n - 1 ? `<a class="btn sun" href="#${lang}-${V.i + 2}">${T('Next story', '下一个故事')} ▶</a>` : `<a class="btn sun" href="#${lang}">${T('Back to all stories', '回到全部故事')}</a>`}</section>` : ''}
  </aside></div>
  <footer class="foot"><span>© 2027 Jasper Ang · Story Sprouts 故事芽芽</span><a href="#home">Overview</a></footer></main>`;
}
function readersModal() {
  return `<div class="modal" id="modal" role="dialog" aria-modal="true" aria-label="Readers"><div class="box"><h2>Who's reading? · 谁在读？</h2>
  <div class="rlist">${S.readers.map(x => `<div class="rline" ${x.id === S.cur ? 'aria-current="true"' : ''}><button class="pick" data-act="setreader" data-v="${x.id}">${av(x)}<span>${esc(x.name)}<br><small class="starn">${icon('star')}${x.stars}</small></span></button>${S.readers.length > 1 ? `<button class="del" data-act="delreader" data-v="${x.id}">${V.confirm === x.id ? 'Tap again to remove' : 'Remove'}</button>` : ''}</div>`).join('')}</div>
  <form class="addrow" id="addForm"><input id="addName" maxlength="20" placeholder="Add a reader's name" aria-label="New reader name" autocomplete="off"><button class="btn" type="submit">Add</button></form>
  <div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-act="closemodal">Done</button></div></div></div>`;
}

function render() {
  const body = V.view === 'story' ? story() : V.view === 'lib' ? lib() : home();
  app.innerHTML = header() + body + (V.modal ? readersModal() : '');
  document.documentElement.lang = V.lang === 'zh' ? 'zh-CN' : 'en';
  const c = document.querySelector('.chip.cur'); if (c) { const sr = $('#strip'); sr.scrollLeft = c.offsetLeft - sr.clientWidth / 2 + c.clientWidth / 2 }
  fitStory();
}
function fitStory() { const st = $('.story'); if (!st) return; document.documentElement.style.setProperty('--chrome', Math.round(st.getBoundingClientRect().top + scrollY + 14) + 'px') }
addEventListener('resize', fitStory);
function route() {
  stopVoice(); const h = location.hash.slice(1); let m;
  const modal = V.modal;
  if (h === 'en' || h === 'zh') V = {view: 'lib', lang: h};
  else if ((m = h.match(/^(en|zh)-(\d+)$/)) && +m[2] >= 1 && +m[2] <= D[m[1]].length) { V = {view: 'story', lang: m[1], i: +m[2] - 1, st: {q: {}, wrong: {}, score: 0}}; me(); preload() }
  else V = {view: 'home'};
  V.modal = modal && false; render(); scrollTo(0, 0);
  document.title = V.view === 'story' ? `${D[V.lang][V.i].title} · Story Sprouts` : V.view === 'lib' ? `${LANG[V.lang].name} · Story Sprouts` : 'Story Sprouts · 故事芽芽';
}
function preload() { const s = D[V.lang][V.i]; sprite(V.lang + '-' + s.id, S.speed); sprite(V.lang + '-x', S.speed); sprite(V.lang + '-opts', S.speed); if (V.lang === 'en') sprite('en-t', S.speed) }
function readAll() { if (reading) { stopVoice(); return } const s = D[V.lang][V.i]; const els = [...document.querySelectorAll('.line')]; setReading(true); speak([[s.title, $('#ttl')], ...s.lines.map((l, i) => [l, els[i]])], V.lang) }
function addStars(n) { const r = me(); r.stars += n; save(); const e = $('#starN'); if (e) e.textContent = r.stars }
function answer(qi, oi) {
  const lang = V.lang, s = D[lang][V.i], q = s.qs[qi], st = V.st; if (st.q[qi] === true) return;
  const PR = lang === 'zh' ? ['真棒！', '太好了！', '好厉害！', '你做到了！'] : ['Great job!', 'Super!', 'You did it!', 'Well done!'];
  if (oi === q.ans) {
    st.q[qi] = true; if (!(st.wrong[qi] || []).length) addStars(1); sfx.ok(); confetti(70);
    const all = s.qs.every((_, i) => st.q[i] === true);
    if (all) { const sc = 1 + s.qs.filter((_, i) => !(st.wrong[i] || []).length).length; st.score = sc; addStars(1); const r = me(), k = lang + '-' + s.id; r.done[k] = Math.max(r.done[k] || 0, sc); save() }
    render(); speak([[pick(PR)], [q.a], ...(all ? [[lang === 'zh' ? '你读完了这个故事！' : 'You finished the story!']] : [])], lang);
    if (all) setTimeout(() => { sfx.win(); confetti(140) }, 600);
  } else { (st.wrong[qi] = st.wrong[qi] || []).push(oi); sfx.no(); render(); speak([[lang === 'zh' ? '再试一次！' : 'Try again!']], lang) }
}
const ACT = {
  line: b => { const s = D[V.lang][V.i]; speak([[s.lines[+b.dataset.v], b]], V.lang) },
  readall: () => readAll(),
  sayq: b => { // read the question, then each answer still in play; once answered, only the right one
    const qi = +b.dataset.v, q = D[V.lang][V.i].qs[qi], done = V.st.q[qi] === true, wrong = V.st.wrong[qi] || [], el = b.closest('.q');
    const opts = q.opts.map((o, oi) => [o, el.querySelector(`.opt[data-o="${oi}"]`), oi]).filter(([, , oi]) => done ? oi === q.ans : !wrong.includes(oi));
    speak([[q.say || q.q, el.querySelector('.qtext')], ...opts.map(([o, e]) => [o, e])], V.lang) },
  ans: b => answer(+b.dataset.q, +b.dataset.o),
  py: () => { S.pinyin = !S.pinyin; save(); render() },
  speed: b => { stopVoice(); S.speed = b.dataset.v; save(); document.querySelectorAll('.spd button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === S.speed)); preload(); const s = D[V.lang][V.i]; speak([[s.lines[0], document.querySelector('.line')]], V.lang) },
  readers: () => { V.modal = true; V.confirm = null; render(); setTimeout(() => $('#addName')?.focus(), 30) },
  closemodal: () => { V.modal = false; render() },
  setreader: b => { S.cur = b.dataset.v; save(); V.modal = false; render() },
  delreader: b => { const id = b.dataset.v; if (V.confirm !== id) { V.confirm = id; render(); return } S.readers = S.readers.filter(r => r.id !== id); if (S.cur === id) S.cur = S.readers[0]?.id || null; V.confirm = null; save(); render() }
};
app.addEventListener('click', e => {
  const a = e.target.closest('a[disabled]'); if (a) { e.preventDefault(); return }
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; ACT[b.dataset.act]?.(b);
});
app.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'firstForm') { addReader($('#firstName').value || 'Reader'); render(); $('#choose')?.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'}) }
  if (e.target.id === 'addForm') { const v = $('#addName').value.trim(); if (v) { addReader(v); V.modal = false; render() } }
});
addEventListener('keydown', e => { if (e.key === 'Escape' && V.modal) { V.modal = false; render() }
  if (V.view === 'story' && !V.modal && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) { if (e.key === 'ArrowRight' && V.i < D[V.lang].length - 1) location.hash = `${V.lang}-${V.i + 2}`; if (e.key === 'ArrowLeft' && V.i > 0) location.hash = `${V.lang}-${V.i}` } });
addEventListener('hashchange', route);
route();
})();
