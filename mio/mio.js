// 「ミオのスマホ」だけの画面と流れ。物語の文は scenes.js、電話の土台は ../phone/story.js にある
import { PEOPLE, HISTORY, EVENTS, ALARMS, PAGES, TOWN, FORM, INTRO, AFTER, scenes } from "./scenes.js";
import { $, el, btn, svg, I, face, mins, hhmm, store } from "../phone/parts.js";
import { S, phone, scr, comp, BASE, VIEWS, boot, threads, dayName, icon, page, again, mark, wait, until, hold, paintTime, tone, play as sing, buzz, notify, typeIn, ready, clear, paintComp, go, closeSheets, bar, scroll, render, paintLock, list } from "../phone/story.js";

const KEY = "novel:mio:v1";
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
const fresh = () => ({ scene: 0, day: 1, min: 360, cap: 360, rate: .1, place: "自宅", trip: null, queue: null, locked: true, nav: [], notes: [], drafts: [], done: {}, marks: {}, widgets: [], events: [...EVENTS], hist: ["オムライス 卵2個 3人分", "上ばき 洗い方 すぐ乾く"], web: { q: "", page: null }, form: {}, meet: {}, cam: null, shots: [],
  memos: { mine: { title: "そのうち", lines: ["ソウタの上ばき 21cm", "牛乳 たまご 食パン", "電気代 25日まで"] } }, th: threads(HISTORY) });
const ring = () => { sing(() => [0, .2, .4].forEach(t => tone(880, t, .15, .1))); buzz([200, 120, 200]); };
const remind = (title, to, text = "リマインダー") => notify({ app: "clock", title, text, to });
const draft = (text, to) => S.drafts.unshift({ text, to, day: S.day, min: S.min });

// ---- 打つ、止まる、消える ----
// 選んだ言葉を一文字ずつ打つ。stall のある言葉は途中で止まり、一文字ずつ消えて、下書きに入る
async function choose(id, c) {
  if (comp?.busy) return; const t = S.th[id];
  if (c.words) { clear(); t.choices = c.words(S); return render("end"); }
  if (c.block) { draft(c.label, PEOPLE[id].name); return cover(el("div", { class: "drop" }, el("header", {}, icon("cal"), el("b", {}, `カレンダー　${dayName(S.day)}`)), c.block.map(([h, x]) => el("p", {}, el("time", {}, h), x))), 3.2); }
  if (c.like) { t.msgs.findLast(m => m.img).like = true; S.done[c.id] = true; t.choices = []; return render("end"); }
  const mine = await typeIn(id, c, c.stall ?? c.text, .09), alive = () => comp === mine; if (!mine) return;
  if (c.stall) {
    await wait(2.6); for (; mine.text; paintComp()) { await wait(.15); if (!alive()) return; mine.text = mine.text.slice(0, -1); }
    S.marks[c.id] = (S.marks[c.id] ?? 0) + 1; draft(c.draft ?? c.stall, PEOPLE[id].name); await wait(.4); if (alive()) { clear(); render("end"); }
  } else ready(mine);
}
async function addTo(more) { const mine = comp; mine.busy = true; mine.more = more.id; render("end"); for (const ch of more.add) { await wait(.09); if (comp !== mine) return; mine.text += ch; paintComp(); } mine.busy = false; render("end"); }
// 画面の上にかぶさって、しばらくすると消えるもの
async function cover(node, s) { const n = el("div", { class: "cover", role: "status" }, node); phone.append(n); await wait(s); n.classList.add("bye"); await wait(.35); n.remove(); }

async function alarm(title, next, idle, by) {
  S.done.alarm = null; S.alarm = true; ring(); const end = v => () => { S.done.alarm = v; };
  const n = el("div", { class: "alarm", role: "alertdialog", "aria-label": "アラーム " + title }, el("span", {}, dayName(S.day)), el("b", { class: "js-time" }, hhmm(S.min)), el("h2", {}, title), btn("stop", null, end("stop"), "止める"), btn("snooze", null, end("snooze"), "スヌーズ（5分）"), next ? el("p", {}, svg(I.clock), `次のアラーム　${next}`) : null);
  phone.append(n); $(".stop", n).focus({ preventScroll: true }); await until(() => S.done.alarm, idle, by); S.alarm = false; n.remove(); return S.done.alarm ?? "auto";
}

// ---- アプリ ----
VIEWS.school = () => list("school");
const STAMP = { ok: "<circle cx='50' cy='50' r='42' fill='#f4c95d'/><path d='M34 42v6M66 42v6' stroke='#3a2f1c' stroke-width='6' stroke-linecap='round'/><path d='M32 62q18 16 36 0' fill='none' stroke='#3a2f1c' stroke-width='5' stroke-linecap='round'/>", bye: "<path d='M20 54q0-34 30-34t30 34q0 30-30 30T20 54z' fill='#8fc7bd'/><path d='M24 30l-6-16 18 8zM76 30l6-16-18 8z' fill='#8fc7bd'/><path d='M36 50q4-5 8 0M56 50q4-5 8 0M44 62q6 5 12 0' fill='none' stroke='#25413c' stroke-width='4' stroke-linecap='round'/>" };
const stamp = k => { const s = el("span", { class: "stamp", role: "img", "aria-label": "スタンプ" }); s.innerHTML = `<svg viewBox="0 0 100 100">${STAMP[k]}</svg>`; return s; };
VIEWS.draft = () => [bar("下書き"), scroll("list", S.drafts.length ? [el("p", { class: "count" }, `送信していない下書き　${S.drafts.length}件`), S.drafts.map(d => el("div", { class: "row flat" }, el("span", { class: "tx" }, el("b", {}, d.text), el("span", {}, d.to)), el("time", {}, `${dayName(d.day).slice(-2, -1)} ${hhmm(d.min)}`)))] : el("p", { class: "count" }, "下書きはありません"))];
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
VIEWS.queue = () => { const q = S.queue; return [bar("順番待ち"), scroll("pad queue", el("p", {}, "さくら野市役所　2階"), el("p", {}, "あなたの番号"), el("strong", {}, "42"), q == null ? el("p", {}, "受付は終わりました") : q ? [el("p", {}, "待ち人数"), el("b", {}, `あと${q}人`)] : el("b", { class: "call" }, "3番窓口へお越しください"), el("p", { class: "tiny" }, q ? "順番が近づくと、通知でお知らせします。" : ""))]; };
// 調べたページの中の、持ち物の表と、メモに写せる行
const block = b => b.rows ? el("dl", { class: "card-list" }, b.rows.map(([x, y]) => el("div", {}, el("dt", {}, x), el("dd", {}, y)))) : b.copy.map((x, i) => { const on = S.memos.need?.lines.includes(x); return btn("line cp", (on ? "コピー済み " : "メモにコピー ") + x, () => { (S.memos.need ??= { title: "市役所に持っていくもの", lines: [] }).lines.includes(x) || S.memos.need.lines.push(x); render(); }, el("span", {}, x), on ? svg(I.check) : svg(I.copy)); });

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

// ---- 終わり、進める ----
// 前の版で途中まで遊んだ記録も、続けられるようにする
function mend(o) { if (!o) return o; const s = { ...fresh(), ...o }; for (const id of Object.keys(s.th)) if (!PEOPLE[id]) delete s.th[id]; s.notes = s.notes.filter(n => n.to?.k !== "thread" || s.th[n.to.id]); return s; }
function after() {
  const seen = [...S.drafts].reverse();
  page(el("div", { class: "aft" }, el("h1", {}, AFTER.title), seen.length ? el("ul", { class: "unsent" }, seen.map(d => el("li", {}, el("b", {}, d.text), el("small", {}, `${dayName(d.day)} ${hhmm(d.min)}　${d.to}`)))) : el("p", {}, AFTER.none), el("h2", {}, AFTER.ask), AFTER.questions.map(q => el("p", { class: "q2" }, q)), el("p", { class: "tiny" }, AFTER.note), btn("ask", null, again, "もう一度、はじめから")));
}
// 最後の画面。残す通知だけを並べて、電話を置いてもらう
const finish = async (...keep) => { S.over = true; for (const n of keep.reverse()) { S.notes = S.notes.filter(x => x.to?.id !== n.to.id); S.notes.unshift({ day: S.day, min: S.min, ...n }); } S.locked = true; closeSheets(); paintLock(); await wait(9); const b = btn("l-open", null, () => { S.done.down = true; }, "スマホを置く"); $(".lock", phone).append(b); await hold(() => S.done.down || undefined); store(KEY, S); after(); };
async function play(g) { for (; S.scene < scenes.length; S.scene++) { mark(); await scenes[S.scene](g); } }
boot({
  KEY, PEOPLE, PAGES, TOWN, INTRO, APPS, cls: "mio", month: [2026, 5], first: "clock", badges: ["talk", "school"], grid: () => ["cal", "clock", "cam", "map", "draft"], dock: ["talk", "school", "web", "memo"], parent: { note: "memo", form: "school", meet: "school" }, stay: ["map", "queue"], limit: 180, soundLabel: "通知音とアラームの音を鳴らす", parks: "M225 135h70v90h-70zM20 20h140v64H20zM225 420h70v90h-70z",
  fresh, mend, play, after, choose, addTo, block, link: l => go(l.to), sent: m => { if (m.more) S.done[m.more] = true; }, body: m => m.stamp ? stamp(m.stamp) : null, down: mode => [svg(I.moon), `集中モード　${mode}`],
  tick: (T, dt) => { if (S.alarm && Math.floor(T / 1600) !== Math.floor((T - dt) / 1600)) ring(); }, extend: { remind, alarm, ask, finish }
}, old => old.scene > 0);
