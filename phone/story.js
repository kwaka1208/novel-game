// 物語の時間で進む電話の土台。「ミオのスマホ」と「後任」が使う（現実の時間で進む「代替機」は phone.js）
// 時計、通知、会話、地図、検索、ロック画面をここに置き、作品ごとの違いは setup に渡す C で決める。物語の文は、ここには書かない
import { $, el, btn, svg, I, tile, face, mins, hhmm, store, uncover, buzz, shudder, GEAR, versionRows } from "./parts.js";

const app = $("#app"), BASE = document.body.dataset.story, WEEK = "日月火水木金土";
// 作品の設定。KEY 記録の名前、cls 見た目の名前、month [年, 月（0から）]、PEOPLE、PAGES、TOWN、INTRO、APPS、grid() と dock と badges ホームのアプリ、first 行き先のない通知が開くアプリ、
// fresh() 新しい記録、play(G) 場面を順に進める、choose(id, c) 言葉を選んだとき、link(l) 会話の中のボタン。hold は、読み終えるまで次の日や場面へ進めない印。S.watch は [名前, ようす]。地図で、自分ではなくほかの人の点を見ているとき。ほかは任意
let C, S, phone, scr, T = 0, last = 0, touched = 0, start = 0, comp = null, waiters = [], sound = true, playing = false, bannerAt = -1e9;
const icon = k => tile(k === "set" ? GEAR : C.APPS[k]);
const dayName = d => { const x = new Date(Date.UTC(...C.month, d)); return `${x.getUTCMonth() + 1}月${x.getUTCDate()}日（${WEEK[x.getUTCDay()]}）`; }; // 日は「その月の何日目か」で持つ
// 前からのやり取りを、会話の記録の形にする
const threads = H => Object.fromEntries(Object.entries(H).map(([k, ms]) => [k, { msgs: ms.map(([day, t, who, text]) => ({ day, min: mins(t), me: who === "me", who, text, read: true })), seen: ms.length, choices: [] }]));

// ---- 時間 ----
// 待つ時間はすべてここで数える。ページが見えていないあいだは止める（電話がかかってきたときなどのため）
setInterval(() => {
  const n = performance.now(), dt = document.hidden || !playing ? 0 : Math.min(n - last, 300); last = n; if (!dt) return; T += dt;
  const was = Math.floor(S.min); S.min = Math.min(S.cap, S.min + dt / 1000 * S.rate); if (Math.floor(S.min) !== was) paintTime();
  if (here()?.k === "map") paintTrip(); C.tick?.(T, dt);
  if (T - bannerAt > 7000) $(".banner", phone)?.classList.remove("on");
  for (const w of [...waiters]) { const r = w.test(); if (r !== undefined) { waiters = waiters.filter(x => x !== w); w.done(r); } }
}, 40);
const paintTime = () => document.querySelectorAll(".js-time").forEach(n => { n.textContent = hhmm(S.min); });
const hold = test => new Promise(done => waiters.push({ test, done }));
const wait = s => { const end = T + s * 1000; return hold(() => T >= end ? true : undefined); };
// 条件がそろえば true。idle 秒なにも操作がないか、場面の始まりから by 秒を過ぎたら false（by の既定は C.limit。なければ、いくらでも待つ）
const until = (ok, idle = 25, by = C.limit ?? Infinity) => { const from = T, stop = Math.max(start + by * 1000, from + 8000); return hold(() => ok() ? true : comp?.busy || here()?.typing ? undefined : T - Math.max(from, touched) > idle * 1000 || T > stop ? false : undefined); };
// 条件がそろうまで待つ。操作がないあいだ、idle 秒ごとに nudges を1つずつ行う。返事をしないことを「はい」とはみなさない
const need = async (ok, idle = 40, nudges = []) => { for (const f of nudges) { if (await until(ok, idle)) return; await f(); } await hold(() => ok() || undefined); };
const at = (t, cap = t, rate = .1) => { S.min = mins(t); S.cap = mins(cap); S.rate = rate; paintTime(); };

// ---- 音とバイブ ----
let ac; const tone = (f, t, len, v = .12) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0008, s + len); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + len); };
const play = f => { if (sound) try { ac ??= new AudioContext(); ac.resume(); f(); } catch { /* 鳴らせなくても遊べる */ } };
const chime = () => { play(() => { tone(1047, 0, .3); tone(1319, .13, .45); }); shudder(phone); };

// ---- 通知とメッセージ ----
const here = () => S.locked ? null : S.nav.at(-1), covered = () => !!$(HIDES, phone);
const viewing = id => here()?.k === "thread" && here().id === id && !covered();
const appOf = id => C.PEOPLE[id].app ?? "talk";
function notify(n) {
  if (n.to && here()?.k === n.to.k && (C.stay ?? ["map"]).includes(n.to.k) && !covered()) { S.notes = S.notes.filter(x => x.key !== n.key); buzz(20); return render(); }
  S.notes = S.notes.filter(x => !n.key || x.key !== n.key); S.notes.unshift({ day: S.day, min: S.min, ...n }); chime();
  if (S.locked) paintLock(); else { banner(S.notes[0]); if (!here()) render(); if ($(".notes", phone)) shade(); }
}
function clearNotes(v) { S.notes = S.notes.filter(n => !(n.to && n.to.k === v.k && n.to.id === v.id)); }
function say(id, text, who = id, more = {}) {
  const t = S.th[id], see = viewing(id); t.msgs.forEach(m => { m.read = true; }); t.msgs.push({ day: S.day, min: S.min, who, text, ...more }); t.typing = false;
  if (see) { t.seen = t.msgs.length; buzz(20); render("end"); } else notify({ app: appOf(id), title: C.PEOPLE[id].name, text: (C.PEOPLE[id].group ? C.PEOPLE[who].name + "：" : "") + (text ?? (more.cut ? said(more) : said(more) + "を送信しました")), to: { k: "thread", id } });
}
// 相手が読んで（既読がついて）から、入力中になる
async function type(id, gap = .7) { const t = S.th[id]; if (t.msgs.some(m => m.me && !m.read)) { t.msgs.forEach(m => { m.read = true; }); if (viewing(id)) render("end"); } await wait(Math.max(gap, .7)); t.typing = true; if (viewing(id)) render("end"); }
// 送った言葉を、相手が取り消す。「送信が取り消されました」の跡が残るので、あとから見てもわかる
async function retract(id, secs) { await type(id); await wait(secs); say(id, null, id, { cut: true }); }
// 何か書きかけて、やめる。見ていなくても話が通じる場面でだけ使う
async function hesitate(id, secs) { await type(id); await wait(secs); S.th[id].typing = false; if (viewing(id)) render("end"); }
async function talk(id, lines) { for (const [s, text, who, more] of lines) { if (s > 1.5 && !C.PEOPLE[id].group && !C.PEOPLE[id].auto) { await wait(s * .2); await type(id, s * .2); await wait(s * .6); } else await wait(s); say(id, text, who, more); } }
const offer = (id, choices) => { S.th[id].choices = choices; if (viewing(id)) render("end"); };
const shut = id => { S.th[id].choices = []; if (comp?.id === id) comp = null; if (viewing(id)) render("end"); };

// ---- 打って、送る ----
// 選んだ言葉を一文字ずつ打つ。途中でほかの言葉を選ばれたら null
async function typeIn(id, c, text, speed = .06) {
  const mine = comp = { id, c, text: "", busy: true }; if (viewing(id)) render("end");
  for (const ch of text) { await wait(speed); if (comp !== mine) return null; mine.text += ch; paintComp(); } return mine;
}
// 打ち終わり。送れるようにする
const ready = mine => { mine.busy = false; if (viewing(mine.id)) render("end"); };
const clear = () => { comp = null; };
function send() {
  if (!comp || comp.busy) return; const mine = comp, { id, c, text } = mine, t = S.th[id];
  t.msgs.push({ me: true, who: "me", ...(c.img ? { img: c.img, alt: c.alt } : { text }), day: S.day, min: S.min, read: false }); t.seen = t.msgs.length; t.choices = []; S.done[c.id] = true; C.sent?.(mine); comp = null; render("end");
}
const paintComp = () => { const n = $(".comp", scr); if (n) { n.firstChild.textContent = comp.text; n.classList.toggle("empty", !comp.text); } };

// ---- 画面の移り変わり ----
function open(v) { S.locked = false; $(".lock", phone)?.remove(); closeSheets(); S.nav = [{ k: v.k === "thread" ? appOf(v.id) : C.parent?.[v.k] ?? v.k }]; if (S.nav[0].k !== v.k) S.nav.push({ ...v }); render("end"); }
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
const homeView = () => { const cell = k => { const n = C.badges.includes(k) ? unreadIn(k) : 0; const name = k === "set" ? GEAR[0] : C.APPS[k][0]; return btn("cell", name + (n ? `、未読${n}件` : ""), () => { S.nav = [{ k }]; render(); }, icon(k), el("span", { class: "nm" }, name), n ? el("i", { class: "badge" }, String(n)) : null); };
  return [el("div", { class: "h-top" }, el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, dayName(S.day))), el("div", { class: "grid" }, [...C.grid(), "set"].map(cell)), el("div", { class: "dock" }, C.dock.map(cell))]; };

const HIDES = ".sheet,.alarm,.off", watch = uncover(HIDES, () => render());

// ---- ロック画面と通知 ----
const noteRow = n => btn("l-note", null, () => { if (S.bag || S.over) return; S.notes = S.notes.filter(x => x !== n); open(n.to ?? { k: C.first }); }, icon(n.app), el("span", {}, el("b", {}, n.title), el("span", {}, n.text)), el("small", {}, n.day === S.day ? hhmm(n.min) : dayName(n.day).slice(-2, -1) + "曜"));
function paintLock() {
  $(".lock", phone)?.remove(); const today = S.events.filter(e => e[0] === S.day && mins(e[1]) >= S.min).slice(0, 2), ws = S.widgets ?? [];
  phone.append(el("div", { class: "lock", role: "group", "aria-label": "ロック画面" }, el("div", { class: "l-top" }, el("span", {}, dayName(S.day)), el("b", { class: "js-time" }, hhmm(S.min)), el("span", { class: "place" }, svg(I.pin), el("span", { class: "sr" }, "現在地　"), S.place)),
    S.shown ? el("p", { class: "mind" }, S.shown) : null,
    today.length || ws.length ? el("div", { class: "wid" }, today.length && !S.over ? el("p", {}, el("small", {}, "このあとの予定"), today.map(e => el("span", {}, `${e[1]}　${e[2]}`))) : null, ws.map(w => el("p", {}, el("small", {}, w[0]), el("span", {}, w[1])))) : null,
    el("div", { class: "l-notes" }, S.notes.map(noteRow)), S.over ? null : btn("l-open", null, () => { S.locked = false; $(".lock", phone).remove(); S.nav = []; render(); }, "ロックを解除")));
}
function banner(n) { const b = $(".banner", phone); b.replaceChildren(icon(n.app), el("span", {}, el("b", {}, n.title), el("span", {}, n.text))); b.onclick = () => { b.classList.remove("on"); S.notes = S.notes.filter(x => x !== n); open(n.to ?? { k: C.first }); }; b.classList.add("on"); bannerAt = T; }
function shade() { closeSheets(); const n = el("div", { class: "sheet top notes", role: "dialog", "aria-label": "通知", onclick: e => e.target === n && n.remove() }, el("div", { class: "panel" }, el("header", {}, el("h2", {}, "通知"), btn("ib", "閉じる", () => n.remove(), svg(I.close))), el("div", { class: "body" }, S.notes.length ? S.notes.map(noteRow) : el("p", { class: "note" }, "通知はありません")))); phone.append(n); }
// 主人公の胸のうち。次に電話を見るとき（ロック画面）か、伏せているあいだに、1度だけ出る
const think = text => { S.mind = text; }, mind = () => S.mind ? el("p", { class: "mind" }, S.mind) : null;
// まだ読んでいない言葉やニュース、見ていない胸のうちがあるあいだは、次へ進めない（C.hold の作品だけ）。その瞬間に画面を見ていなくても、話がわかるようにするため
const missed = () => C.hold && !S.bag && (S.locked && !!S.shown || S.notes.some(n => n.key === "news") || Object.values(S.th).some(t => t.msgs.slice(t.seen).some(m => !m.me)));
async function caught() { if (!missed()) return; const again = () => { chime(); if (!S.locked && S.notes[0]) banner(S.notes[0]); }; await need(() => !missed(), 25, [again, again, again]); await wait(2.5); }
async function sleep(day, time, cap = time, place = S.place) {
  await caught(); comp = null; const n = el("div", { class: "off" }); phone.append(n); $(".banner", phone).classList.remove("on"); closeSheets(); await wait(1.1);
  S.day = day; S.place = place; S.trip = S.watch = null; S.locked = true; S.nav = []; S.web = { q: "", page: null }; scr.replaceChildren(); at(time, cap); S.shown = S.mind ?? (S.bag ? S.shown : null); S.mind = null; paintLock(); await wait(.7); n.classList.add("bye"); await wait(.5); n.remove(); touched = T;
}
// 移動。地図の現在地は、時計の進みに合わせて動く
function depart(to, path, dep, arr, how) { S.trip = { to, path, dep: mins(dep), arr: mins(arr), how }; at(dep, arr); notify({ key: "trip", app: "map", title: `${to}へ移動中`, text: `到着予定 ${arr}　${how}`, to: { k: "map" } }); }
function arrive() { S.shown = null; const t = S.trip; S.min = S.cap = t.arr; t.done = true; S.place = t.to; paintTime(); notify({ key: "trip", app: "map", title: t.to, text: "到着しました", to: { k: "map" } }); }
async function trip(to, path, dep, arr, how, secs) { depart(to, path, dep, arr, how); await until(() => here()?.k === "map", 4, 1e6); at(dep, arr, (mins(arr) - mins(dep)) / secs); await wait(secs); arrive(); await wait(2.2); }

// 人と話しているあいだ。スマホは手の中になく、時刻だけが進む
async function facedown(mode, time, secs) {
  await caught(); const told = C.hold && !!S.mind; comp = null; closeSheets(); $(".banner", phone).classList.remove("on"); const n = el("div", { class: "off down", role: "status" }, el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, C.down?.(mode) ?? mode), mind()); phone.append(n); S.mind = S.shown = null;
  S.cap = mins(time); S.rate = 0; await wait(1); S.rate = (S.cap - S.min) / secs; await wait(secs); S.min = S.cap; if (told) { let go = false; n.append(btn("l-open", null, () => { go = true; }, "電話を見る")); await hold(() => go || undefined); } S.locked = true; S.nav = []; scr.replaceChildren(); paintLock(); await wait(.8); n.classList.add("bye"); await wait(.4); n.remove(); touched = T;
}
// ---- アプリ ----
const said = m => m.cut ? "送信が取り消されました" : m.text ?? (m.img ? "写真" : "スタンプ");
const lastOf = id => S.th[id].msgs.at(-1) ?? { day: S.day, min: S.min, text: "" }; // まだ何も書いていない相手は、いまの時刻に並べる
const list = k => [bar(C.APPS[k][0]), scroll("list", Object.keys(S.th).filter(id => appOf(id) === k && (S.th[id].msgs.length || S.th[id].choices.length)).sort((a, b) => { const x = lastOf(a), y = lastOf(b); return y.day - x.day || y.min - x.min; }).map(id => { const p = C.PEOPLE[id], m = lastOf(id), n = unread(id); if (C.gone?.(id, m)) return btn("row", null, () => go({ k: "thread", id }), face(p), el("span", { class: "tx" }, el("b", {}, p.name), el("span", {}, "メッセージは消えました"))); return btn("row", null, () => go({ k: "thread", id }), face(p), el("span", { class: "tx" }, el("b", {}, p.name), el("span", {}, said(m))), el("span", { class: "side" }, el("time", {}, m.day === S.day ? hhmm(m.min) : dayName(m.day).slice(0, -3)), n ? el("i", { class: "badge" }, String(n)) : null)); }))];
VIEWS.talk = () => list("talk");
VIEWS.set = () => [bar("設定"), scroll("pad", el("small", { class: "cap" }, "このゲームについて"), el("dl", { class: "card-list ver" }, versionRows().map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b)))))];
VIEWS.thread = ({ id }) => {
  const p = C.PEOPLE[id], t = S.th[id], rows = []; let prev;
  for (const m of t.msgs) { if (C.gone?.(id, m)) continue;
    if (prev?.day !== m.day) rows.push(el("p", { class: "day" }, dayName(m.day))); const cont = prev && prev.day === m.day && prev.who === m.who;
    const body = m.img && !m.cut ? el("img", { class: "sent", src: BASE + m.img, alt: m.alt, onload: () => { if (viewing(id)) { const s = $(".scroll", scr); s.scrollTop = s.scrollHeight; } } }) : C.body?.(m) ?? el("span", { class: "bb" + (m.cut ? " cut" : "") }, m.cut ? said(m) : m.text);
    rows.push(el("div", { class: "msg" + (m.me ? " me" : "") + (cont ? " cont" : "") }, m.me ? null : face(C.PEOPLE[m.who]), el("div", { class: "wrap" }, p.group && !m.me && !cont ? el("small", {}, C.PEOPLE[m.who].name) : null, body, m.link ? btn("main", null, () => C.link(m.link), m.link.text) : null, m.like ? el("span", { class: "liked" }, svg(I.heart), "いいね") : null), el("small", {}, m.me && m.read && !m.cut ? el("span", {}, "既読") : null, hhmm(m.min)))); prev = m;
  }
  const mine = comp?.id === id ? comp : null, cs = t.choices, can = mine && !mine.busy;
  const chips = mine?.busy ? cs.map(c => el("span", { class: "chip wait" }, c.label ?? c.text)) : [can && mine.c.more && !mine.more ? btn("chip add", null, () => C.addTo(mine.c.more), mine.c.more.label) : null, ...cs.map(c => btn("chip" + (c.word ? " word" : "") + (mine?.c === c ? " on" : ""), null, () => C.choose(id, c), c.label ?? c.text))];
  const box = el("div", { class: "comp" + (mine?.text ? "" : " empty"), role: "textbox", "aria-readonly": "true", "aria-label": "入力欄" }, el("span", {}, mine?.text ?? ""), mine ? el("i", { class: "caret" }) : null);
  chips.forEach((c, i) => c && c.setAttribute("data-f", "c" + i));
  return [bar(p.name), scroll("thread", C.notice?.(id) ? el("p", { class: "day fade" }, C.notice(id)) : null, rows, t.typing ? el("p", { class: "typing", role: "status" }, el("i"), el("i"), el("i"), el("span", { class: "sr" }, "入力中")) : null), (p.auto || C.closed?.(id) != null) && !cs.length ? el("p", { class: "nosend" }, C.closed?.(id) ?? "このアカウントには返信できません") : el("div", { class: "foot" }, cs.length ? el("div", { class: "picks" }, chips) : null, el("div", { class: "write" }, box, el("button", { type: "button", class: "ib go", "aria-label": "送信", "data-f": "send", disabled: !can, onclick: send }, svg(I.send))))];
};
VIEWS.cal = () => [bar("カレンダー"), scroll("list", [...new Set(S.events.map(e => e[0]))].filter(d => d >= S.day).sort((a, b) => a - b).map(d => el("section", { class: "visit" }, el("h3", {}, dayName(d) + (d === S.day ? "　今日" : "")), S.events.filter(e => e[0] === d).sort((a, b) => mins(a[1]) - mins(b[1])).map(e => el("p", {}, el("time", {}, e[1]), e[2])))))];
VIEWS.cam = () => {
  const pic = x => typeof x === "string" ? { img: x, alt: "撮った写真" } : x, go = () => { if (!S.cam) return; S.shots.push(S.cam); S.cam = null; S.done.shot = true; phone.append(el("div", { class: "flash" })); setTimeout(() => $(".flash", phone)?.remove(), 450); render(); };
  return [el("div", { class: "finder" }, S.cam ? el("img", { src: BASE + pic(S.cam).img, alt: pic(S.cam).alt }) : el("p", {}, S.shots.length ? "撮影しました" : C.desk ?? "")), el("div", { class: "shoot" }, S.shots.length ? el("img", { src: BASE + pic(S.shots.at(-1)).img, alt: pic(S.shots.at(-1)).alt }) : el("span"), btn("shutter", "撮影", go), el("span"))];
};
const alongside = (path, k) => { const seg = path.slice(1).map((p, i) => [path[i], p, Math.hypot(p[0] - path[i][0], p[1] - path[i][1])]); let d = seg.reduce((a, s) => a + s[2], 0) * k; for (const [a, b, l] of seg) { if (d <= l) return [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l]; d -= l; } return path.at(-1); };
const whereAmI = () => { const t = S.trip; return t ? alongside(t.path, t.done ? 1 : Math.min(1, Math.max(0, (S.min - t.dep) / (t.arr - t.dep)))) : C.TOWN[S.place]; };
const paintTrip = () => $(".me-pin", scr)?.setAttribute("transform", `translate(${whereAmI().join(" ")})`);
VIEWS.map = () => {
  const t = S.trip, m = el("div", { class: "town-map" }), goal = t?.to ?? S.place;
  m.innerHTML = `<svg viewBox="0 0 390 540" preserveAspectRatio="xMidYMid slice" role="img" aria-label="町の地図"><rect width="390" height="540" fill="#edf0e6"/><path d="M-10 330Q60 310 130 325T260 312 400 330V356Q300 336 200 346T-10 352z" fill="#a9cfe0"/><path d="${C.parks}" fill="#d3e3c1"/><g stroke="#fff" stroke-width="15" fill="none"><path d="M80 0V540M200 0V540M320 0V540M0 110H390M0 250H390M0 390H390M0 470H390"/></g><path d="M0 60L390 30" stroke="#b9bfc4" stroke-width="7" stroke-dasharray="14 6"/>${t ? `<path d="M${t.path.map(p => p.join(" ")).join("L")}" fill="none" stroke="#3b7ea6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : ""}${Object.entries(C.TOWN).map(([n, [x, y, dy = -17]]) => `<g transform="translate(${x} ${y})"><circle r="8" fill="${n === goal ? "#c4523c" : "#5b6b7c"}" stroke="#fff" stroke-width="3"/><text y="${dy}" text-anchor="middle" font-size="15" font-weight="700" fill="#27333a" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></g>`).join("")}<g class="me-pin"><circle class="halo" r="22" fill="#2f7fd0" opacity=".25"/><circle r="10" fill="#2f7fd0" stroke="#fff" stroke-width="4"/></g></svg>`;
  queueMicrotask(paintTrip); return [bar("地図"), m, el("div", { class: "eta", role: "status" }, el("b", {}, S.watch ? S.watch[0] : goal), el("span", {}, S.watch ? S.watch[1] : !t ? "現在地" : t.done ? "到着しました" : `到着予定 ${hhmm(t.arr)}　${t.how}`), S.acts?.length ? el("div", { class: "acts" }, S.acts.map((a, i) => btn("main" + (i ? " sub2" : ""), null, () => { if (a.go) return go({ k: a.go }); S.acts = []; S.done[a.id] = true; C.chose?.(a.id); render(); }, a.label))) : null)];
};
VIEWS.web = () => {
  const w = S.web, pg = w.page === "now" ? { id: "now", ...C.now(S.headline) } : C.PAGES.find(p => p.id === w.page); if (pg) S.done["page:" + pg.id] = true;
  const find = async q => { if (!q.trim()) return; document.activeElement?.blur(); w.q = q.trim(); w.asked = w.q; w.page = null; w.focus = false; S.done.searched = true; if (!S.hist.includes(w.q)) S.hist.unshift(w.q); render(); };
  const type = async q => { w.focus = false; for (let i = 1; i <= q.length; i++) { await wait(.07); const n = $(".url input", scr); if (n) n.value = q.slice(0, i); } find(q); };
  const input = el("input", { type: "search", value: w.q, placeholder: "検索", "aria-label": "検索", autocomplete: "off", "data-f": "q", oninput: e => { w.q = e.target.value; }, onfocus: () => { if (!w.focus) { w.focus = true; S.done.history = true; if (!w.page) { const n = $(".scroll", scr); n.replaceWith(VIEWS.web()[1]); } } } });
  const head = el("form", { class: "url", onsubmit: e => { e.preventDefault(); find(input.value); } }, S.web.page ? btn("ib", "戻る", back, svg(I.back)) : svg(I.search), input), body = [];
  if (pg) body.push(site(pg));
  else if (w.focus || !w.asked) { if (w.focus) { if (S.suggest) body.push(el("h2", { class: "sub" }, "入力の候補"), btn("row hist", null, () => type(S.suggest), svg(I.search), el("span", { class: "tx" }, el("b", {}, S.suggest)))); body.push(el("h2", { class: "sub" }, "前に調べたこと"), S.hist.map(h => btn("row hist", null, () => type(h), svg(I.clock), el("span", { class: "tx" }, el("span", {}, h))))); } else body.push(el("p", { class: "count" }, "上の欄を押して、調べたいことを書きます。")); }
  else { const hit = C.PAGES.filter(p => (!p.from || S.day >= p.from) && new RegExp(p.match).test(w.asked)); body.push(el("p", { class: "count" }, hit.length ? `「${w.asked}」の検索結果` : `「${w.asked}」に一致するページは見つかりませんでした。`), hit.map(p => p.care ? el("p", { class: "care" }, p.care) : btn("res", null, () => { w.page = p.id; render(); }, el("small", {}, p.url), el("b", { class: p.old ? "old" : "" }, p.title), el("span", {}, p.desc), p.old ? el("small", {}, "前に見たページ") : null))); }
  return [head, scroll("list", body)];
};
// 本文は、文字列、見出し { h }、箇条書き [...]、ほかのページへ { to, text }。それ以外は作品の C.block が受ける
const site = p => el("div", { class: "site " + p.look }, el("div", { class: "mast" }, p.site), el("article", {}, el("h1", {}, p.title), p.body.map(b => typeof b === "string" ? el("p", {}, b) : b.h ? el("h2", {}, b.h) : Array.isArray(b) ? el("ul", {}, b.map(x => el("li", {}, x))) : b.to ? btn("lk", null, () => { S.web.page = b.to; render(); }, b.text) : C.block(b))));

// ---- 始まりと終わり ----
const page = (...k) => { playing = false; phone = scr = null; app.replaceChildren(el("div", { class: "desk dark" }, ...k)); scrollTo(0, 0); };
function soundBox() { const c = el("input", { type: "checkbox", checked: sound, onchange: e => { sound = e.target.checked; } }); return el("label", { class: "snd" }, c, C.soundLabel ?? "通知音を鳴らす"); }
function intro() { page(el("div", { class: "intro" }, el("h1", {}, C.INTRO.title), C.INTRO.body.map(t => el("p", {}, t)), el("ul", { class: "how" }, C.INTRO.how.map(t => el("li", {}, t))), soundBox(), btn("ask", null, () => { S = C.fresh(); run(); }, C.INTRO.button), C.more?.())); }
function resume(old) { page(el("div", { class: "scene fin" }, el("h1", {}, C.INTRO.title), el("p", {}, `${dayName(old.day)}まで進んでいます`), soundBox(), btn("ask", null, () => { S = old; run(); }, "続きから"), btn("ask sub", null, () => { store(C.KEY, null); intro(); }, "はじめから"), C.more?.())); }
// 場面に渡す道具。作品は extend で足す
// 送った言葉を、だれかが取り消す
const undo = id => { const m = S.th[id].msgs.findLast(x => x.me); if (m) { m.cut = true; if (viewing(id)) render("end"); } };
const G = { get S() { return S; }, wait, until, need, at, notify, say, talk, hesitate, retract, caught, think, offer, shut, undo, sleep, trip, depart, arrive, facedown, viewing, open, seeing: k => here()?.k === k && !covered(), render: () => render(), now: () => T, lock: () => { S.locked = true; paintLock(); },
  // 言葉を並べて、どれかが送られるのを待つ。送られた言葉の id を返す
  reply: async (id, cs, idle, nudges) => { S.th[id].from = T; offer(id, cs); await need(() => cs.some(c => S.done[c.id]), idle, nudges); return cs.find(c => S.done[c.id]).id; },
  // いくつかの会話や電話のうち、先に起きたものの id を返す。どれも起きなければ待ち続ける
  race: async (ids, idle, nudges) => { const hit = () => ids.find(i => S.done[i]); await need(hit, idle, nudges); return hit(); } };
// 場面の始まりに呼ぶ。ここまでの記録を残す
const mark = () => { S.done = {}; store(C.KEY, S); start = touched = T; };
async function run() {
  scr = el("section", { class: "screen home", "aria-label": "電話の画面" });
  phone = el("div", { class: "phone " + C.cls }, btn("status", "通知を開く", () => S.locked || shade(), el("b", { class: "js-time" }, hhmm(S.min)), el("span", {}, svg("<path d='M4 18v-3M9 18v-6M14 18V9M19 18V5'/>"), svg("<rect x='2' y='8' width='17' height='9' rx='2.5'/><path d='M22 11v3'/><path d='M5 12.500h6' stroke-width='4'/>"))), scr,
    el("nav", { class: "keysbar", "aria-label": "電話の操作" }, btn("", "戻る", back, svg(I.back)), btn("", "ホーム", home, svg(I.home)), btn("", "通知", shade, svg(I.bell))), btn("banner", null, null));
  watch(phone);
  for (const e of ["pointerdown", "keydown", "wheel", "touchmove"]) phone.addEventListener(e, () => { touched = T; }, { passive: true });
  app.replaceChildren(el("div", { class: "desk dark table" }, phone)); fit(); paintLock(); last = performance.now(); playing = true; play(() => {});
  await C.play(G);
}
function fit() { const h = visualViewport?.height ?? innerHeight; document.documentElement.style.setProperty("--vh", h + "px"); if (!phone) return; phone.style.zoom = innerWidth > 560 ? Math.min(1, (h - 32) / 844) : ""; }
// resumable(old) が true なら「続きから」を出す
function boot(c, resumable) {
  C = c; if (c.extend) Object.assign(G, c.extend); addEventListener("resize", fit); visualViewport?.addEventListener("resize", fit); fit();
  const raw = store(C.KEY), old = raw && C.mend ? C.mend(raw) : raw; if (old?.over) { S = old; C.after(); } else if (old && resumable(old)) resume(old); else intro();
}
const again = () => { store(C.KEY, null); location.reload(); };

export { S, phone, scr, T, comp, BASE, VIEWS, G, boot, threads, dayName, icon, page, again, mark, wait, until, hold, need, at, paintTime, tone, play, buzz, chime, here, covered, viewing, appOf, notify, say, type, talk, hesitate, offer, shut, typeIn, ready, clear, send, paintComp, open, go, back, home, closeSheets, bar, scroll, render, paintLock, sleep, trip, depart, arrive, facedown, list };
