// 「後任」の電話の画面。物語の文と流れは scenes.js にあり、ここには持たない。見た目の土台は phone.css と mio.css
import { PEOPLE, HISTORY, EVENTS, PAGES, HIST, TOWN, MONEY, FORM, INTRO, ENDS, EXITS, ANSWERS, FACTS, CALLS, scenes } from "./scenes.js";

const $ = (s, r = document) => r.querySelector(s), app = $("#app"), BASE = document.body.dataset.story, KEY = "novel:kounin:haru:v1", WEEK = "日月火水木金土";
const el = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v != null && v !== false) {
    if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else if (k in n) n[k] = v; else n.setAttribute(k, v);
  }
  n.append(...kids.flat(3).filter(k => k != null && k !== false)); return n;
};
const btn = (cls, label, onclick, ...kids) => el("button", { type: "button", class: cls, "aria-label": label, onclick }, ...kids);
const svg = d => { const s = el("span", { class: "ic", "aria-hidden": "true" }); s.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`; return s; };
const I = {
  pin: "<path d='M12 21q7-7 7-12a7 7 0 0 0-14 0q0 5 7 12z'/><circle cx='12' cy='9' r='2.5'/>", moon: "<path d='M19 14.500A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.500z'/>",
  back: "<path d='M15 5l-7 7 7 7'/>", home: "<circle cx='12' cy='12' r='7'/>", bell: "<path d='M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4'/>", send: "<path d='M12 19V5M6 11l6-6 6 6'/>", search: "<circle cx='11' cy='11' r='6'/><path d='M16 16l4 4'/>",
  close: "<path d='M6 6l12 12M18 6L6 18'/>", check: "<path d='M5 13l4.5 4.500L19 7'/>", clock: "<circle cx='12' cy='12' r='8'/><path d='M12 8v4l3 2'/>", next: "<path d='M9 5l7 7-7 7'/>", heart: "<path d='M12 20Q3 14 4 8.5 5 5 8 5q3 0 4 3 1-3 4-3 3 0 4 3.5 1 5.5-8 11.500z'/>", copy: "<rect x='9' y='9' width='10' height='11' rx='2'/><path d='M15 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2'/>"
};
const APPS = {
  talk: ["メッセージ", "#e0705a", "<path d='M9 14q0-5 5-5h12q5 0 5 5v7q0 5-5 5h-8l-6 5v-5q-3-1-3-5z' fill='#fff'/>"],
  web: ["ブラウザ", "#4b9a92", "<circle cx='20' cy='20' r='11' fill='none' stroke='#fff' stroke-width='2.6'/><path d='M9 20h22M20 9q-7 11 0 22M20 9q7 11 0 22' fill='none' stroke='#fff' stroke-width='2.2'/>"],
  cam: ["カメラ", "#7d8a92", "<path d='M9 15h5l2-4h8l2 4h5v14H9z' fill='#fff'/><circle cx='20' cy='21.5' r='4.5' fill='#7d8a92'/>"],
  map: ["地図", "#e8efe0", "<path d='M8 28L32 14' stroke='#f0b64a' stroke-width='5'/><path d='M12 8v24M8 18h24' stroke='#fff' stroke-width='3.5'/><path d='M24 10a6 6 0 0 1 6 6q0 4-6 10-6-6-6-10a6 6 0 0 1 6-6z' fill='#d9503f'/><circle cx='24' cy='16' r='2.4' fill='#fff'/>"],
  cal: ["カレンダー", "#fff", "<rect x='9' y='10' width='22' height='21' rx='3' fill='#eef1f3'/><path d='M9 13a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v4H9z' fill='#d8574a'/><g fill='#54636d'><circle cx='15' cy='22' r='1.7'/><circle cx='20' cy='22' r='1.7'/><circle cx='25' cy='22' r='1.7'/><circle cx='15' cy='27' r='1.7'/><circle cx='20' cy='27' r='1.7'/></g>"],
  pay: ["さいふ", "#2f8f83", "<rect x='8' y='12' width='24' height='17' rx='3' fill='#fff'/><path d='M8 17h24' stroke='#2f8f83' stroke-width='3'/><circle cx='26.500' cy='24' r='2.2' fill='#2f8f83'/>"],
  pics: ["写真", "#f4f1ea", "<path d='M8 29l8-10 6 7 4-4 7 7z' fill='#7fa58c'/><circle cx='26' cy='14' r='4' fill='#e7a94b'/>"],
  phone: ["電話", "#4f9a5f", "<path d='M12 9l5 1 2 6-3 2q2 5 6 7l2-3 6 2 1 5q-1 3-5 3Q11 30 9 14q0-4 3-5z' fill='#fff'/>"],
  kata: ["カタライ", "#1d2733", "<path d='M10 20a10 9 0 1 1 5 8l-5 2 1.500-4.500A9 9 0 0 1 10 20z' fill='none' stroke='#9fd0c8' stroke-width='2.600' stroke-dasharray='4 3'/>"]
};
const icon = k => { const s = el("span", { class: "app-ic", style: `background:${APPS[k][1]}`, "aria-hidden": "true" }); s.innerHTML = `<svg viewBox="0 0 40 40">${APPS[k][2]}</svg>`; return s; };
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; }, hhmm = m => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}`;
const dayName = d => { const x = new Date(Date.UTC(2027, 1, d)); return `${x.getUTCMonth() + 1}月${x.getUTCDate()}日（${WEEK[x.getUTCDay()]}）`; }; // 日は「2月の何日目か」で持つ。31日なら3月3日になる

let S, phone, scr, T = 0, last = 0, touched = 0, comp = null, waiters = [], sound = true, playing = false, bannerAt = -1e9;
// log は選んだ言葉の記録。もう1台の電話（ナオ）で遊ぶときに、12番の返事として使う。id は後から変えない
const fresh = () => ({ scene: "noon", day: 2, min: 758, cap: 758, rate: .1, place: "専門学校", trip: null, locked: true, nav: [], notes: [], done: {}, weak: [], wavers: 0, log: [], events: [...EVENTS], hist: [...HIST], web: { q: "", page: null }, form: {}, cam: null, shots: [], money: [...MONEY], apps: ["web", "cam", "map", "cal", "pics", "phone"], acts: [], line: false, bond: 0, exits: [], flags: {}, end: null,
  th: Object.fromEntries(Object.entries(HISTORY).map(([k, ms]) => [k, { msgs: ms.map(([day, t, who, text]) => ({ day, min: mins(t), me: who === "me", who, text, read: true })), seen: ms.length, choices: [] }])) });
const store = (k, v) => { try { return v === undefined ? JSON.parse(localStorage.getItem(k)) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };

// ---- 時間 ----
// 待つ時間はすべてここで数える。ページが見えていないあいだは止める（電話がかかってきたときなどのため）
setInterval(() => {
  const n = performance.now(), dt = document.hidden || !playing ? 0 : Math.min(n - last, 300); last = n; if (!dt) return; T += dt;
  const was = Math.floor(S.min); S.min = Math.min(S.cap, S.min + dt / 1000 * S.rate); if (Math.floor(S.min) !== was) paintTime();
  if (here()?.k === "map") paintTrip();
  if (T - bannerAt > 7000) $(".banner", phone)?.classList.remove("on");
  for (const w of [...waiters]) { const r = w.test(); if (r !== undefined) { waiters = waiters.filter(x => x !== w); w.done(r); } }
}, 40);
const paintTime = () => document.querySelectorAll(".js-time").forEach(n => { n.textContent = hhmm(S.min); });
const hold = test => new Promise(done => waiters.push({ test, done }));
const wait = s => { const end = T + s * 1000; return hold(() => T >= end ? true : undefined); };
// 条件がそろえば true、idle 秒なにも操作がなければ false
const until = (ok, idle) => { const from = T; return hold(() => ok() ? true : comp?.busy || here()?.typing ? undefined : T - Math.max(from, touched) > idle * 1000 ? false : undefined); };
// 条件がそろうまで待つ。操作がないあいだ、idle 秒ごとに nudges を1つずつ行う。返事をしないことを「はい」とはみなさない
const need = async (ok, idle = 40, nudges = []) => { for (const f of nudges) { if (await until(ok, idle)) return; await f(); } await hold(() => ok() || undefined); };
const at = (t, cap = t, rate = .1) => { S.min = mins(t); S.cap = mins(cap); S.rate = rate; paintTime(); };

// ---- 音とバイブ ----
let ac; const tone = (f, t, len, v = .12) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0008, s + len); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + len); };
const play = f => { if (sound) try { ac ??= new AudioContext(); ac.resume(); f(); } catch { /* 鳴らせなくても遊べる */ } };
const buzz = p => { try { navigator.vibrate?.(p); } catch { /* 震えない端末もある */ } };
const chime = () => { play(() => { tone(1047, 0, .3); tone(1319, .13, .45); }); buzz(60); };

// ---- 通知とメッセージ ----
const here = () => S.locked ? null : S.nav.at(-1), covered = () => !!$(HIDES, phone);
const viewing = id => here()?.k === "thread" && here().id === id && !covered();
const appOf = id => PEOPLE[id].app ?? "talk";
function notify(n) {
  if (n.to && here()?.k === n.to.k && ["map"].includes(n.to.k) && !covered()) { S.notes = S.notes.filter(x => x.key !== n.key); buzz(20); return render(); }
  S.notes = S.notes.filter(x => !n.key || x.key !== n.key); S.notes.unshift({ day: S.day, min: S.min, ...n }); chime();
  phone.classList.add("buzz"); setTimeout(() => phone.classList.remove("buzz"), 420);
  if (S.locked) paintLock(); else { banner(S.notes[0]); if (!here()) render(); if ($(".notes", phone)) shade(); }
}
const remind = (title, to, text = "リマインダー") => notify({ app: "clock", title, text, to });
function clearNotes(v) { S.notes = S.notes.filter(n => !(n.to && n.to.k === v.k && n.to.id === v.id)); }
function say(id, text, who = id, more = {}) {
  const t = S.th[id], see = viewing(id); t.msgs.forEach(m => { m.read = true; }); t.msgs.push({ day: S.day, min: S.min, who, text, ...more }); t.typing = false;
  if (see) { t.seen = t.msgs.length; buzz(20); render("end"); } else notify({ app: appOf(id), title: PEOPLE[id].name, text: (PEOPLE[id].group ? PEOPLE[who].name + "：" : "") + (text ?? (more.img ? "写真を送信しました" : "")), to: { k: "thread", id } });
}
// 相手が読んで（既読がついて）から、入力中になる
async function type(id, gap = .7) { const t = S.th[id]; if (t.msgs.some(m => m.me && !m.read)) { t.msgs.forEach(m => { m.read = true; }); if (viewing(id)) render("end"); } await wait(Math.max(gap, .7)); t.typing = true; if (viewing(id)) render("end"); }
// 何か書きかけて、やめる
async function hesitate(id, secs) { await type(id); await wait(secs); S.th[id].typing = false; if (viewing(id)) render("end"); }
async function talk(id, lines) { for (const [s, text, who, more] of lines) { if (s > 1.5 && !PEOPLE[id].group && !PEOPLE[id].auto) { await wait(s * .2); await type(id, s * .2); await wait(s * .6); } else await wait(s); say(id, text, who, more); } }
const offer = (id, choices) => { S.th[id].choices = choices; if (viewing(id)) render("end"); };
const shut = id => { S.th[id].choices = []; if (comp?.id === id) comp = null; if (viewing(id)) render("end"); };

// ---- 選んで、打って、送る ----
// 選んだ言葉を一文字ずつ打つ。送る前なら、ほかの言葉を選び直せる。選び直しと長い間は「迷った回数」に数える
const waver = id => { S.wavers++; S.log.push({ id, waver: true }); };
async function choose(id, c) {
  if (comp?.busy) return; if (comp && comp.c !== c) waver(comp.c.id);
  const mine = comp = { id, c, text: "", busy: true }; if (viewing(id)) render("end");
  for (const ch of c.text) { await wait(.06); if (comp !== mine) return; mine.text += ch; paintComp(); }
  mine.busy = false; if (viewing(id)) render("end");
}
function send() {
  if (!comp || comp.busy) return; const { id, c } = comp, t = S.th[id];
  t.msgs.push({ me: true, who: "me", ...(c.img ? { img: c.img, alt: c.alt } : { text: c.text }), day: S.day, min: S.min, read: false }); t.seen = t.msgs.length; t.choices = []; S.done[c.id] = true; S.log.push({ id: c.id, sec: Math.round((T - t.from) / 1000) }); if (T - t.from > 25000) waver(c.id);
  if (c.weak && !S.weak.includes(c.weak)) S.weak.push(c.weak); comp = null; render("end");
}
const paintComp = () => { const n = $(".comp", scr); if (n) { n.firstChild.textContent = comp.text; n.classList.toggle("empty", !comp.text); } };

// ---- 画面の移り変わり ----
function open(v) { S.locked = false; $(".lock", phone)?.remove(); closeSheets(); S.nav = [{ k: v.k === "thread" ? appOf(v.id) : v.k === "form" ? "kata" : v.k }]; if (S.nav[0].k !== v.k) S.nav.push({ ...v }); render("end"); }
function go(v) { S.nav.push(v); render("end"); }
function back() { if ($(".sheet", phone)) return closeSheets(); if (S.nav.length) { if (here()?.k === "web" && S.web.page) S.web.page = null; else S.nav.pop(); render(); } }
function home() { closeSheets(); S.nav = []; render(); }
const closeSheets = () => phone.querySelectorAll(".sheet").forEach(n => n.remove());
const VIEWS = {}, bar = (title, ...r) => el("header", { class: "bar" }, S.nav.length > 1 || S.web.page && here().k === "web" ? btn("ib", "戻る", back, svg(I.back)) : null, el("h1", {}, title), r), scroll = (cls, ...k) => el("div", { class: "scroll " + cls }, el("div", { class: "in" }, ...k));
function render(to) {
  if (S.locked || !scr) return; const v = here(), s = $(".scroll", scr), top = s?.scrollTop, near = s && s.scrollHeight - s.scrollTop - s.clientHeight < 90, same = v && scr.dataset.v === v.k + v.id, f = document.activeElement?.dataset?.f;
  if (v?.k === "thread") { const t = S.th[v.id]; t.seen = t.msgs.length; } if (v) clearNotes(v);
  scr.className = "screen " + (v ? "app-" + (v.k === "thread" ? appOf(v.id) : v.k) : "home"); scr.dataset.v = v ? v.k + v.id : ""; scr.replaceChildren(...(v ? VIEWS[v.k](v) : homeView()));
  const n = $(".scroll", scr); if (n) n.scrollTop = v.k === "thread" && (!same || near) ? n.scrollHeight : same ? top : 0;
  if (f) $(`[data-f="${CSS.escape(f)}"]`, scr)?.focus({ preventScroll: true });
}
const unread = id => S.th[id].msgs.length - S.th[id].seen, unreadIn = k => Object.keys(S.th).filter(id => appOf(id) === k).reduce((a, id) => a + unread(id), 0);
const homeView = () => { const cell = k => { const n = k === "talk" || k === "kata" ? unreadIn(k) : 0; return btn("cell", APPS[k][0] + (n ? `、未読${n}件` : ""), () => { S.nav = [{ k }]; render(); }, icon(k), el("span", { class: "nm" }, APPS[k][0]), n ? el("i", { class: "badge" }, String(n)) : null); };
  return [el("div", { class: "h-top" }, el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, dayName(S.day))), el("div", { class: "grid" }, S.apps.map(cell)), el("div", { class: "dock" }, ["talk", "pay"].map(cell))]; };

// 通知の一覧などで隠れているあいだに変わったこと（打ち終わった言葉、届いた言葉や返事の候補）を、隠すものがなくなったときに描き直す
const HIDES = ".sheet,.off", unhide = new MutationObserver(ms => { if (ms.some(m => [...m.removedNodes].some(n => n.matches?.(HIDES))) && phone && !covered()) render(); });

// ---- ロック画面と通知 ----
const noteRow = n => btn("l-note", null, () => { if (S.bag) return; S.notes = S.notes.filter(x => x !== n); open(n.to ?? { k: "cal" }); }, icon(n.app), el("span", {}, el("b", {}, n.title), el("span", {}, n.text)), el("small", {}, n.day === S.day ? hhmm(n.min) : dayName(n.day).slice(-2, -1) + "曜"));
function paintLock() {
  $(".lock", phone)?.remove(); const today = S.events.filter(e => e[0] === S.day && mins(e[1]) >= S.min).slice(0, 2);
  phone.append(el("div", { class: "lock", role: "group", "aria-label": "ロック画面" }, el("div", { class: "l-top" }, el("span", {}, dayName(S.day)), el("b", { class: "js-time" }, hhmm(S.min)), el("span", { class: "place" }, svg(I.pin), el("span", { class: "sr" }, "現在地　"), S.place)),
    S.shown ? el("p", { class: "mind" }, S.shown) : null, today.length ? el("div", { class: "wid" }, today.length ? el("p", {}, el("small", {}, "このあとの予定"), today.map(e => el("span", {}, `${e[1]}　${e[2]}`))) : null) : null,
    el("div", { class: "l-notes" }, S.notes.map(noteRow)), btn("l-open", null, () => { S.locked = false; $(".lock", phone).remove(); S.nav = []; render(); }, "ロックを解除")));
}
function banner(n) { const b = $(".banner", phone); b.replaceChildren(icon(n.app), el("span", {}, el("b", {}, n.title), el("span", {}, n.text))); b.onclick = () => { b.classList.remove("on"); S.notes = S.notes.filter(x => x !== n); open(n.to ?? { k: "cal" }); }; b.classList.add("on"); bannerAt = T; }
function shade() { closeSheets(); const n = el("div", { class: "sheet top notes", role: "dialog", "aria-label": "通知", onclick: e => e.target === n && n.remove() }, el("div", { class: "panel" }, el("header", {}, el("h2", {}, "通知"), btn("ib", "閉じる", () => n.remove(), svg(I.close))), el("div", { class: "body" }, S.notes.length ? S.notes.map(noteRow) : el("p", { class: "note" }, "通知はありません")))); phone.append(n); }
// ハルの胸のうち。次に電話を見るとき（ロック画面）か、伏せているあいだに、1度だけ出る
const think = text => { S.mind = text; }, mind = () => S.mind ? el("p", { class: "mind" }, S.mind) : null;
async function sleep(day, time, cap = time, place = S.place) {
  comp = null; const n = el("div", { class: "off" }); phone.append(n); $(".banner", phone).classList.remove("on"); closeSheets(); await wait(1.1);
  S.day = day; S.place = place; S.trip = null; S.locked = true; S.nav = []; S.web = { q: "", page: null }; scr.replaceChildren(); at(time, cap); S.shown = S.mind; S.mind = null; paintLock(); await wait(.7); n.classList.add("bye"); await wait(.5); n.remove(); touched = T;
}
// 移動。地図の現在地は、時計の進みに合わせて動く
function depart(to, path, dep, arr, how) { S.trip = { to, path, dep: mins(dep), arr: mins(arr), how }; at(dep, arr); notify({ key: "trip", app: "map", title: `${to}へ移動中`, text: `到着予定 ${arr}　${how}`, to: { k: "map" } }); }
function arrive() { S.shown = null; const t = S.trip; S.min = S.cap = t.arr; t.done = true; S.place = t.to; paintTime(); notify({ key: "trip", app: "map", title: t.to, text: "到着しました", to: { k: "map" } }); }
async function trip(to, path, dep, arr, how, secs) { depart(to, path, dep, arr, how); await until(() => here()?.k === "map", 4); at(dep, arr, (mins(arr) - mins(dep)) / secs); await wait(secs); arrive(); await wait(2.2); }

// 人と話しているあいだ。スマホは手の中になく、時刻だけが進む
async function facedown(mode, time, secs) {
  comp = null; closeSheets(); $(".banner", phone).classList.remove("on"); const n = el("div", { class: "off down", role: "status" }, el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, mode), mind()); phone.append(n); S.mind = S.shown = null;
  S.cap = mins(time); S.rate = 0; await wait(1); S.rate = (S.cap - S.min) / secs; await wait(secs); S.min = S.cap; S.locked = true; S.nav = []; scr.replaceChildren(); paintLock(); await wait(.8); n.classList.add("bye"); await wait(.4); n.remove(); touched = T;
}
// 証拠品の袋に入った電話。触っても開かない
const bag = on => { phone.classList.toggle("bagged", on); S.bag = on; };
// 知らないだれかの電話
async function stranger(day, time, name, lines) {
  const n = el("div", { class: "lock other", role: "group", "aria-label": "別の電話" }, el("div", { class: "l-top" }, el("span", {}, dayName(day)), el("b", {}, time)), el("div", { class: "l-notes" })); phone.append(n); await wait(3);
  for (const x of lines) { chime(); $(".l-notes", n).prepend(el("div", { class: "l-note in" }, icon("talk"), el("span", {}, el("b", {}, name), el("span", {}, x)))); await wait(5); }
}

// ---- アプリ ----
const face = p => el("span", { class: "face", style: `background:${p.color}`, "aria-hidden": "true" }, p.face);
const said = m => m.text ?? (m.img ? "写真" : "");
const list = k => [bar(APPS[k][0]), scroll("list", Object.keys(S.th).filter(id => appOf(id) === k && S.th[id].msgs.length).sort((a, b) => { const x = S.th[a].msgs.at(-1), y = S.th[b].msgs.at(-1); return y.day - x.day || y.min - x.min; }).map(id => { const p = PEOPLE[id], m = S.th[id].msgs.at(-1), n = unread(id); if (k === "kata" && m.day < S.day) return btn("row", null, () => go({ k: "thread", id }), face(p), el("span", { class: "tx" }, el("b", {}, p.name), el("span", {}, "メッセージは消えました"))); return btn("row", null, () => go({ k: "thread", id }), face(p), el("span", { class: "tx" }, el("b", {}, p.name), el("span", {}, said(m))), el("span", { class: "side" }, el("time", {}, m.day === S.day ? hhmm(m.min) : dayName(m.day).slice(0, -3)), n ? el("i", { class: "badge" }, String(n)) : null)); }))];
VIEWS.talk = () => list("talk"); VIEWS.kata = () => list("kata");
VIEWS.thread = ({ id }) => {
  const p = PEOPLE[id], t = S.th[id], rows = []; let prev;
  for (const m of t.msgs) { if (appOf(id) === "kata" && m.day < S.day) continue;
    if (prev?.day !== m.day) rows.push(el("p", { class: "day" }, dayName(m.day))); const cont = prev && prev.day === m.day && prev.who === m.who;
    const body = m.img ? el("img", { class: "sent", src: BASE + m.img, alt: m.alt, onload: () => { if (viewing(id)) { const s = $(".scroll", scr); s.scrollTop = s.scrollHeight; } } }) : el("span", { class: "bb" }, m.text);
    rows.push(el("div", { class: "msg" + (m.me ? " me" : "") + (cont ? " cont" : "") }, m.me ? null : face(PEOPLE[m.who]), el("div", { class: "wrap" }, p.group && !m.me && !cont ? el("small", {}, PEOPLE[m.who].name) : null, body, m.link ? btn("main", null, () => LINKS[m.link.to](), m.link.text) : null), el("small", {}, m.me && m.read ? el("span", {}, "既読") : null, hhmm(m.min)))); prev = m;
  }
  const mine = comp?.id === id ? comp : null, cs = t.choices, can = mine && !mine.busy;
  const chips = mine?.busy ? cs.map(c => el("span", { class: "chip wait" }, c.label ?? c.text)) : cs.map(c => btn("chip" + (mine?.c === c ? " on" : ""), null, () => choose(id, c), c.label ?? c.text));
  const box = el("div", { class: "comp" + (mine?.text ? "" : " empty"), role: "textbox", "aria-readonly": "true", "aria-label": "入力欄" }, el("span", {}, mine?.text ?? ""), mine ? el("i", { class: "caret" }) : null);
  chips.forEach((c, i) => c && c.setAttribute("data-f", "c" + i));
  return [bar(p.name), scroll("thread", appOf(id) === "kata" ? el("p", { class: "day fade" }, "メッセージは24時間で消えます") : appOf(id) === "phone" ? el("p", { class: "day fade" }, "通話を文字で表示しています") : null, rows, t.typing ? el("p", { class: "typing", role: "status" }, el("i"), el("i"), el("i"), el("span", { class: "sr" }, "入力中")) : null), (p.auto || appOf(id) === "phone") && !cs.length ? el("p", { class: "nosend" }, appOf(id) === "phone" ? (t.typing ? "通話中" : "") : "このアカウントには返信できません") : el("div", { class: "foot" }, cs.length ? el("div", { class: "picks" }, chips) : null, el("div", { class: "write" }, box, el("button", { type: "button", class: "ib go", "aria-label": "送信", "data-f": "send", disabled: !can, onclick: send }, svg(I.send))))];
};
VIEWS.cal = () => [bar("カレンダー"), scroll("list", [...new Set(S.events.map(e => e[0]))].filter(d => d >= S.day).sort((a, b) => a - b).map(d => el("section", { class: "visit" }, el("h3", {}, dayName(d) + (d === S.day ? "　今日" : "")), S.events.filter(e => e[0] === d).sort((a, b) => mins(a[1]) - mins(b[1])).map(e => el("p", {}, el("time", {}, e[1]), e[2])))))];
VIEWS.cam = () => {
  const go = () => { if (!S.cam) return; S.shots.push(S.cam); S.cam = null; S.done.shot = true; phone.append(el("div", { class: "flash" })); setTimeout(() => $(".flash", phone)?.remove(), 450); render(); };
  return [el("div", { class: "finder" }, S.cam ? el("img", { src: BASE + S.cam.img, alt: S.cam.alt }) : el("p", {}, S.shots.length ? "撮影しました" : "机の上が写っている")), el("div", { class: "shoot" }, S.shots.length ? el("img", { src: BASE + S.shots.at(-1).img, alt: "撮った写真" }) : el("span"), btn("shutter", "撮影", go), el("span"))];
};
VIEWS.pics = () => [bar("写真"), scroll("pics", S.shots.length ? [...S.shots].reverse().map(p => el("img", { src: BASE + p.img, alt: p.alt })) : el("p", { class: "count" }, "写真はありません"))];
VIEWS.pay = () => { const total = S.money.reduce((a, m) => a + m[2], 0), yen = n => Math.abs(n).toLocaleString("ja-JP") + "円"; return [bar("さいふ"), scroll("list", el("div", { class: "bal" }, el("small", {}, "残高"), el("b", {}, yen(total))), [...S.money].reverse().filter(m => m[1]).map(([d, name, n]) => el("div", { class: "row flat" }, el("span", { class: "tx" }, el("b", {}, name), el("span", {}, dayName(d))), el("b", { class: n > 0 ? "in-yen" : "" }, (n > 0 ? "+" : "−") + yen(n)))))]; };
const alongside = (path, k) => { const seg = path.slice(1).map((p, i) => [path[i], p, Math.hypot(p[0] - path[i][0], p[1] - path[i][1])]); let d = seg.reduce((a, s) => a + s[2], 0) * k; for (const [a, b, l] of seg) { if (d <= l) return [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l]; d -= l; } return path.at(-1); };
const whereAmI = () => { const t = S.trip; return t ? alongside(t.path, t.done ? 1 : Math.min(1, Math.max(0, (S.min - t.dep) / (t.arr - t.dep)))) : TOWN[S.place]; };
const paintTrip = () => $(".me-pin", scr)?.setAttribute("transform", `translate(${whereAmI().join(" ")})`);
VIEWS.map = () => {
  const t = S.trip, m = el("div", { class: "town-map" }), goal = t?.to ?? S.place;
  m.innerHTML = `<svg viewBox="0 0 390 540" preserveAspectRatio="xMidYMid slice" role="img" aria-label="町の地図"><rect width="390" height="540" fill="#edf0e6"/><path d="M-10 330Q60 310 130 325T260 312 400 330V356Q300 336 200 346T-10 352z" fill="#a9cfe0"/><path d="M100 130h80v100h-80zM225 20h70v64h-70zM20 410h48v40H20z" fill="#d3e3c1"/><g stroke="#fff" stroke-width="15" fill="none"><path d="M80 0V540M200 0V540M320 0V540M0 110H390M0 250H390M0 390H390M0 470H390"/></g><path d="M0 60L390 30" stroke="#b9bfc4" stroke-width="7" stroke-dasharray="14 6"/>${t ? `<path d="M${t.path.map(p => p.join(" ")).join("L")}" fill="none" stroke="#3b7ea6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : ""}${Object.entries(TOWN).map(([n, [x, y, dy = -17]]) => `<g transform="translate(${x} ${y})"><circle r="8" fill="${n === goal ? "#c4523c" : "#5b6b7c"}" stroke="#fff" stroke-width="3"/><text y="${dy}" text-anchor="middle" font-size="15" font-weight="700" fill="#27333a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></g>`).join("")}<g class="me-pin"><circle class="halo" r="22" fill="#2f7fd0" opacity=".25"/><circle r="10" fill="#2f7fd0" stroke="#fff" stroke-width="4"/></g></svg>`;
  queueMicrotask(paintTrip); return [bar("地図"), m, el("div", { class: "eta", role: "status" }, el("b", {}, goal), el("span", {}, !t ? "現在地" : t.done ? "到着しました" : `到着予定 ${hhmm(t.arr)}　${t.how}`), S.acts.length ? el("div", { class: "acts" }, S.acts.map((a, i) => btn("main" + (i ? " sub2" : ""), null, () => { if (a.go) return go({ k: a.go }); S.acts = []; S.done[a.id] = true; S.log.push({ id: a.id }); render(); }, a.label))) : null)];
};
VIEWS.web = () => {
  const w = S.web, pg = w.page === "now" ? { id: "now", look: "town", site: "みどり野新聞", title: S.headline[0], body: S.headline.slice(1) } : PAGES.find(p => p.id === w.page); if (pg) S.done["page:" + pg.id] = true;
  const find = async q => { if (!q.trim()) return; document.activeElement?.blur(); w.q = q.trim(); w.asked = w.q; w.page = null; w.focus = false; S.done.searched = true; if (!S.hist.includes(w.q)) S.hist.unshift(w.q); render(); };
  const type = async q => { w.focus = false; for (let i = 1; i <= q.length; i++) { await wait(.07); const n = $(".url input", scr); if (n) n.value = q.slice(0, i); } find(q); };
  const input = el("input", { type: "search", value: w.q, placeholder: "検索", "aria-label": "検索", autocomplete: "off", "data-f": "q", oninput: e => { w.q = e.target.value; }, onfocus: () => { if (!w.focus) { w.focus = true; S.done.history = true; if (!w.page) { const n = $(".scroll", scr); n.replaceWith(VIEWS.web()[1]); } } } });
  const head = el("form", { class: "url", onsubmit: e => { e.preventDefault(); find(input.value); } }, S.web.page ? btn("ib", "戻る", back, svg(I.back)) : svg(I.search), input), body = [];
  if (pg) body.push(site(pg));
  else if (w.focus || !w.asked) { if (w.focus) { body.push(el("h2", { class: "sub" }, "前に調べたこと"), S.hist.map(h => btn("row hist", null, () => type(h), svg(I.clock), el("span", { class: "tx" }, el("span", {}, h))))); } else body.push(el("p", { class: "count" }, "上の欄を押して、調べたいことを書きます。")); }
  else { const hit = PAGES.filter(p => (!p.from || S.day >= p.from) && new RegExp(p.match).test(w.asked)); body.push(el("p", { class: "count" }, hit.length ? `「${w.asked}」の検索結果` : `「${w.asked}」に一致するページは見つかりませんでした。`), hit.map(p => p.care ? el("p", { class: "care" }, p.care) : btn("res", null, () => { w.page = p.id; render(); }, el("small", {}, p.url), el("b", { class: p.old ? "old" : "" }, p.title), el("span", {}, p.desc), p.old ? el("small", {}, "前に見たページ") : null))); }
  return [head, scroll("list", body)];
};
const site = p => el("div", { class: "site " + p.look }, el("div", { class: "mast" }, p.site), el("article", {}, el("h1", {}, p.title), p.body.map(b => typeof b === "string" ? el("p", {}, b) : b.call ? btn("main", null, () => call(b.call), b.text) : el("ul", {}, b.map(x => el("li", {}, x))))));

// ---- 電話 ---- 話したことは、文字で出る。S.line が立っている場面では物語が受け、それ以外は CALLS の短いやり取りになる
// 相談の窓口は、平日の日中だけ。時間の外では、物語の場面でも案内の声になる
const shutNow = who => (who === "police" || who === "office") && (S.day % 7 === 6 || S.day % 7 === 0 || S.min < 540 || S.min >= (who === "office" ? 1020 : 1035));
const call = who => {
  const id = who === "mom" ? "momtel" : who; if (S.calling) return go({ k: "thread", id: S.calling }); S.log.push({ id: "call:" + who });
  if (S.line && who !== "office" && !shutNow(who)) { S.done["call:" + who] = true; return go({ k: "thread", id }); }
  S.calling = id; go({ k: "thread", id }); CALLS[who](G, shutNow(who)).finally(() => { S.calling = false; });
};
VIEWS.phone = () => [bar("電話"), scroll("list", [["mom", "お母さん", "携帯"], ["office", "学校 事務室", "平日 9:00〜17:00"], ["police", "警察の相談", "#9110"], ["emergency", "緊急の通報", "110"]].map(([id, a, b]) => btn("row", a + "に電話", () => call(id), el("span", { class: "tx" }, el("b", {}, a), el("span", {}, b)), svg("<path d='M6 4l3 1 1 4-2 1.500q1.500 3.500 5 5l1.500-2 4 1 .5 3q0 2-3 2Q6 18 4 7q0-2.500 2-3z'/>"))))];

// ---- アプリを足す、登録する ----
const LINKS = {
  app: () => { if (S.apps.includes("kata")) return open({ k: "thread", id: "kino2" }); closeSheets(); const n = el("div", { class: "sheet", role: "dialog", "aria-label": "アプリの追加" }, el("div", { class: "panel" }, el("header", {}, icon("kata"), el("h2", {}, "カタライ")), el("div", { class: "body" }, el("p", {}, "話したことが、24時間で消えるメッセージアプリ。"), btn("main", null, () => { S.apps.push("kata"); S.done.app = true; S.log.push({ id: "app" }); n.remove(); home(); }, "追加する"), btn("main sub2", null, () => { waver("app"); n.remove(); }, "いまはやめておく")))); phone.append(n); $(".main", n).focus({ preventScroll: true }); },
  form: () => go({ k: "form" })
};
VIEWS.form = () => {
  const f = S.form, full = FORM.every(x => f[x.id]);
  const fill = async x => { if (f.now || f[x.id]) return; if (x.img) { f[x.id] = x.img; return render(); } f.now = x.id; let t = ""; render(); for (const ch of x.value) { await wait(.07); t += ch; const n = $(".fld .ty", scr); if (n) n.textContent = t; } f[x.id] = x.value; f.now = null; S.done["f:" + x.id] = true; render(); };
  if (f.sent) return [bar("ご登録"), scroll("pad form", el("p", { class: "doneform" }, svg(I.check), "登録が完了しました"))];
  return [bar("ご登録"), scroll("pad form", el("p", { class: "tiny" }, "すべての項目を入力してください"), FORM.map(x => [el("h2", {}, x.name), f[x.id] ? el("div", { class: "fld" }, x.img ? el("img", { class: "idc", src: BASE + x.img, alt: x.alt }) : f[x.id], btn("txt", x.name + "を消す", () => { delete f[x.id]; waver("f:" + x.id); render(); }, "消す")) : f.now === x.id ? el("div", { class: "fld" }, el("span", { class: "ty" }), el("i", { class: "caret" })) : btn("fld put", null, () => fill(x), x.img ? "写真を選ぶ" : "入力する")]),
    el("button", { type: "button", class: "main", disabled: !full, onclick: () => { f.sent = S.done.form = true; S.log.push({ id: "form" }); render(); } }, "登録する"))];
};

// ---- 始まりと終わり ----
const page = (...k) => { playing = false; phone = scr = null; app.replaceChildren(el("div", { class: "desk dark" }, ...k)); scrollTo(0, 0); };
function soundBox() { const c = el("input", { type: "checkbox", checked: sound, onchange: e => { sound = e.target.checked; } }); return el("label", { class: "snd" }, c, "通知音を鳴らす"); }
function intro() { page(el("div", { class: "intro" }, el("h1", {}, INTRO.title), INTRO.body.map(t => el("p", {}, t)), el("ul", { class: "how" }, INTRO.how.map(t => el("li", {}, t))), soundBox(), btn("ask", null, () => { S = fresh(); run(); }, INTRO.button))); }
function resume(old) { page(el("div", { class: "scene fin" }, el("h1", {}, INTRO.title), el("p", {}, `${dayName(old.day)}まで進んでいます`), soundBox(), btn("ask", null, () => { S = old; run(); }, "続きから"), btn("ask sub", null, () => { store(KEY, null); intro(); }, "はじめから"))); }
// 終わったあと。名簿の12番の行、通った出口、実際のこと、相談先
function after() {
  const e = ENDS[S.end], rows = [["番号", "12"], ["呼び名", "ハル"], ["紹介", "8番"], ["弱いところ", S.weak.join("、") || "（空欄）"], ["受け取ったもの", S.form.sent ? "学生証、実家の住所、母親の名前" : "なし"], ["メモ", S.flags.alone ? "1人暮らし。まだある" : "（空欄）"], ["迷った回数", S.wavers + "回"], ["約束した3万円", "払わない"], ["残り", "0"]];
  page(el("div", { class: "aft" }, el("p", { class: "tiny" }, "結末"), el("h1", {}, e.title), e.text.map(t => el("p", { class: "q2" }, t)),
    el("h2", {}, "もう1台の電話にあった、名簿の12番"), el("section", { class: "roll gone" }, el("dl", {}, rows.map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b))))), el("p", {}, S.exits.includes("refuse") ? "ハルの行は、ほとんど空欄のまま消されました。" : "優しい返事を書いていた人は、ハルの話を、この欄に書き写していました。"),
    el("h2", {}, "出口は、毎日ありました"), el("ol", { class: "exits" }, EXITS.map(([id, day, text]) => el("li", { class: S.exits.includes(id) ? "took" : "" }, el("b", {}, day), el("span", {}, text), el("small", {}, S.exits.includes(id) ? "ここで降りた" : S.flags["seen:" + id] ? "通りすぎた" : "")))),
    el("h2", {}, "素朴な疑問の、ほんとうの答え"), el("div", { class: "answers" }, ANSWERS.map(a => { const asked = S.log.some(l => a.ids.includes(l.id)); return el("section", {}, el("h3", {}, a.q, el("small", { class: asked ? "asked" : "" }, asked ? "聞いた" : "聞かなかった")), asked ? el("p", { class: "said" }, `「${a.said}」`) : null, el("p", {}, a.truth)); })),
    el("h2", {}, FACTS.title), FACTS.body.map(([t, src, url]) => el("p", { class: "fact" }, t, src ? el("a", { href: url, target: "_blank", rel: "noopener" }, src) : null)),
    el("section", { class: "helpbox" }, el("h2", {}, FACTS.help.title), FACTS.help.body.map(t => el("p", {}, t))), el("p", { class: "tiny" }, FACTS.note),
    btn("ask", null, () => { store(KEY, null); location.reload(); }, "もう一度、はじめから")));
}
const G = { get S() { return S; }, wait, until, need, at, notify, say, talk, hesitate, think, offer, shut, sleep, trip, depart, arrive, facedown, bag, stranger, viewing, seeing: k => here()?.k === k && !covered(), render: () => render(), waver, now: () => T, lock: () => { S.locked = true; paintLock(); },
  // 言葉を並べて、どれかが送られるのを待つ。送られた言葉の id を返す
  reply: async (id, cs, idle, nudges) => { S.th[id].from = T; offer(id, cs); await need(() => cs.some(c => S.done[c.id]), idle, nudges); return cs.find(c => S.done[c.id]).id; },
  // いくつかの会話や電話のうち、先に起きたものの id を返す。どれも起きなければ待ち続ける
  race: async (ids, idle, nudges) => { const hit = () => ids.find(i => S.done[i]); await need(hit, idle, nudges); return hit(); },
  act: acts => { S.acts = acts; if (!acts.length) { S.notes = S.notes.filter(n => n.key !== "act"); if (here()?.k === "map") render(); return; } for (const a of acts) S.done[a.id] = false; if (here()?.k === "map") render(); else notify({ key: "act", app: "map", title: S.place, text: acts.map(a => a.label).join("／"), to: { k: "map" } }); } };
async function run() {
  scr = el("section", { class: "screen home", "aria-label": "電話の画面" });
  phone = el("div", { class: "phone mio kounin" }, btn("status", "通知を開く", () => S.locked || shade(), el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, svg("<path d='M4 18v-3M9 18v-6M14 18V9M19 18V5'/>"), svg("<rect x='2' y='8' width='17' height='9' rx='2.5'/><path d='M22 11v3'/><path d='M5 12.500h6' stroke-width='4'/>"))), scr,
    el("nav", { class: "keysbar", "aria-label": "電話の操作" }, btn("", "戻る", back, svg(I.back)), btn("", "ホーム", home, svg(I.home)), btn("", "通知", shade, svg(I.bell))), btn("banner", null, null));
  unhide.disconnect(); unhide.observe(phone, { childList: true });
  for (const e of ["pointerdown", "keydown", "wheel", "touchmove"]) phone.addEventListener(e, () => { touched = T; }, { passive: true });
  app.replaceChildren(el("div", { class: "desk dark table" }, phone)); fit(); paintLock(); last = performance.now(); playing = true; play(() => {});
  while (S.scene) { S.done = {}; S.form.now = null; S.calling = false; S.line = false; S.acts = []; bag(!!S.bag); store(KEY, S); touched = T; S.scene = await scenes[S.scene](G); }
  S.over = true; store(KEY, S); after();
}
function fit() { const h = visualViewport?.height ?? innerHeight; document.documentElement.style.setProperty("--vh", h + "px"); if (!phone) return; phone.style.zoom = innerWidth > 560 ? Math.min(1, (h - 32) / 844) : ""; }
addEventListener("resize", fit); visualViewport?.addEventListener("resize", fit);
fit(); let old = store(KEY);
// 試作（水曜まで）を終えた記録は、木曜から続けられるようにする
if (old?.over && !old.end) old = old.out ? null : { ...fresh(), ...old, over: false, scene: "thu", flags: { "seen:refuse": true, "seen:start": true, "seen:card": true, "seen:mom": true }, apps: [...old.apps.filter(a => a !== "phone"), "phone"] };
if (old) old = { ...fresh(), ...old, th: { ...fresh().th, ...old.th } };
if (old?.over) { S = old; after(); } else if (old && old.scene !== "noon") resume(old); else intro();
