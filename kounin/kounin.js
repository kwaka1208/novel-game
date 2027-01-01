// 「後任」だけの画面と流れ。物語の文は scenes.js（ハル）と nao.js（ナオ）、電話の土台は ../phone/story.js にある。見た目の土台は phone.css と mio.css
import * as HARU from "./scenes.js";
import * as NAO from "./nao.js";
import { $, el, btn, svg, I, store } from "../phone/parts.js";
import { S, phone, scr, T, comp, BASE, VIEWS, G, notify, here, boot, threads, icon, page, again, mark, dayName, wait, chime, appOf, typeIn, ready, open, go, home, closeSheets, bar, scroll, render, list } from "../phone/story.js";

// どちらの電話をひらいているかは SIDEKEY に残す。ナオの電話は、ハルの結末のあとにひらける
const SIDEKEY = "novel:kounin:side", nao = store(SIDEKEY) === "nao", M = nao ? NAO : HARU, KEY = `novel:kounin:${nao ? "nao" : "haru"}:v1`;
const { PEOPLE, HISTORY, EVENTS, PAGES, HIST, TOWN, MONEY, FORM, INTRO, ENDS, CALLS, CONTACTS, BEGIN, scenes } = M;
const swap = side => { store(SIDEKEY, side); location.reload(); };
const APPS = {
  list: ["名簿", "#56636e", "<path d='M11 9h18v22H11z' fill='#fff'/><path d='M14 15h12M14 20h12M14 25h8' stroke='#56636e' stroke-width='2.400'/>"],
  memo: ["引き継ぎ", "#e9d9a8", "<path d='M11 8h18v24H11z' fill='#fffdf4'/><path d='M14 14h12M14 19h12M14 24h12' stroke='#b89a4a' stroke-width='1.800'/><path d='M11 8h18v4H11z' fill='#c9a256'/>"],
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

// log は選んだ言葉の記録。もう1台の電話（ナオ）で遊ぶときに、12番の返事として使う。id は後から変えない
const fresh = () => ({ scene: "noon", day: 2, min: 758, cap: 758, rate: .1, place: "専門学校", trip: null, locked: true, nav: [], notes: [], done: {}, weak: [], wavers: 0, log: [], events: [...EVENTS], hist: [...HIST], web: { q: "", page: null }, form: {}, cam: null, shots: [], money: [...MONEY], apps: ["web", "cam", "map", "cal", "pics", "phone"], acts: [], line: false, bond: 0, exits: [], flags: {}, end: null, ...structuredClone(BEGIN),
  th: threads(HISTORY) });


// ---- 選んで、打つ ----
// 選んだ言葉を一文字ずつ打つ。送る前なら、ほかの言葉を選び直せる。選び直しと長い間は「迷った回数」に数える
const waver = id => { S.wavers++; S.log.push({ id, waver: true }); };
async function choose(id, c) {
  if (comp?.busy) return; if (comp && comp.c !== c) waver(comp.c.id); const mine = await typeIn(id, c, c.text); if (mine) ready(mine);
}
// 送ったあとに残す記録
function sent({ id, c }) { const t = S.th[id], took = T - t.from; S.log.push({ id: c.id, sec: Math.round(took / 1000) }); if (took > 25000) waver(c.id); if (c.weak && !S.weak.includes(c.weak)) S.weak.push(c.weak); }

// 証拠品の袋に入った電話。触っても開かない
const bag = on => { phone.classList.toggle("bagged", on); S.bag = on; };
// 知らないだれかの電話
async function stranger(day, time, name, lines) {
  const n = el("div", { class: "lock other", role: "group", "aria-label": "別の電話" }, el("div", { class: "l-top" }, el("span", {}, dayName(day)), el("b", {}, time)), el("div", { class: "l-notes" })); phone.append(n); await wait(3);
  for (const x of lines) { chime(); $(".l-notes", n).prepend(el("div", { class: "l-note in" }, icon("talk"), el("span", {}, el("b", {}, name), el("span", {}, x)))); await wait(5); }
}

VIEWS.kata = () => list("kata");
VIEWS.pics = () => [bar("写真"), scroll("pics", S.shots.length ? [...S.shots].reverse().map(p => el("img", { src: BASE + p.img, alt: p.alt })) : el("p", { class: "count" }, "写真はありません"))];
VIEWS.pay = () => { const total = S.money.reduce((a, m) => a + m[2], 0), yen = n => Math.abs(n).toLocaleString("ja-JP") + "円"; return [bar("さいふ"), scroll("list", el("div", { class: "bal" }, el("small", {}, "残高"), el("b", {}, yen(total))), [...S.money].reverse().filter(m => m[1]).map(([d, name, n]) => el("div", { class: "row flat" }, el("span", { class: "tx" }, el("b", {}, name), el("span", {}, dayName(d))), el("b", { class: n > 0 ? "in-yen" : "" }, (n > 0 ? "+" : "−") + yen(n)))))]; };
// ---- 電話 ---- 話したことは、文字で出る。S.line が立っている場面では物語が受け、それ以外は CALLS の短いやり取りになる
// 相談の窓口は、平日の日中だけ。時間の外では、物語の場面でも案内の声になる
const shutNow = who => (who === "police" || who === "office") && (S.day % 7 === 6 || S.day % 7 === 0 || S.min < 540 || S.min >= (who === "office" ? 1020 : 1035));
const call = who => {
  const id = who === "mom" ? "momtel" : who; if (S.calling) return go({ k: "thread", id: S.calling }); S.log.push({ id: "call:" + who });
  if (S.line && who !== "office" && !shutNow(who)) { S.done["call:" + who] = true; return go({ k: "thread", id }); }
  S.calling = id; go({ k: "thread", id }); CALLS[who](G, shutNow(who)).finally(() => { S.calling = false; });
};
VIEWS.phone = () => [bar("電話"), scroll("list", CONTACTS.map(([id, a, b]) => btn("row", a + "に電話", () => call(id), el("span", { class: "tx" }, el("b", {}, a), el("span", {}, b)), svg("<path d='M6 4l3 1 1 4-2 1.500q1.500 3.500 5 5l1.500-2 4 1 .5 3q0 2-3 2Q6 18 4 7q0-2.500 2-3z'/>"))))];

// ---- 名簿とメモ ---- ナオの電話だけにある
VIEWS.list = () => { S.done.list = true; return [bar("名簿"), scroll("list names", el("p", { class: "count" }, S.flags.full ? "すべて表示" : "8番から表示"), NAO.roster(S).map(r => el("section", { class: "nm-row" + (r.off ? " spent" : "") + (r.hot ? " hot" : "") }, el("h2", {}, `${r.no}番`, r.name ? el("span", {}, r.name) : null, el("small", {}, `残り ${r.left}`)), r.f.length ? el("dl", {}, r.f.map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b)))) : null)))]; };
VIEWS.memo = () => { S.done.memo = true; return [bar("引き継ぎ"), scroll("memo", el("div", { class: "paper" }, NAO.MEMO.map(t => el("p", {}, t)), el("p", { class: "sign" }, NAO.SIGN)))]; };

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

// ---- 終わり ----
// 終わったあと。中身は、それぞれの物語の after が [部品の名前, 中身] で決める
const AFTER = {
  h: t => el("h2", {}, t), p: t => el("p", {}, t),
  rows: l => el("section", { class: "roll gone" }, el("dl", {}, l.map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b))))),
  exits: l => el("ol", { class: "exits" }, l.map(([id, day, text]) => { const took = S.exits.includes(id); return el("li", { class: took ? "took" : "" }, el("b", {}, day), el("span", {}, text), el("small", {}, took ? "ここで降りた" : S.flags["seen:" + id] ? "通りすぎた" : "")); })),
  qa: l => el("div", { class: "answers" }, l.map(a => el("section", {}, el("h3", {}, a.q, a.mark ? el("small", { class: a.said ? "asked" : "" }, a.mark) : null), a.said ? el("p", { class: "said" }, `「${a.said}」`) : null, el("p", {}, a.truth)))),
  facts: l => l.map(([t, src, url]) => el("p", { class: "fact" }, t, src ? el("a", { href: url, target: "_blank", rel: "noopener" }, src) : null)),
  help: h => el("section", { class: "helpbox" }, el("h2", {}, h.title), h.body.map(t => el("p", {}, t))), tiny: t => el("p", { class: "tiny" }, t)
};
const back = () => nao ? btn("ask sub", null, () => swap("haru"), "ハルの電話に戻る") : null;
function after() {
  const e = ENDS[S.end], retry = btn(nao ? "ask" : "ask sub", null, again, "もう一度、はじめから");
  page(el("div", { class: "aft" }, el("p", { class: "tiny" }, "結末"), el("h1", {}, e.title), e.text.map(t => el("p", { class: "q2" }, t)), M.after(S).map(([k, v]) => AFTER[k](v)),
    nao ? null : el("section", { class: "other-side" }, el("h2", {}, "もう1台の電話"), el("p", {}, "キノシタと名乗っていた人の5日間を、その人の電話で過ごせます。12番は、あなたがハルとして選んだ言葉を送ってきます。"), btn("ask", null, () => swap("nao"), "もう1台の電話をひらく")), retry, back()));
}

// ---- 進める ----
async function play(g) {
  while (S.scene) { S.form.now = null; S.calling = false; S.line = false; S.acts = []; bag(!!S.bag); mark(); S.scene = await scenes[S.scene](g); }
  await g.caught(); S.over = true; store(KEY, S); after();
}
// 地図のボタンを出す。空なら片づける
const act = acts => { S.acts = acts; if (!acts.length) { S.notes = S.notes.filter(n => n.key !== "act"); if (here()?.k === "map") render(); return; } for (const a of acts) S.done[a.id] = false; if (here()?.k === "map") render(); else notify({ key: "act", app: "map", title: S.place, text: acts.map(a => a.label).join("／"), to: { k: "map" } }); };

// 試作（水曜まで）を終えた記録は、木曜から続けられるようにする
function mend(old) {
  if (!nao && old.over && !old.end) old = old.out ? null : { ...fresh(), ...old, over: false, scene: "thu", flags: { "seen:refuse": true, "seen:start": true, "seen:card": true, "seen:mom": true }, apps: [...old.apps.filter(a => a !== "phone"), "phone"] };
  return old && { ...fresh(), ...old, th: { ...fresh().th, ...old.th } };
}
boot({
  KEY, PEOPLE, PAGES, TOWN, INTRO, APPS, cls: "mio kounin", month: [2027, 1], first: "cal", badges: ["talk", "kata"], grid: () => S.apps, dock: M.DOCK ?? ["talk", "pay"], stay: ["map", "list", "memo"], more: back, hold: true, parent: { form: "kata" }, desk: "机の上が写っている", parks: "M100 130h80v100h-80zM225 20h70v64h-70zM20 410h48v40H20z",
  fresh, mend, play, after, choose, sent, link: l => LINKS[l.to](), chose: id => S.log.push({ id }),
  // カタライの言葉は、日が変わると消える。電話は、こちらの言葉の候補があるときだけ話せる
  gone: (id, m) => appOf(id) === "kata" && m.day < S.day, notice: id => ({ kata: "メッセージは24時間で消えます", phone: "通話を文字で表示しています" })[appOf(id)], closed: id => appOf(id) === "phone" ? S.th[id].typing ? "通話中" : "" : null,
  now: h => ({ look: "town", site: "みどり野新聞", title: h[0], body: h.slice(1) }), block: b => btn("main", null, () => call(b.call), b.text), extend: { act, bag, stranger, waver }
}, old => old.scene !== BEGIN.scene);
