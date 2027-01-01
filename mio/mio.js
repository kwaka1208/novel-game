// 「ミオのスマホ」の電話の画面。物語の文と流れは scenes.js にあり、ここには持たない
import { PEOPLE, HISTORY, EVENTS, ALARMS, PAGES, TOWN, FORM, INTRO, AFTER, scenes } from "./scenes.js";

const $ = (s, r = document) => r.querySelector(s), app = $("#app"), BASE = document.body.dataset.story, KEY = "novel:mio:v1", WEEK = "日月火水木金土";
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
  map: ["地図", "#e8efe0", "<path d='M8 28L32 14' stroke='#f0b64a' stroke-width='5'/><path d='M12 8v24M8 18h24' stroke='#fff' stroke-width='3.5'/><path d='M24 10a6 6 0 0 1 6 6q0 4-6 10-6-6-6-10a6 6 0 0 1 6-6z' fill='#d9503f'/><circle cx='24' cy='16' r='2.4' fill='#fff'/>"],
  cal: ["カレンダー", "#fff", "<rect x='9' y='10' width='22' height='21' rx='3' fill='#eef1f3'/><path d='M9 13a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v4H9z' fill='#d8574a'/><g fill='#54636d'><circle cx='15' cy='22' r='1.7'/><circle cx='20' cy='22' r='1.7'/><circle cx='25' cy='22' r='1.7'/><circle cx='15' cy='27' r='1.7'/><circle cx='20' cy='27' r='1.7'/></g>"],
  clock: ["時計", "#26333b", "<circle cx='20' cy='20' r='12' fill='#fff'/><path d='M20 12v8l5 3' stroke='#26333b' stroke-width='2.5' fill='none' stroke-linecap='round'/>"],
  cam: ["カメラ", "#7d8a92", "<path d='M9 15h5l2-4h8l2 4h5v14H9z' fill='#fff'/><circle cx='20' cy='21.5' r='4.5' fill='#7d8a92'/>"],
  draft: ["下書き", "#a58ab8", "<path d='M11 9h13l5 5v17H11z' fill='#fff'/><path d='M15 19h10M15 24h4' stroke='#a58ab8' stroke-width='2.2' stroke-linecap='round'/>"],
  talk: ["メッセージ", "#e0705a", "<path d='M9 14q0-5 5-5h12q5 0 5 5v7q0 5-5 5h-8l-6 5v-5q-3-1-3-5z' fill='#fff'/>"],
  school: ["学校れんらく", "#3b7ea6", "<path d='M8 17l12-6 12 6-12 6z' fill='#fff'/><path d='M13 21v6q7 4 14 0v-6' fill='none' stroke='#fff' stroke-width='2.4'/>"],
  web: ["ブラウザ", "#4b9a92", "<circle cx='20' cy='20' r='11' fill='none' stroke='#fff' stroke-width='2.6'/><path d='M9 20h22M20 9q-7 11 0 22M20 9q7 11 0 22' fill='none' stroke='#fff' stroke-width='2.2'/>"],
  memo: ["メモ", "#efbf4d", "<rect x='11' y='8' width='18' height='24' rx='2.5' fill='#fff'/><path d='M15 15h10M15 20h10M15 25h6' stroke='#b0861f' stroke-width='2.2'/>"]
};
const icon = k => { const s = el("span", { class: "app-ic", style: `background:${APPS[k][1]}`, "aria-hidden": "true" }); s.innerHTML = `<svg viewBox="0 0 40 40">${APPS[k][2]}</svg>`; return s; };
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; }, hhmm = m => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}`;
const dayName = d => { const x = new Date(Date.UTC(2026, 5, d)); return `${x.getUTCMonth() + 1}月${x.getUTCDate()}日（${WEEK[x.getUTCDay()]}）`; }; // 日は「6月の何日目か」で持つ

let S, phone, scr, T = 0, last = 0, touched = 0, start = 0, comp = null, waiters = [], sound = true, playing = false, bannerAt = -1e9;
const fresh = () => ({ scene: 0, day: 1, min: 360, cap: 360, rate: .1, place: "自宅", trip: null, queue: null, locked: true, nav: [], notes: [], drafts: [], done: {}, marks: {}, widgets: [], events: [...EVENTS], hist: ["オムライス 卵2個 3人分", "上ばき 洗い方 すぐ乾く"], web: { q: "", page: null }, form: {}, meet: {}, cam: null, shots: [],
  memos: { mine: { title: "そのうち", lines: ["ソウタの上ばき 21cm", "牛乳 たまご 食パン", "電気代 25日まで"] } }, th: Object.fromEntries(Object.entries(HISTORY).map(([k, ms]) => [k, { msgs: ms.map(([day, t, who, text]) => ({ day, min: mins(t), me: who === "me", who, text, read: true })), seen: ms.length, choices: [] }])) });
const store = (k, v) => { try { return v === undefined ? JSON.parse(localStorage.getItem(k)) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };

// ---- 時間 ----
// 待つ時間はすべてここで数える。ページが見えていないあいだは止める（電話がかかってきたときなどのため）
setInterval(() => {
  const n = performance.now(), dt = document.hidden || !playing ? 0 : Math.min(n - last, 300); last = n; if (!dt) return; T += dt;
  const was = Math.floor(S.min); S.min = Math.min(S.cap, S.min + dt / 1000 * S.rate); if (Math.floor(S.min) !== was) paintTime();
  if (here()?.k === "map") paintTrip();
  if (S.alarm && Math.floor(T / 1600) !== Math.floor((T - dt) / 1600)) ring();
  if (T - bannerAt > 7000) $(".banner", phone)?.classList.remove("on");
  for (const w of [...waiters]) { const r = w.test(); if (r !== undefined) { waiters = waiters.filter(x => x !== w); w.done(r); } }
}, 40);
const paintTime = () => document.querySelectorAll(".js-time").forEach(n => { n.textContent = hhmm(S.min); });
const hold = test => new Promise(done => waiters.push({ test, done }));
const wait = s => { const end = T + s * 1000; return hold(() => T >= end ? true : undefined); };
// 条件がそろえば true。idle 秒なにも操作がないか、場面の始まりから by 秒を過ぎたら false
const until = (ok, idle = 25, by = 180) => { const from = T, stop = Math.max(start + by * 1000, from + 8000); return hold(() => ok() ? true : comp?.busy ? undefined : T - Math.max(from, touched) > idle * 1000 || T > stop ? false : undefined); };
const at = (t, cap = t, rate = .1) => { S.min = mins(t); S.cap = mins(cap); S.rate = rate; paintTime(); };

// ---- 音とバイブ ----
let ac; const tone = (f, t, len, v = .12) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0008, s + len); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + len); };
const play = f => { if (sound) try { ac ??= new AudioContext(); ac.resume(); f(); } catch { /* 鳴らせなくても遊べる */ } };
const buzz = p => { try { navigator.vibrate?.(p); } catch { /* 震えない端末もある */ } };
const chime = () => { play(() => { tone(1047, 0, .3); tone(1319, .13, .45); }); buzz(60); }, ring = () => { play(() => [0, .2, .4].forEach(t => tone(880, t, .15, .1))); buzz([200, 120, 200]); };

// ---- 通知とメッセージ ----
const here = () => S.locked ? null : S.nav.at(-1), covered = () => !!$(HIDES, phone);
const viewing = id => here()?.k === "thread" && here().id === id && !covered();
const appOf = id => PEOPLE[id].school ? "school" : "talk";
function notify(n) {
  if (n.to && here()?.k === n.to.k && ["map", "queue"].includes(n.to.k) && !covered()) { S.notes = S.notes.filter(x => x.key !== n.key); buzz(20); return render(); }
  S.notes = S.notes.filter(x => !n.key || x.key !== n.key); S.notes.unshift({ day: S.day, min: S.min, ...n }); chime();
  phone.classList.add("buzz"); setTimeout(() => phone.classList.remove("buzz"), 420);
  if (S.locked) paintLock(); else { banner(S.notes[0]); if (!here()) render(); if ($(".notes", phone)) shade(); }
}
const remind = (title, to, text = "リマインダー") => notify({ app: "clock", title, text, to });
function clearNotes(v) { S.notes = S.notes.filter(n => !(n.to && n.to.k === v.k && n.to.id === v.id)); }
function say(id, text, who = id, more = {}) {
  const t = S.th[id], see = viewing(id); t.msgs.forEach(m => { m.read = true; }); t.msgs.push({ day: S.day, min: S.min, who, text, ...more }); t.typing = false;
  if (see) { t.seen = t.msgs.length; buzz(20); render("end"); } else notify({ app: appOf(id), title: PEOPLE[id].name, text: (PEOPLE[id].group ? PEOPLE[who].name + "：" : "") + (text ?? (more.img ? "写真を送信しました" : "スタンプを送信しました")), to: { k: "thread", id } });
}
// 相手が読んで（既読がついて）から、入力中になる
async function type(id, gap = .7) { const t = S.th[id]; if (t.msgs.some(m => m.me && !m.read)) { t.msgs.forEach(m => { m.read = true; }); if (viewing(id)) render("end"); } await wait(Math.max(gap, .7)); t.typing = true; if (viewing(id)) render("end"); }
async function talk(id, lines) { for (const [s, text, who, more] of lines) { if (s > 1.5 && !PEOPLE[id].group && !PEOPLE[id].auto) { await wait(s * .2); await type(id, s * .2); await wait(s * .6); } else await wait(s); say(id, text, who, more); } }
const offer = (id, choices) => { S.th[id].choices = choices; if (viewing(id)) render("end"); };
const shut = id => { S.th[id].choices = []; if (comp?.id === id) comp = null; if (viewing(id)) render("end"); };
const draft = (text, to) => S.drafts.unshift({ text, to, day: S.day, min: S.min });

// ---- 打つ、止まる、消える ----
// 選んだ言葉を一文字ずつ打つ。stall のある言葉は途中で止まり、一文字ずつ消えて、下書きに入る
async function choose(id, c) {
  if (comp?.busy) return; const t = S.th[id];
  if (c.words) { comp = null; t.choices = c.words(S); return render("end"); }
  if (c.block) { draft(c.label, PEOPLE[id].name); return cover(el("div", { class: "drop" }, el("header", {}, icon("cal"), el("b", {}, `カレンダー　${dayName(S.day)}`)), c.block.map(([h, x]) => el("p", {}, el("time", {}, h), x))), 3.2); }
  if (c.like) { t.msgs.findLast(m => m.img).like = true; S.done[c.id] = true; t.choices = []; return render("end"); }
  const mine = comp = { id, c, text: "", busy: true }; if (viewing(id)) render("end");
  const alive = () => comp === mine;
  for (const ch of c.stall ?? c.text) { await wait(.09); if (!alive()) return; mine.text += ch; paintComp(); }
  if (c.stall) {
    await wait(2.6); for (; mine.text; paintComp()) { await wait(.15); if (!alive()) return; mine.text = mine.text.slice(0, -1); }
    S.marks[c.id] = (S.marks[c.id] ?? 0) + 1; draft(c.draft ?? c.stall, PEOPLE[id].name); await wait(.4); if (alive()) { comp = null; render("end"); }
  } else { mine.busy = false; if (viewing(id)) render("end"); }
}
async function addTo(more) { const mine = comp; mine.busy = true; mine.more = more.id; render("end"); for (const ch of more.add) { await wait(.09); if (comp !== mine) return; mine.text += ch; paintComp(); } mine.busy = false; render("end"); }
function send() {
  if (!comp || comp.busy) return; const { id, c, text, more } = comp, t = S.th[id];
  t.msgs.push({ me: true, who: "me", text, day: S.day, min: S.min, read: false }); t.seen = t.msgs.length; t.choices = []; S.done[c.id] = true; if (more) S.done[more] = true; comp = null; render("end");
}
const paintComp = () => { const n = $(".comp", scr); if (n) { n.firstChild.textContent = comp.text; n.classList.toggle("empty", !comp.text); } };
// 画面の上にかぶさって、しばらくすると消えるもの
async function cover(node, s) { const n = el("div", { class: "cover", role: "status" }, node); phone.append(n); await wait(s); n.classList.add("bye"); await wait(.35); n.remove(); }

// ---- 画面の移り変わり ----
function open(v) { S.locked = false; $(".lock", phone)?.remove(); closeSheets(); S.nav = [{ k: v.k === "thread" ? appOf(v.id) : v.k === "note" ? "memo" : v.k === "form" || v.k === "meet" ? "school" : v.k }]; if (S.nav[0].k !== v.k) S.nav.push({ ...v }); render("end"); }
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
const unread = id => S.th[id].msgs.length - S.th[id].seen, unreadIn = k => k === "draft" ? 0 : Object.keys(PEOPLE).filter(id => S.th[id] && appOf(id) === k).reduce((a, id) => a + unread(id), 0);
const homeView = () => { const cell = k => { const n = k === "talk" || k === "school" ? unreadIn(k) : 0; return btn("cell", APPS[k][0] + (n ? `、未読${n}件` : ""), () => { S.nav = [{ k }]; render(); }, icon(k), el("span", { class: "nm" }, APPS[k][0]), n ? el("i", { class: "badge" }, String(n)) : null); };
  return [el("div", { class: "h-top" }, el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, dayName(S.day))), el("div", { class: "grid" }, ["cal", "clock", "cam", "map", "draft"].map(cell)), el("div", { class: "dock" }, ["talk", "school", "web", "memo"].map(cell))]; };

// 通知の一覧などで隠れているあいだに変わったこと（打ち終わった言葉、届いた言葉や返事の候補）を、隠すものがなくなったときに描き直す
const HIDES = ".sheet,.alarm,.off", unhide = new MutationObserver(ms => { if (ms.some(m => [...m.removedNodes].some(n => n.matches?.(HIDES))) && phone && !covered()) render(); });

// ---- ロック画面と通知 ----
const noteRow = n => btn("l-note", null, () => { if (S.over) return; S.notes = S.notes.filter(x => x !== n); open(n.to ?? { k: "clock" }); }, icon(n.app), el("span", {}, el("b", {}, n.title), el("span", {}, n.text)), el("small", {}, n.day === S.day ? hhmm(n.min) : dayName(n.day).slice(-2, -1) + "曜"));
function paintLock() {
  $(".lock", phone)?.remove(); const today = S.events.filter(e => e[0] === S.day && mins(e[1]) >= S.min).slice(0, 2);
  phone.append(el("div", { class: "lock", role: "group", "aria-label": "ロック画面" }, el("div", { class: "l-top" }, el("span", {}, dayName(S.day)), el("b", { class: "js-time" }, hhmm(S.min)), el("span", { class: "place" }, svg(I.pin), el("span", { class: "sr" }, "現在地　"), S.place)),
    today.length || S.widgets.length ? el("div", { class: "wid" }, today.length && !S.over ? el("p", {}, el("small", {}, "このあとの予定"), today.map(e => el("span", {}, `${e[1]}　${e[2]}`))) : null, S.widgets.map(w => el("p", {}, el("small", {}, w[0]), el("span", {}, w[1])))) : null,
    el("div", { class: "l-notes" }, S.notes.map(noteRow)), S.over ? null : btn("l-open", null, () => { S.locked = false; $(".lock", phone).remove(); S.nav = []; render(); }, "ロックを解除")));
}
function banner(n) { const b = $(".banner", phone); b.replaceChildren(icon(n.app), el("span", {}, el("b", {}, n.title), el("span", {}, n.text))); b.onclick = () => { b.classList.remove("on"); S.notes = S.notes.filter(x => x !== n); open(n.to ?? { k: "clock" }); }; b.classList.add("on"); bannerAt = T; }
function shade() { closeSheets(); const n = el("div", { class: "sheet top notes", role: "dialog", "aria-label": "通知", onclick: e => e.target === n && n.remove() }, el("div", { class: "panel" }, el("header", {}, el("h2", {}, "通知"), btn("ib", "閉じる", () => n.remove(), svg(I.close))), el("div", { class: "body" }, S.notes.length ? S.notes.map(noteRow) : el("p", { class: "note" }, "通知はありません")))); phone.append(n); }
async function sleep(day, time, cap = time, place = S.place) {
  comp = null; const n = el("div", { class: "off" }); phone.append(n); $(".banner", phone).classList.remove("on"); closeSheets(); await wait(1.1);
  S.day = day; S.place = place; S.trip = null; S.locked = true; S.nav = []; S.web = { q: "", page: null }; scr.replaceChildren(); at(time, cap); paintLock(); await wait(.7); n.classList.add("bye"); await wait(.5); n.remove(); touched = T;
}
// 移動。地図の現在地は、時計の進みに合わせて動く
function depart(to, path, dep, arr, how) { S.trip = { to, path, dep: mins(dep), arr: mins(arr), how }; at(dep, arr); notify({ key: "trip", app: "map", title: `${to}へ移動中`, text: `到着予定 ${arr}　${how}`, to: { k: "map" } }); }
function arrive() { const t = S.trip; S.min = S.cap = t.arr; t.done = true; S.place = t.to; paintTime(); notify({ key: "trip", app: "map", title: t.to, text: "到着しました", to: { k: "map" } }); }
async function trip(to, path, dep, arr, how, secs) { depart(to, path, dep, arr, how); await until(() => here()?.k === "map", 4, 1e6); at(dep, arr, (mins(arr) - mins(dep)) / secs); await wait(secs); arrive(); await wait(2.2); }
// 人と話しているあいだ。スマホは伏せてあり、時刻だけが進む
async function facedown(mode, time, secs) {
  comp = null; closeSheets(); $(".banner", phone).classList.remove("on"); const n = el("div", { class: "off down", role: "status" }, el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, svg(I.moon), `集中モード　${mode}`)); phone.append(n);
  S.cap = mins(time); S.rate = 0; await wait(1); S.rate = (S.cap - S.min) / secs; await wait(secs); S.min = S.cap; S.locked = true; S.nav = []; scr.replaceChildren(); paintLock(); await wait(.8); n.classList.add("bye"); await wait(.4); n.remove(); touched = T;
}
async function alarm(title, next, idle, by) {
  S.done.alarm = null; S.alarm = true; ring(); const end = v => () => { S.done.alarm = v; };
  const n = el("div", { class: "alarm", role: "alertdialog", "aria-label": "アラーム " + title }, el("span", {}, dayName(S.day)), el("b", { class: "js-time" }, hhmm(S.min)), el("h2", {}, title), btn("stop", null, end("stop"), "止める"), btn("snooze", null, end("snooze"), "スヌーズ（5分）"), next ? el("p", {}, svg(I.clock), `次のアラーム　${next}`) : null);
  phone.append(n); $(".stop", n).focus({ preventScroll: true }); await until(() => S.done.alarm, idle, by); S.alarm = false; n.remove(); return S.done.alarm ?? "auto";
}

// ---- アプリ ----
const face = p => el("span", { class: "face", style: `background:${p.color}`, "aria-hidden": "true" }, p.face);
const said = m => m.text ?? (m.img ? "写真" : "スタンプ");
const list = k => [bar(APPS[k][0]), scroll("list", Object.keys(S.th).filter(id => appOf(id) === k && S.th[id].msgs.length).sort((a, b) => { const x = S.th[a].msgs.at(-1), y = S.th[b].msgs.at(-1); return y.day - x.day || y.min - x.min; }).map(id => { const p = PEOPLE[id], m = S.th[id].msgs.at(-1), n = unread(id); return btn("row", null, () => go({ k: "thread", id }), face(p), el("span", { class: "tx" }, el("b", {}, p.name), el("span", {}, said(m))), el("span", { class: "side" }, el("time", {}, m.day === S.day ? hhmm(m.min) : dayName(m.day).slice(0, -3)), n ? el("i", { class: "badge" }, String(n)) : null)); }))];
VIEWS.talk = () => list("talk"); VIEWS.school = () => list("school");
const STAMP = { ok: "<circle cx='50' cy='50' r='42' fill='#f4c95d'/><path d='M34 42v6M66 42v6' stroke='#3a2f1c' stroke-width='6' stroke-linecap='round'/><path d='M32 62q18 16 36 0' fill='none' stroke='#3a2f1c' stroke-width='5' stroke-linecap='round'/>", bye: "<path d='M20 54q0-34 30-34t30 34q0 30-30 30T20 54z' fill='#8fc7bd'/><path d='M24 30l-6-16 18 8zM76 30l6-16-18 8z' fill='#8fc7bd'/><path d='M36 50q4-5 8 0M56 50q4-5 8 0M44 62q6 5 12 0' fill='none' stroke='#25413c' stroke-width='4' stroke-linecap='round'/>" };
const stamp = k => { const s = el("span", { class: "stamp", role: "img", "aria-label": "スタンプ" }); s.innerHTML = `<svg viewBox="0 0 100 100">${STAMP[k]}</svg>`; return s; };
VIEWS.thread = ({ id }) => {
  const p = PEOPLE[id], t = S.th[id], rows = []; let prev;
  for (const m of t.msgs) {
    if (prev?.day !== m.day) rows.push(el("p", { class: "day" }, dayName(m.day))); const cont = prev && prev.day === m.day && prev.who === m.who;
    const body = m.img ? el("img", { class: "sent", src: BASE + m.img, alt: m.alt, onload: () => { if (viewing(id)) { const s = $(".scroll", scr); s.scrollTop = s.scrollHeight; } } }) : m.stamp ? stamp(m.stamp) : el("span", { class: "bb" }, m.text);
    rows.push(el("div", { class: "msg" + (m.me ? " me" : "") + (cont ? " cont" : "") }, m.me ? null : face(PEOPLE[m.who]), el("div", { class: "wrap" }, p.group && !m.me && !cont ? el("small", {}, PEOPLE[m.who].name) : null, body, m.link ? btn("main", null, () => go(m.link.to), m.link.text) : null, m.like ? el("span", { class: "liked" }, svg(I.heart), "いいね") : null), el("small", {}, m.me && m.read ? el("span", {}, "既読") : null, hhmm(m.min)))); prev = m;
  }
  const mine = comp?.id === id ? comp : null, cs = t.choices, can = mine && !mine.busy;
  const chips = mine?.busy ? cs.map(c => el("span", { class: "chip wait" }, c.label)) : [can && mine.c.more && !mine.more ? btn("chip add", null, () => addTo(mine.c.more), mine.c.more.label) : null, cs.map((c, i) => btn("chip" + (c.word ? " word" : ""), null, () => choose(id, c), c.label))];
  const box = el("div", { class: "comp" + (mine?.text ? "" : " empty"), role: "textbox", "aria-readonly": "true", "aria-label": "入力欄" }, el("span", {}, mine?.text ?? ""), mine ? el("i", { class: "caret" }) : null);
  chips.flat().forEach((c, i) => c && c.setAttribute("data-f", "c" + i));
  return [bar(p.name), scroll("thread", rows, t.typing ? el("p", { class: "typing", role: "status" }, el("i"), el("i"), el("i"), el("span", { class: "sr" }, "入力中")) : null), p.auto && !cs.length ? el("p", { class: "nosend" }, "このアカウントには返信できません") : el("div", { class: "foot" }, cs.length ? el("div", { class: "picks" }, chips) : null, el("div", { class: "write" }, box, el("button", { type: "button", class: "ib go", "aria-label": "送信", "data-f": "send", disabled: !cs.length, onclick: send }, svg(I.send))))];
};
VIEWS.draft = () => [bar("下書き"), scroll("list", S.drafts.length ? [el("p", { class: "count" }, `送信していない下書き　${S.drafts.length}件`), S.drafts.map(d => el("div", { class: "row flat" }, el("span", { class: "tx" }, el("b", {}, d.text), el("span", {}, d.to)), el("time", {}, `${dayName(d.day).slice(-2, -1)} ${hhmm(d.min)}`)))] : el("p", { class: "count" }, "下書きはありません"))];
VIEWS.cal = () => [bar("カレンダー"), scroll("list", [...new Set(S.events.map(e => e[0]))].filter(d => d >= S.day).sort((a, b) => a - b).map(d => el("section", { class: "visit" }, el("h3", {}, dayName(d) + (d === S.day ? "　今日" : "")), S.events.filter(e => e[0] === d).sort((a, b) => mins(a[1]) - mins(b[1])).map(e => el("p", {}, el("time", {}, e[1]), e[2])))))];
VIEWS.clock = () => [bar("アラーム"), scroll("list", ALARMS.map(([t, n, r]) => el("div", { class: "row flat al" }, el("span", { class: "tx" }, el("b", {}, t), el("span", {}, `${n}　${r}`)), el("i", { class: "sw", "aria-label": "オン" }))))];
VIEWS.memo = () => [bar("メモ"), scroll("list", Object.entries(S.memos).reverse().map(([id, m]) => btn("row", null, () => go({ k: "note", id }), el("span", { class: "tx" }, el("b", {}, m.title), el("span", {}, m.items ? m.items.map(i => i.text).join("、") : m.lines.join("、") || "まだ何も書いていない")), svg(I.next))))];
VIEWS.note = ({ id }) => {
  const m = S.memos[id];
  if (m.items) return [bar(m.title), scroll("pad paper", m.items.map((x, i) => el("button", { type: "button", class: "todo", role: "checkbox", "aria-checked": String(!!x.done), "data-f": "t" + i, onclick: () => x.done || (x.sign ? sign(x) : tick(x)) }, el("i", {}, x.done ? svg(I.check) : null), x.text)))];
  const pic = m.img ? el("img", { class: "clip", src: BASE + m.img, alt: m.alt }) : null;
  const rest = m.options?.filter(o => !m.lines.includes(o) && o !== m.now) ?? [];
  return [bar(m.title), scroll("pad paper", pic, m.lines.map(l => el("p", { class: "ln" }, "・" + l)), m.now ? el("p", { class: "ln" }, "・", el("span", { class: "now" }, m.typed), el("i", { class: "caret" })) : null), rest.length ? el("div", { class: "picks tall" }, rest.map((o, i) => btn("chip", null, () => jot(m, o), o))) : null].filter(Boolean);
};
const tick = x => { x.done = true; S.min = Math.min(S.cap, Math.max(S.min, mins(x.to))); buzz(15); paintTime(); render(); };
async function jot(m, o) { if (m.now) return; m.now = o; m.typed = ""; render(); for (const ch of o) { await wait(.05); m.typed += ch; const n = $(".now", scr); if (n) n.textContent = m.typed; } m.lines.push(o); m.now = null; render(); }
// 連絡帳の保護者の欄に、ミオが書く
function sign(x) {
  const line = el("span", { class: "hand" }), n = el("div", { class: "sheet" }, el("div", { class: "panel book" }, el("header", {}, el("h2", {}, "れんらくちょう"), btn("ib", "閉じる", () => n.remove(), svg(I.close))), el("div", { class: "body" }, el("p", {}, "6月1日（月）"), el("p", {}, "・あした、うわばき"), el("p", {}, "・図工で空きばこをつかいます"), el("p", { class: "sg" }, "保護者サイン", line),
    btn("main", null, async e => { e.target.disabled = true; for (const ch of "森下") { await wait(.45); line.textContent += ch; } await wait(1.1); n.remove(); tick(x); }, "書く")))); phone.append(n); $(".main", n).focus({ preventScroll: true });
}
VIEWS.cam = () => {
  const go = () => { if (!S.cam) return; S.shots.push(S.cam); S.cam = null; S.done.shot = true; phone.append(el("div", { class: "flash" })); setTimeout(() => $(".flash", phone)?.remove(), 450); render(); };
  return [el("div", { class: "finder" }, S.cam ? el("img", { src: BASE + S.cam, alt: "番号札 42" }) : el("p", {}, S.shots.length ? "撮影しました" : "")), el("div", { class: "shoot" }, S.shots.length ? el("img", { src: BASE + S.shots.at(-1), alt: "撮った写真 番号札 42" }) : el("span"), btn("shutter", "撮影", go), el("span"))];
};
const alongside = (path, k) => { const seg = path.slice(1).map((p, i) => [path[i], p, Math.hypot(p[0] - path[i][0], p[1] - path[i][1])]); let d = seg.reduce((a, s) => a + s[2], 0) * k; for (const [a, b, l] of seg) { if (d <= l) return [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l]; d -= l; } return path.at(-1); };
const whereAmI = () => { const t = S.trip; return t ? alongside(t.path, t.done ? 1 : Math.min(1, Math.max(0, (S.min - t.dep) / (t.arr - t.dep)))) : TOWN[S.place]; };
const paintTrip = () => $(".me-pin", scr)?.setAttribute("transform", `translate(${whereAmI().join(" ")})`);
VIEWS.map = () => {
  const t = S.trip, m = el("div", { class: "town-map" }), goal = t?.to ?? S.place;
  m.innerHTML = `<svg viewBox="0 0 390 540" preserveAspectRatio="xMidYMid slice" role="img" aria-label="町の地図"><rect width="390" height="540" fill="#edf0e6"/><path d="M-10 330Q60 310 130 325T260 312 400 330V356Q300 336 200 346T-10 352z" fill="#a9cfe0"/><path d="M225 135h70v90h-70zM20 20h140v64H20zM225 420h70v90h-70z" fill="#d3e3c1"/><g stroke="#fff" stroke-width="15" fill="none"><path d="M80 0V540M200 0V540M320 0V540M0 110H390M0 250H390M0 390H390M0 470H390"/></g><path d="M0 60L390 30" stroke="#b9bfc4" stroke-width="7" stroke-dasharray="14 6"/>${t ? `<path d="M${t.path.map(p => p.join(" ")).join("L")}" fill="none" stroke="#3b7ea6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : ""}${Object.entries(TOWN).map(([n, [x, y, dy = -17]]) => `<g transform="translate(${x} ${y})"><circle r="8" fill="${n === goal ? "#c4523c" : "#5b6b7c"}" stroke="#fff" stroke-width="3"/><text y="${dy}" text-anchor="middle" font-size="15" font-weight="700" fill="#27333a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></g>`).join("")}<g class="me-pin"><circle class="halo" r="22" fill="#2f7fd0" opacity=".25"/><circle r="10" fill="#2f7fd0" stroke="#fff" stroke-width="4"/></g></svg>`;
  queueMicrotask(paintTrip); return [bar("地図"), m, el("div", { class: "eta", role: "status" }, el("b", {}, goal), el("span", {}, !t ? "現在地" : t.done ? "到着しました" : `到着予定 ${hhmm(t.arr)}　${t.how}`))];
};
VIEWS.queue = () => { const q = S.queue; return [bar("順番待ち"), scroll("pad queue", el("p", {}, "さくら野市役所　2階"), el("p", {}, "あなたの番号"), el("strong", {}, "42"), q == null ? el("p", {}, "受付は終わりました") : q ? [el("p", {}, "待ち人数"), el("b", {}, `あと${q}人`)] : el("b", { class: "call" }, "3番窓口へお越しください"), el("p", { class: "tiny" }, q ? "順番が近づくと、通知でお知らせします。" : ""))]; };
VIEWS.web = () => {
  const w = S.web, pg = PAGES.find(p => p.id === w.page); if (pg) S.done["page:" + pg.id] = true;
  const find = async q => { if (!q.trim()) return; document.activeElement?.blur(); w.q = q.trim(); w.asked = w.q; w.page = null; w.focus = false; S.done.searched = true; if (!S.hist.includes(w.q)) S.hist.unshift(w.q); render(); };
  const type = async q => { w.focus = false; for (let i = 1; i <= q.length; i++) { await wait(.07); const n = $(".url input", scr); if (n) n.value = q.slice(0, i); } find(q); };
  const input = el("input", { type: "search", value: w.q, placeholder: "検索", "aria-label": "検索", autocomplete: "off", "data-f": "q", oninput: e => { w.q = e.target.value; }, onfocus: () => { if (!w.focus) { w.focus = true; S.done.history = true; if (!w.page) { const n = $(".scroll", scr); n.replaceWith(VIEWS.web()[1]); } } } });
  const head = el("form", { class: "url", onsubmit: e => { e.preventDefault(); find(input.value); } }, S.web.page ? btn("ib", "戻る", back, svg(I.back)) : svg(I.search), input), body = [];
  if (pg) body.push(site(pg));
  else if (w.focus || !w.asked) { if (w.focus) { if (S.suggest) body.push(el("h2", { class: "sub" }, "入力の候補"), btn("row hist", null, () => type(S.suggest), svg(I.search), el("span", { class: "tx" }, el("b", {}, S.suggest)))); body.push(el("h2", { class: "sub" }, "前に調べたこと"), S.hist.map(h => btn("row hist", null, () => type(h), svg(I.clock), el("span", { class: "tx" }, el("span", {}, h))))); } else body.push(el("p", { class: "count" }, "上の欄を押して、調べたいことを書きます。")); }
  else { const hit = PAGES.filter(p => new RegExp(p.match).test(w.asked)); body.push(el("p", { class: "count" }, hit.length ? `「${w.asked}」の検索結果` : `「${w.asked}」に一致するページは見つかりませんでした。`), hit.map(p => p.care ? el("p", { class: "care" }, p.care) : btn("res", null, () => { w.page = p.id; render(); }, el("small", {}, p.url), el("b", { class: p.old ? "old" : "" }, p.title), el("span", {}, p.desc), p.old ? el("small", {}, "前に見たページ") : null))); }
  return [head, scroll("list", body)];
};
const site = p => el("div", { class: "site " + p.look }, el("div", { class: "mast" }, p.site), el("article", {}, el("h1", {}, p.title), p.body.map(b => typeof b === "string" ? el("p", {}, b) : b.h ? el("h2", {}, b.h) : b.rows ? el("dl", { class: "card-list" }, b.rows.map(([x, y]) => el("div", {}, el("dt", {}, x), el("dd", {}, y)))) : b.to ? btn("lk", null, () => { S.web.page = b.to; render(); }, b.text) : b.copy.map((x, i) => { const on = S.memos.need?.lines.includes(x); return btn("line cp", (on ? "コピー済み " : "メモにコピー ") + x, () => { (S.memos.need ??= { title: "市役所に持っていくもの", lines: [] }).lines.includes(x) || S.memos.need.lines.push(x); render(); }, el("span", {}, x), on ? svg(I.check) : svg(I.copy)); }))));

// 進路希望調査と、面談の予約
const radio = (name, opts, val, pick) => el("div", { class: "opts", role: "radiogroup", "aria-label": name }, opts.map((o, i) => el("button", { type: "button", role: "radio", class: "opt", "aria-checked": String(val === o), "data-f": name + i, onclick: e => pick(o, e.currentTarget) }, el("i"), o)));
VIEWS.form = () => {
  const f = S.form; if (f.sent) return [bar("進路希望調査"), scroll("pad", el("p", { class: "doneform" }, svg(I.check), f.auto ? "下書きの内容で自動送信されました" : "回答を送信しました"), el("dl", { class: "card-list" }, [["卒業後の進路", f.goal], ["希望する地域", f.area], ["気になる分野", f.field]].map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b || "未入力")))))];
  const set = k => o => { f[k] = o; render(); };
  const area = (o, node) => { if (o !== FORM.far) return set("area")(o); S.marks.far = (S.marks.far ?? 0) + 1; draft("県外", "進路希望調査"); node.classList.remove("numb"); void node.offsetWidth; node.classList.add("numb"); if (S.marks.far === 3) S.done.far3 = true; };
  const field = async () => { if (f.typing || f.field) return; f.typing = true; let t = ""; render(); for (const ch of FORM.field) { await wait(.13); t += ch; const n = $(".fld span", scr); if (n) n.textContent = t; } f.field = t; f.typing = false; render(); };
  return [bar("進路希望調査"), scroll("pad form", el("p", { class: "tiny" }, "2年生　提出期限：本日中"), el("h2", {}, "卒業後の進路"), radio("卒業後の進路", FORM.goals, f.goal, set("goal")), el("h2", {}, "希望する地域"), radio("希望する地域", FORM.areas, f.area, area),
    el("h2", {}, "気になる分野"), el("div", { class: "fld" }, el("span", {}, f.field ?? ""), f.typing ? el("i", { class: "caret" }) : null), f.field || f.typing ? null : btn("chip", null, field, FORM.field), el("h2", {}, "保護者と話し合いましたか"), radio("保護者と話し合いましたか", ["はい", "いいえ"], f.talked, set("talked")), f.talked === "いいえ" ? el("p", { class: "hint" }, "面談の前に、ご家庭で話し合っておいてください。") : null,
    f.miss ? el("p", { class: "hint", role: "alert" }, "選んでいない項目があります。") : null, btn("main", null, () => { if (!f.goal || !f.area || !f.talked) { f.miss = true; return render(); } f.sent = S.done.form = true; render(); }, "送信する"))];
};
VIEWS.meet = () => {
  const m = S.meet, pick = o => { if (o === "なし") { m.with = o; return render(); } S.marks.together = (S.marks.together ?? 0) + 1; cover(el("div", { class: "sorry" }, face(PEOPLE.mom), el("span", { class: "bb" }, "ごめんね")), .9); };
  return [bar("進路面談の予約"), scroll("pad form", el("dl", { class: "card-list" }, [["日時", "6月11日（木）16:00"], ["場所", "進路指導室"]].map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b)))), el("h2", {}, "保護者の同席"), radio("保護者の同席", ["あり", "なし"], m.with, pick), m.sent ? el("p", { class: "doneform" }, svg(I.check), "予約を確定しました") : el("button", { type: "button", class: "main", disabled: !m.with, onclick: () => { m.sent = S.done.meet = true; render(); } }, "予約を確定する"))];
};
// 押して答える、小さな問いかけ
function ask(title, sub, yes, no) { const n = el("div", { class: "sheet" }, el("div", { class: "panel" }, el("header", {}, icon("cal"), el("h2", {}, "カレンダーに追加しますか")), el("div", { class: "body" }, el("p", { class: "line" }, el("b", {}, title), el("small", {}, sub)), btn("main", null, () => { S.done.ask = "yes"; n.remove(); }, yes), btn("main sub2", null, () => { S.done.ask = "no"; n.remove(); }, no)))); phone.append(n); $(".main", n).focus({ preventScroll: true }); }

// ---- 始まりと終わり ----
const page = (...k) => { playing = false; phone = scr = null; app.replaceChildren(el("div", { class: "desk dark" }, ...k)); scrollTo(0, 0); };
function soundBox() { const c = el("input", { type: "checkbox", checked: sound, onchange: e => { sound = e.target.checked; } }); return el("label", { class: "snd" }, c, "通知音とアラームの音を鳴らす"); }
function intro() { page(el("div", { class: "intro" }, el("h1", {}, INTRO.title), INTRO.body.map(t => el("p", {}, t)), el("ul", { class: "how" }, INTRO.how.map(t => el("li", {}, t))), soundBox(), btn("ask", null, () => { S = fresh(); run(); }, INTRO.button))); }
// 前の版で途中まで遊んだ記録も、続けられるようにする
function mend(o) { if (!o) return o; const s = { ...fresh(), ...o }; for (const id of Object.keys(s.th)) if (!PEOPLE[id]) delete s.th[id]; s.notes = s.notes.filter(n => n.to?.k !== "thread" || s.th[n.to.id]); return s; }
function resume(old) { page(el("div", { class: "scene fin" }, el("h1", {}, INTRO.title), el("p", {}, `${dayName(old.day)}まで進んでいます`), soundBox(), btn("ask", null, () => { S = old; run(); }, "続きから"), btn("ask sub", null, () => { store(KEY, null); intro(); }, "はじめから"))); }
function after() {
  const seen = [...S.drafts].reverse(), again = () => { store(KEY, null); location.reload(); };
  page(el("div", { class: "aft" }, el("h1", {}, AFTER.title), seen.length ? el("ul", { class: "unsent" }, seen.map(d => el("li", {}, el("b", {}, d.text), el("small", {}, `${dayName(d.day)} ${hhmm(d.min)}　${d.to}`)))) : el("p", {}, AFTER.none), el("h2", {}, AFTER.ask), AFTER.questions.map(q => el("p", { class: "q2" }, q)), el("p", { class: "tiny" }, AFTER.note), btn("ask", null, again, "もう一度、はじめから")));
}
const G = { get S() { return S; }, wait, until, at, notify, remind, say, talk, offer, shut, sleep, alarm, trip, depart, arrive, facedown, open, ask, viewing, render: () => render(), lock: () => { S.locked = true; paintLock(); },
  finish: async (...keep) => { S.over = true; for (const n of keep.reverse()) { S.notes = S.notes.filter(x => x.to?.id !== n.to.id); S.notes.unshift({ day: S.day, min: S.min, ...n }); } S.locked = true; closeSheets(); paintLock(); await wait(9); const b = btn("l-open", null, () => { S.done.down = true; }, "スマホを置く"); $(".lock", phone).append(b); await hold(() => S.done.down || undefined); store(KEY, S); after(); } };
async function run() {
  scr = el("section", { class: "screen home", "aria-label": "電話の画面" });
  phone = el("div", { class: "phone mio" }, btn("status", "通知を開く", () => S.locked || shade(), el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, svg("<path d='M4 18v-3M9 18v-6M14 18V9M19 18V5'/>"), svg("<rect x='2' y='8' width='17' height='9' rx='2.5'/><path d='M22 11v3'/><path d='M5 12.500h6' stroke-width='4'/>"))), scr,
    el("nav", { class: "keysbar", "aria-label": "電話の操作" }, btn("", "戻る", back, svg(I.back)), btn("", "ホーム", home, svg(I.home)), btn("", "通知", shade, svg(I.bell))), btn("banner", null, null));
  unhide.disconnect(); unhide.observe(phone, { childList: true });
  for (const e of ["pointerdown", "keydown", "wheel", "touchmove"]) phone.addEventListener(e, () => { touched = T; }, { passive: true });
  app.replaceChildren(el("div", { class: "desk dark table" }, phone)); fit(); paintLock(); last = performance.now(); playing = true; play(() => {});
  for (; S.scene < scenes.length; S.scene++) { S.done = {}; store(KEY, S); start = touched = T; await scenes[S.scene](G); }
}
function fit() { const h = visualViewport?.height ?? innerHeight; document.documentElement.style.setProperty("--vh", h + "px"); if (!phone) return; phone.style.zoom = innerWidth > 560 ? Math.min(1, (h - 32) / 844) : ""; }
addEventListener("resize", fit); visualViewport?.addEventListener("resize", fit);
fit(); const old = mend(store(KEY)); if (old?.over) { S = old; after(); } else if (old?.scene > 0) resume(old); else intro();
