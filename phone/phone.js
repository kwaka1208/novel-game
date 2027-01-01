import * as R from "./rules.js";
import { connectAI, failure, onClaude } from "../ai.js";

// ページから送れる先を絞る。APIキーがほかへ送られないようにするため
if (!onClaude) document.head.append(Object.assign(document.createElement("meta"), { httpEquiv: "Content-Security-Policy", content: "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://api.anthropic.com https://api.openai.com https://generativelanguage.googleapis.com https://api.ai.sakura.ad.jp; form-action 'none'; base-uri 'none'" }));

const $ = (s, r = document) => r.querySelector(s), app = $("#app"), BASE = document.body.dataset.story;
const el = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v != null && v !== false) {
    if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else if (k in n && k !== "list" && k !== "form") n[k] = v; else n.setAttribute(k, v);
  }
  n.append(...kids.flat(3).filter(k => k != null && k !== false)); return n;
};
const btn = (cls, label, onclick, ...kids) => el("button", { type: "button", class: cls, "aria-label": label, onclick }, ...kids);
const svg = (d, box = 24) => { const s = el("span", { class: "ic", "aria-hidden": "true" }); s.innerHTML = `<svg viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`; return s; };
const I = {
  back: "<path d='M15 5l-7 7 7 7'/>", home: "<circle cx='12' cy='12' r='7'/>", recent: "<rect x='6' y='6' width='12' height='12' rx='2.5'/>", plus: "<path d='M12 5v14M5 12h14'/>", send: "<path d='M12 19V5M6 11l6-6 6 6'/>",
  search: "<circle cx='11' cy='11' r='6'/><path d='M16 16l4 4'/>", close: "<path d='M6 6l12 12M18 6L6 18'/>", cam: "<path d='M4 8h4l2-3h4l2 3h4v11H4z'/><circle cx='12' cy='13' r='3.5'/>", next: "<path d='M9 5l7 7-7 7'/>"
};
const APPS = {
  talk: ["メッセージ", "#3f9d6b", "<path d='M9 14q0-5 5-5h12q5 0 5 5v7q0 5-5 5h-8l-6 5v-5q-3-1-3-5z' fill='#fff'/>"],
  tel: ["電話", "#2f8f83", "<path d='M12 10l5-1 3 6-3 3q2 4 6 6l3-3 6 3-1 5q-2 2-6 1Q13 27 11 15q-1-4 1-5z' fill='#fff'/>"],
  web: ["ブラウザ", "#4a7fd0", "<circle cx='20' cy='20' r='11' fill='none' stroke='#fff' stroke-width='2.6'/><path d='M9 20h22M20 9q-7 11 0 22M20 9q7 11 0 22' fill='none' stroke='#fff' stroke-width='2.2'/>"],
  photo: ["写真", "#f4f1ea", "<circle cx='15' cy='15' r='6' fill='#e2a33c'/><circle cx='25' cy='15' r='6' fill='#d9604c' opacity='.9'/><circle cx='15' cy='25' r='6' fill='#4b9c74' opacity='.9'/><circle cx='25' cy='25' r='6' fill='#4a7fd0' opacity='.9'/>"],
  map: ["地図", "#e8efe0", "<path d='M8 28L32 14' stroke='#f0b64a' stroke-width='5'/><path d='M12 8v24M8 18h24' stroke='#fff' stroke-width='3.5'/><path d='M24 10a6 6 0 0 1 6 6q0 4-6 10-6-6-6-10a6 6 0 0 1 6-6z' fill='#d9503f'/><circle cx='24' cy='16' r='2.4' fill='#fff'/>"],
  wallet: ["さいふ", "#7b5cb0", "<rect x='9' y='12' width='22' height='17' rx='3' fill='#fff'/><path d='M9 17h22' stroke='#7b5cb0' stroke-width='2.5'/><circle cx='26' cy='23' r='2.4' fill='#7b5cb0'/>"],
  shop: ["買い物", "#de7a35", "<path d='M11 15h18l-2 16H13z' fill='#fff'/><path d='M16 17v-3a4 4 0 0 1 8 0v3' fill='none' stroke='#fff' stroke-width='2.4'/>"],
  health: ["ヘルスケア", "#fff", "<path d='M20 31Q8 23 9 16q1-5 5.5-5 4 0 5.5 4 1.5-4 5.5-4 4.5 0 5.5 5 1 7-11 15z' fill='#e0506a'/>"],
  memo: ["メモ", "#f3c64e", "<rect x='11' y='8' width='18' height='24' rx='2.5' fill='#fff'/><path d='M15 15h10M15 20h10M15 25h6' stroke='#b89022' stroke-width='2.2'/>"],
  nagi: ["ナギ", "#14808a", "<path d='M9 24q3.7-4.5 7.4 0t7.3 0 7.3 0' stroke='#fff' stroke-width='2.6' fill='none' stroke-linecap='round'/><path d='M13 17q3.5-4 7 0t7 0' stroke='#a9e4e0' stroke-width='2.6' fill='none' stroke-linecap='round'/>"],
  set: ["設定", "#8b929c", "<circle cx='20' cy='20' r='8' fill='none' stroke='#fff' stroke-width='4.5'/><path d='M20 8v5M20 27v5M8 20h5M27 20h5M11.5 11.500l3.5 3.500M25 25l3.5 3.500M28.5 11.500L25 15M15 25l-3.5 3.5' stroke='#fff' stroke-width='3'/>"]
};
const DOCK = ["tel", "talk", "web", "photo"], GRID = ["map", "wallet", "shop", "health", "memo", "nagi", "set"];
const appIcon = k => { const s = el("span", { class: "app-ic", style: `background:${APPS[k][1]}`, "aria-hidden": "true" }); s.innerHTML = `<svg viewBox="0 0 40 40">${APPS[k][2]}</svg>`; return s; };

let story, S, H = {}, ai = null, drafts = {}, now0 = 0, scr = null, phone = null, link = null, told = false, saveOff = false;
const KEY = () => `novel:${story.id}:v1`;
const load = () => { try { return JSON.parse(localStorage.getItem(KEY())); } catch { return null; } };
const save = () => { if (S && !saveOff) try { localStorage.setItem(KEY(), JSON.stringify(S)); } catch { /* 保存できなくても遊べる */ } };
const now = () => now0 + S.ms;
const person = id => story.people.find(p => p.id === id);
const rand = ([a, b]) => (a + Math.random() * (b - a)) * 1000;
const flag = f => { if (!S.flags.includes(f)) { S.flags.push(f); arm(); save(); } };
const all = id => [...H[id], ...(S.msgs[id] ?? [])];
const unread = id => { const p = person(id), from = S.seen[id] ?? (p.unreadFrom ? R.parseTime(p.unreadFrom + " 00:00") - 1 : id === "shop" ? 0 : now0 - 60000); return all(id).filter(m => !m.me && m.at > from).length; };
const unreadAll = () => story.people.reduce((n, p) => n + unread(p.id), 0);

// ---- 進行 ----
// S.queue には、これから起きることを時刻つきで入れる。ページを閉じていた時間のぶんも、開いたときに順にたどる
function put(job) { S.queue.push(job); S.queue.sort((a, b) => a.at - b.at); }
function arm() {
  for (const e of story.events) if (!S.fired.includes(e.id) && R.open(S, e)) {
    const at = R.when(e, now());
    if (e.at && e.when && at < now()) continue; // その時刻を過ぎてから条件がそろった出来事は、起こさない
    S.fired.push(e.id); put({ at, do: "event", id: e.id });
  }
}
function speak(who, lines, at, gap) {
  let t = at; lines.forEach((text, i) => { t += i ? gap ? gap * 1000 : 1400 + text.length * (who === "akari" ? 110 : 190) : 0; put({ at: t, do: "say", who, text: R.fill(text, S) }); });
}
function step(j) {
  if (j.do === "event") {
    const e = story.events.find(x => x.id === j.id); if (!e || !R.open(S, e)) return;
    (e.set ?? []).forEach(flag); speak(e.who, e.say, now(), e.gap);
  } else if (j.do === "say") {
    if (j.who !== "shop") readAll(j.who);
    (S.msgs[j.who] ??= []).push({ me: false, text: j.text, at: now() }); arrived(j.who, j.text);
  } else if (j.do === "read") { for (const m of S.msgs[j.who] ?? []) if (m.me) m.read = true; if (viewing(j.who)) paintThread(); }
  else if (j.do === "think") think(j.who);
}
function pump() {
  if (!S?.on || S.over) return;
  const last = R.parseTime(story.deadline) - now0, goal = Math.min(S.ms + Math.max(Date.now() - S.wall, 0), last); S.wall = Date.now();
  for (let n = 0; n < 500 && S.queue.length && S.queue[0].at <= now0 + goal; n++) { const j = S.queue.shift(); S.ms = Math.max(S.ms, j.at - now0); step(j); }
  S.ms = goal; if (goal >= last) return giveBack("shop"); const t = R.hhmm(now()); document.querySelectorAll(".js-time").forEach(n => { if (n.textContent !== t) n.textContent = t; });
  const v = here(); if (v?.k === "thread") { if (typing(v.id) && readAll(v.id)) { readAt = Date.now(); const end = nearEnd(); paintThread(); if (end) toEnd(); } const on = typing(v.id) && Date.now() - readAt > 700, n = $(".typing", scr); if (n && n.hidden === on) { n.hidden = !on; if (on && nearEnd()) toEnd(); } }
  if (++beat % 8 === 0) save();
}
let beat = 0;
// 返事を打ちはじめるときは、先に既読をつける。まだ読んでいないものがあったら true
let readAt = 0;
const readAll = id => { const ms = (S.msgs[id] ?? []).filter(m => m.me && !m.read); ms.forEach(m => { m.read = true; }); return ms.length > 0; };
const typing = id => S.queue.some(j => j.do === "say" && j.who === id && j.at - now() < 4500 && id !== "shop");

function send(who, m) {
  const p = person(who), at = now(); (S.msgs[who] ??= []).push({ me: true, at, ...m }); S.flags.includes("to:" + who) || flag("to:" + who);
  const h = R.hhmm(at).padStart(5, "0"), auto = "auto" + R.dayOf(at);
  if (p.auto && (h < p.open[0] || h >= p.open[1]) && !S.used.includes(auto) && !S.flags.includes("confessed")) { S.used.push(auto); put({ at: at + 1500, do: "say", who, text: p.auto }); }
  // 続けて送られたら、最後の一通まで待ってから返す
  S.queue = S.queue.filter(j => !(j.who === who && (j.do === "think" || j.do === "read")));
  const r = R.awake(p, at + rand(p.read)); put({ at: r, do: "read", who }); put({ at: r + rand(p.delay), do: "think", who });
  save(); if (viewing(who)) { $(".typing", scr).hidden = true; paintThread(); toEnd(); }
}
// AIに返事を頼む。つながらないときは null を返し、用意された返事に任せる
async function askAI(prompt) {
  const a = await link; if (!a || a.setup && !a.setup.ready()) { trouble("denied"); return null; }
  try { return await a.reply(prompt); } catch (e) { trouble(failure(e)); return null; }
}
function trouble(k) {
  if (told || !phone || S.over) return; told = true;
  toast(({ key: "APIキーを使えませんでした。", credit: "AIの利用料金の残高が足りないようです。", busy: "AIが混み合っています。", model: "選んだモデルを使えませんでした。", denied: "AIにつながっていません。" }[k] ?? "AIにつながりませんでした。") + "用意された返事で続けます。");
}
async function think(who) {
  const mine = S.msgs[who], from = S.done[who] ?? 0, fresh = mine.slice(from).filter(m => m.me); S.done[who] = mine.length; if (!fresh.length) return;
  const text = fresh.map(m => m.text ?? "").join("\n"), facts = fresh.flatMap(m => m.card ? ["card"] : m.facts ?? []), rule = R.answer(story, S, who, text, facts);
  for (const x of story.pre) if (x.who === who && R.open(S, x) && R.answer({ rules: { [who]: [{ ...x, id: "" }] } }, S, who, text, facts)) x.set.forEach(flag);
  let lines = null; const chat = S.ai && story.ai[who] && (!rule || rule.if && !rule.set && !rule.once);
  if (rule && !chat) { S.used.push(who + ":" + rule.id); lines = rule.say; }
  else {
    const words = [text, ...fresh.filter(m => m.see).map(m => `（送られてきた画面の写真。写っている言葉: ${m.see}）`)].filter(Boolean).join("\n");
    if (chat) lines = (await askAI(R.prompt(story, S, person(who), all(who).filter(m => !fresh.includes(m)).slice(-16), words, rule?.say)))?.split("\n").map(x => x.trim().replace(/^(あなた|相手|灯|ふみ|柏木|野々村)[：:]/, "")).filter(Boolean).slice(0, 4);
    if (!lines?.length && rule) lines = rule.say;
    if (!lines?.length) { const f = R.fallback(story, S, who), n = S.cycle[who] = (S.cycle[who] ?? -1) + 1; lines = [f[n % f.length]]; }
  }
  if (who === "fumi" && !S.used.includes("quick")) { S.used.push("quick"); if (new Date(now()).getUTCHours() < 22 && !["dead", "other", "card", "writer", "named"].includes(rule?.id)) lines = ["きょうは、ずいぶん早いお返事ね。", ...lines]; }
  const wait = S.queue.filter(j => j.do === "say" && j.who === who).reduce((a, j) => Math.max(a, j.at), 0);
  speak(who, lines, Math.max(now() + 1200, wait + 2500)); (rule?.set ?? []).forEach(flag); save();
}
function arrived(who, text) {
  if (viewing(who) && !S.locked && document.visibilityState === "visible") { const end = nearEnd(); S.seen[who] = now(); paintThread(); if (end) toEnd(); else pill(text); }
  else { if (S.locked) paintLockNotes(); else banner(who, text); paintBadge(); if (here()?.k === "talk") render(true); }
  save();
}

// ---- 画面の移り変わり ----
// アプリごとに、開いていた画面を重ねて覚えておく。切り替えて戻っても、続きから見られる
const here = () => S && S.app ? (S.nav[S.app] ??= [{ k: S.app }]).at(-1) : null;
const viewing = id => !S.locked && !overlay() && here()?.k === "thread" && here().id === id;
const overlay = () => $(".sheet", phone) || $(".recents", phone);
const keep = () => { const v = here(), s = scr && $(".scroll", scr); if (v && s) v.top = s.scrollTop; };
function openApp(k) { keep(); S.app = k; S.recent = [k, ...S.recent.filter(x => x !== k)]; closeAll(); render(); }
function go(v) { keep(); S.nav[S.app].push(v); render(); }
function back() {
  if (overlay()) return closeAll(); if (S.locked || !S.app) return;
  if (S.nav[S.app].length > 1) { S.nav[S.app].pop(); render(true); } else home();
}
function home() { keep(); closeAll(); S.app = null; render(); }
// 操作の一覧などで隠れているあいだに届いた言葉を、隠すものがなくなったときに会話へ足す
const unhide = new MutationObserver(ms => { if (!phone || !ms.some(m => [...m.removedNodes].some(n => n.matches?.(".sheet,.recents"))) || S.locked || overlay() || here()?.k !== "thread") return; const end = nearEnd(); S.seen[here().id] = now(); paintThread(); if (end) toEnd(); });
const closeAll = () => phone.querySelectorAll(".sheet,.recents").forEach(n => n.remove());

const bar = (title, ...right) => el("header", { class: "bar" }, S.nav[S.app].length > 1 ? btn("ib", "戻る", back, svg(I.back)) : null, el("h1", {}, title), right);
const scroll = (cls, ...k) => el("div", { class: "scroll " + cls, tabIndex: -1 }, el("div", { class: "in" }, ...k));
const VIEWS = {};
function render(stay = false) {
  const v = here(); if (!scr) return; scr.className = "screen " + (S.app ? "app-" + S.app : "home");
  scr.replaceChildren(...(v ? VIEWS[v.k](v) : homeView())); paintBadge(); save();
  const s = $(".scroll", scr); if (s && v?.top != null && v.k !== "thread") s.scrollTop = v.top;
  if (v?.k === "thread") entered(v, stay);
}
function homeView() {
  const cell = k => { const n = k === "talk" ? unreadAll() : 0; return btn("cell", APPS[k][0] + (n ? `、未読${n}件` : ""), () => openApp(k), appIcon(k), el("span", { class: "nm" }, APPS[k][0]), n ? el("i", { class: "badge" }, n > 999 ? "999" : String(n)) : null); };
  return [el("div", { class: "h-top" }, el("b", { class: "js-time" }, R.hhmm(now())), el("span", {}, R.dayName(now(), now()))), el("div", { class: "grid" }, GRID.map(cell)), el("div", { class: "dock" }, DOCK.map(cell))];
}
function paintBadge() { if (S.app || S.locked) return; const n = unreadAll(), c = $(".dock .cell:nth-child(2)", scr); if (!c) return; $(".badge", c)?.remove(); if (n) c.append(el("i", { class: "badge" }, String(n))); }

// ---- 通知 ----
let bannerTimer;
function banner(who, text) {
  const p = person(who), n = $(".banner", phone); n.replaceChildren(face(p), el("span", {}, el("b", {}, p.name), el("span", {}, text))); n.onclick = () => { n.classList.remove("on"); toThread(who); };
  n.onpointerdown = e => { const y = e.clientY; n.onpointermove = m => { if (y - m.clientY > 14) { n.classList.remove("on"); n.onclick = n.onpointermove = null; } }; }; // 上に払うと消える
  n.classList.add("on"); clearTimeout(bannerTimer); bannerTimer = setTimeout(() => n.classList.remove("on"), 5000);
}
function toThread(who) { keep(); S.nav.talk = [{ k: "talk" }]; S.app = "talk"; S.recent = ["talk", ...S.recent.filter(x => x !== "talk")]; closeAll(); S.nav.talk.push({ k: "thread", id: who }); render(); }

// ---- メッセージ ----
const face = p => el("span", { class: "face", style: `background:${p.color}`, "aria-hidden": "true" }, p.face);
const said = m => m.card ? "連絡先を送りました" : m.shot != null && !m.text ? "画面の写真を送りました" : R.fill(m.text, S);
const short = at => R.dayOf(at) === R.dayOf(now()) ? R.hhmm(at) : `${new Date(at).getUTCMonth() + 1}/${new Date(at).getUTCDate()}`;
VIEWS.talk = v => {
  const input = el("input", { type: "search", placeholder: "メッセージを検索", "aria-label": "メッセージを検索", value: v.q ?? "", oninput: e => { v.q = e.target.value; list(); } }), box = scroll("list");
  const list = () => {
    const q = R.norm(v.q ?? ""); let rows;
    if (q) {
      const hit = story.people.flatMap(p => all(p.id).map((m, i) => ({ p, m, i })).filter(x => x.m.text && R.norm(R.fill(x.m.text, S)).includes(q))).sort((a, b) => b.m.at - a.m.at);
      rows = [el("p", { class: "count" }, `「${v.q}」 ${hit.length}件`), hit.slice(0, 200).map(({ p, m, i }) => btn("row", null, () => go({ k: "thread", id: p.id, to: i }), face(p), el("span", { class: "tx" }, el("b", {}, m.me ? `${story.owner} → ${p.name}` : p.name), el("span", {}, R.fill(m.text, S))), el("time", {}, R.dayOf(m.at).replace(/-/g, "/").slice(2))))];
    } else rows = [...story.people].sort((a, b) => all(b.id).at(-1).at - all(a.id).at(-1).at).map(p => { const m = all(p.id).at(-1), n = unread(p.id); return btn("row", null, () => go({ k: "thread", id: p.id }), face(p), el("span", { class: "tx" }, el("b", {}, p.name), el("span", {}, said(m))), el("span", { class: "side" }, el("time", {}, short(m.at)), n ? el("i", { class: "badge" }, String(n)) : null)); });
    box.firstChild.replaceChildren(...rows.flat());
  };
  list(); return [bar("メッセージ"), el("div", { class: "find" }, svg(I.search), input), box];
};
function bubble(m, i, p, prev) {
  const kids = [], day = R.dayOf(m.at);
  if (!prev || R.dayOf(prev.at) !== day) kids.push(el("p", { class: "day" }, R.dayName(m.at, now())));
  const fact = p.id === "fumi" && m.me && m.old && m.at > R.parseTime("2025-03-15 23:59") ? "after" : p.id === "akari" ? "akari" : null;
  const inner = m.card ? el("span", { class: "card" }, el("b", {}, S.name), el("small", {}, "連絡先")) : m.shot != null ? thumb(S.shots.find(s => s.id === m.shot), () => shotSheet(m.shot)) : el("span", { class: "bb" }, R.fill(m.text, S));
  kids.push(el("div", { class: "msg" + (m.me ? " me" : "") + (prev && prev.me === m.me && m.at - prev.at < 60000 && R.dayOf(prev.at) === day ? " cont" : ""), "data-i": i, "data-fact": fact }, m.me ? null : face(p), inner, el("small", {}, m.me && (m.read || m.old) ? el("span", {}, "既読") : null, R.hhmm(m.at))));
  return kids;
}
const list = () => $(".thread .in", scr), nearEnd = () => { const s = $(".thread", scr); return !s || s.scrollHeight - s.scrollTop - s.clientHeight < 140; };
const toEnd = () => { const s = $(".thread", scr); if (s) s.scrollTop = s.scrollHeight; $(".pill", scr).hidden = true; };
function pill(text) { const b = $(".pill", scr); b.hidden = false; b.textContent = text + "　↓"; }
function paintThread() {
  const v = here(), p = person(v.id), ms = all(p.id), n = list(), t = $(".typing", n), start = H[p.id].length;
  while (n.children.length && Number(n.lastElementChild.dataset.new) === 1 || n.lastElementChild === t) n.lastElementChild.remove();
  const add = ms.slice(start).flatMap((m, i) => bubble(m, start + i, p, ms[start + i - 1])); add.forEach(x => x.dataset.new = 1); n.append(...add, t);
}
VIEWS.thread = v => {
  const p = person(v.id), ms = H[p.id], from = S.seen[p.id] == null && p.unreadFrom ? ms.findIndex(m => m.at >= R.parseTime(p.unreadFrom + " 00:00")) : -1;
  const box = el("div", { class: "scroll thread", tabIndex: -1, onscroll: () => { if (nearEnd()) $(".pill", scr).hidden = true; } }, el("div", { class: "in" }, ms.flatMap((m, i) => [...(i === from ? [el("p", { class: "unread" }, "ここから未読")] : []), ...bubble(m, i, p, ms[i - 1])]), el("p", { class: "typing", hidden: true, role: "status" }, el("i"), el("i"), el("i"), el("span", { class: "sr" }, "入力中"))));
  const ta = el("textarea", { rows: 1, placeholder: "メッセージ", "aria-label": p.name + "へのメッセージ", value: drafts[p.id] ?? "", oninput: e => { drafts[p.id] = e.target.value; grow(); }, onkeydown: e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && (matchMedia("(hover:hover)").matches || e.metaKey || e.ctrlKey || e.altKey)) { e.preventDefault(); fire(); } } });
  const grow = () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 120) + "px"; }, fire = () => { const text = ta.value.trim(); if (!text) return; ta.value = drafts[p.id] = ""; grow(); send(p.id, { text: text.slice(0, 600) }); ta.focus(); };
  return [bar(p.name), box, btn("pill", "いちばん新しいメッセージへ", toEnd), el("form", { class: "write", onsubmit: e => { e.preventDefault(); fire(); } }, btn("ib", "写真や連絡先を送る", () => attach(p.id), svg(I.plus)), ta, el("button", { type: "submit", class: "ib go", "aria-label": "送信", onpointerdown: e => e.preventDefault() }, svg(I.send)))];
};
function entered(v, stay) {
  const s = $(".thread", scr); paintThread(); $(".pill", scr).hidden = true;
  const at = v.to != null ? $(`[data-i="${v.to}"]`, s) : $(".unread", s);
  if (at) { s.scrollTop = at.offsetTop - 90; if (v.to != null) at.classList.add("hit"); v.top = s.scrollTop; delete v.to; } else if (stay && v.top != null) s.scrollTop = v.top; else if (v.top != null && S.seen[v.id]) s.scrollTop = Math.max(v.top, unread(v.id) ? s.scrollHeight : v.top); else toEnd();
  S.seen[v.id] = now(); flag("open:" + v.id); save();
}
function attach(who) {
  const pics = [...S.shots].reverse();
  sheet("送る", el("button", { type: "button", class: "line", onclick: () => { closeAll(); send(who, { card: true }); } }, el("b", {}, "自分の連絡先を送る"), el("small", {}, `${S.name}　（あなたの名前と連絡先が伝わります）`)),
    el("h3", {}, "撮った画面"), pics.length ? el("div", { class: "shots" }, pics.map(s => thumb(s, () => { closeAll(); send(who, { shot: s.id, facts: s.facts, see: s.see }); }))) : el("p", { class: "note" }, "まだありません。画面のいちばん上を押すと、画面を撮れます。"));
}
function sheet(title, ...kids) {
  closeAll(); const n = el("div", { class: "sheet", role: "dialog", "aria-label": title, onclick: e => e.target === n && n.remove() }, el("div", { class: "panel" }, el("header", {}, el("h2", {}, title), btn("ib", "閉じる", () => n.remove(), svg(I.close))), el("div", { class: "body" }, ...kids))); phone.append(n); $("button", n).focus({ preventScroll: true }); return n;
}

// ---- 画面を撮る ----
// いま見えている部分だけを写しにして残す
function copyScreen() {
  const c = scr.cloneNode(true), a = $(".scroll", scr), b = $(".scroll", c); let facts = [], see = "";
  c.querySelectorAll("textarea,input").forEach((x, i) => { const v = scr.querySelectorAll("textarea,input")[i].value; x.replaceWith(el("span", { class: "was" }, v)); });
  if (a) {
    const box = a.getBoundingClientRect(), k = phone.getBoundingClientRect().width / phone.offsetWidth, A = [...$(".in", a).children], B = [...$(".in", b).children]; let first = null;
    A.forEach((x, i) => { const r = x.getBoundingClientRect(); if (r.bottom <= box.top || r.top >= box.bottom) B[i].remove(); else { first ??= (r.top - box.top) / k; if (r.bottom > box.top + 8 && r.top < box.bottom - 8) { if (x.dataset.fact) facts.push(x.dataset.fact); see += x.innerText.replace(/\s+/g, " ") + " / "; } } });
    $(".in", b).style.cssText = `margin-top:${Math.round(first ?? 0)}px;padding-top:0`; b.style.overflow = "hidden"; b.style.justifyContent = "flex-start";
  }
  c.querySelectorAll("[data-fact]").forEach(x => x.removeAttribute("data-fact")); c.querySelectorAll("button").forEach(x => { const s = el("span", { class: x.className }); s.append(...x.childNodes); x.replaceWith(s); });
  return { html: c.innerHTML, cls: c.className, w: scr.offsetWidth, h: scr.offsetHeight, facts: [...new Set(facts)], see: see.slice(0, 500) };
}
function shoot() {
  closeAll(); const s = { id: Date.now(), at: now(), ...copyScreen() }; S.shots.push(s); const sent = new Set(Object.values(S.msgs).flat().map(m => m.shot)); while (S.shots.length > 24) { const i = S.shots.findIndex(x => !sent.has(x.id)); S.shots.splice(Math.max(i, 0), 1); }
  save(); const f = el("div", { class: "flash" }); phone.append(f); setTimeout(() => f.remove(), 450); toast("画面を撮りました");
}
function mini(s, w) { const k = w / s.w, i = el("div", { class: s.cls + " mini", style: `width:${s.w}px;height:${s.h}px;transform:scale(${k})` }); i.innerHTML = s.html; i.inert = true; return el("span", { class: "frame", style: `width:${w}px;height:${Math.round(s.h * k)}px` }, i); }
const thumb = (s, f) => s ? btn("thumb", "撮った画面 " + R.hhmm(s.at), f, mini(s, 104)) : el("span", { class: "bb" }, "（写真）");
const shotSheet = id => { const s = S.shots.find(x => x.id === id); if (s) sheet("撮った画面", el("div", { class: "big" }, mini(s, 280))); };
let toastTimer; function toast(t) { const n = $(".toast", phone); n.textContent = t; n.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => n.classList.remove("on"), 2200); }

// ---- そのほかのアプリ ----
const card = (rows, cls = "") => el("dl", { class: "card-list " + cls }, rows.map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b))));
const seg = (v, names) => el("div", { class: "seg", role: "tablist" }, names.map((n, i) => el("button", { type: "button", role: "tab", "aria-selected": String((v.t ?? 0) === i), onclick: () => { v.t = i; v.top = 0; render(); } }, n)));
VIEWS.tel = v => {
  const kind = { miss: "不在着信", in: "着信", out: "発信", vm: "留守番電話" };
  const body = [
    () => story.calls.map(c => el("div", { class: "row flat" + (c.kind === "miss" ? " miss" : "") }, el("span", { class: "tx" }, el("b", {}, c.who), el("span", {}, kind[c.kind] + (c.len ? "　" + c.len : ""))), el("time", {}, `${c.date} ${c.time}`))),
    () => story.voicemail.map(m => el("article", { class: "vm", "data-fact": "vm" }, el("header", {}, el("b", {}, m.who), el("time", {}, m.at)), el("p", { class: "wave", "aria-hidden": "true" }, Array.from({ length: 38 }, (_, i) => el("i", { style: `height:${4 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6)) * 24}px` })), el("span", {}, m.len)), el("small", {}, "文字起こし（自動）"), el("p", {}, m.text), el("small", {}, m.played))),
    () => story.contacts.map(c => btn("row", null, () => go({ k: "contact", n: c.name }), el("span", { class: "tx" }, el("b", {}, c.name)), svg(I.next)))
  ][v.t ?? 0]();
  return [bar("電話"), seg(v, ["履歴", "留守番電話", "連絡先"]), scroll("list", body)];
};
VIEWS.contact = v => { const c = story.contacts.find(x => x.name === v.n); return [bar(c.name), scroll("pad", card(c.rows))]; };
VIEWS.map = v => {
  const pin = (x, y, t, on) => `<g transform="translate(${x} ${y})"><path d="M0 0Q-13-15-13-25a13 13 0 0 1 26 0Q13-15 0 0z" fill="${on ? "#d9503f" : "#5b6b7c"}"/><circle cy="-25" r="4.5" fill="#fff"/><text y="17" text-anchor="middle" font-size="13" font-weight="700" fill="#2b3540" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text></g>`;
  const m = el("div", { class: "map" }); m.innerHTML = `<svg viewBox="0 0 390 230" preserveAspectRatio="xMidYMid slice" role="img" aria-label="町の地図"><rect width="390" height="230" fill="#e9eee2"/><path d="M-10 190Q90 140 170 190T400 150V240H-10z" fill="#a9cfe0"/><path d="M20 20h70v50H20zM250 24h60v40h-60z" fill="#cfe0bd"/><g stroke="#fff" stroke-width="12" fill="none"><path d="M0 92H390M130 0V175M262 0V160M0 30L390 60"/></g><path d="M0 120L390 6" stroke="#f3cf86" stroke-width="9"/><g fill="#d7dccf"><path d="M30 104h38v26H30zM80 104h34v20H80zM146 104h44v30h-44zM200 104h44v22h-44zM278 104h50v32h-50zM146 62h50v18h-50zM280 72h60v10h-60z"/></g><text x="206" y="112" font-size="11" fill="#5b6b7c">南町交差点</text>${pin(160, 60, "本町スマホ修理", 1)}${pin(318, 140, "川端町4丁目", 1)}${pin(66, 160, "自宅", 0)}</svg>`;
  return [bar("地図"), m, el("h2", { class: "sub" }, "行った場所"), scroll("list", story.visits.map(d => el("section", { class: "visit", "data-fact": "map" }, el("h3", {}, d.date), d.rows.map(([t, p]) => el("p", {}, el("time", {}, t), p)))))];
};
VIEWS.photo = v => [bar("写真"), scroll("pics", [...S.shots].reverse().map(s => thumb(s, () => shotSheet(s.id))), [...story.photos].reverse().map((p, i) => btn("pic", p.alt, () => go({ k: "pic", i: story.photos.length - 1 - i }), el("img", { src: BASE + "photos/" + p.src, alt: "" }))))];
VIEWS.pic = v => { const p = story.photos[v.i]; return [bar(p.date), el("div", { class: "scroll full" }, el("div", { class: "in" }, el("img", { src: BASE + "photos/" + p.src, alt: p.alt, "data-fact": p.t === "new" ? "photo-new" : null })))]; };
VIEWS.wallet = v => [bar("さいふ"), scroll("list", el("div", { class: "balance" }, el("small", {}, "残高"), el("b", {}, story.wallet.balance, el("i", {}, "円"))), story.wallet.rows.map(([d, n, a]) => el("div", { class: "row flat", "data-fact": n === "立花ふみ" ? "money" : null }, el("span", { class: "tx" }, el("b", {}, n), el("span", {}, d + (a[0] === "+" && n !== "入金" ? "　受け取り" : ""))), el("b", { class: a[0] === "+" ? "plus" : "" }, a + "円"))))];
VIEWS.shop = v => [bar("買い物"), scroll("list", el("h2", { class: "sub" }, "注文の履歴"), story.orders.map((o, i) => btn("row", null, () => go({ k: "order", i }), el("span", { class: "tx" }, el("b", {}, o.item), el("span", {}, o.date)), el("span", { class: "side" }, o.price + "円"))))];
VIEWS.order = v => { const o = story.orders[v.i], [to, pay] = story.orderTo[o.to]; return [bar("注文の詳細"), scroll("pad", el("h2", { class: "item" }, o.item), el("div", { "data-fact": o.to ? "order" : null }, card([["注文日", o.date], ["金額", o.price + "円"], ["お届け先", to], ["お支払い", pay], ["状態", "お届け済み"]])))]; };
VIEWS.health = v => {
  const max = Math.max(...story.health.steps.map(s => s[1]));
  return [bar("ヘルスケア"), scroll("pad", el("section", { class: "box" }, el("h2", {}, "歩数"), el("small", {}, "2025年　1日の平均"), el("div", { class: "bars" }, story.health.steps.map(([m, n]) => el("div", { "aria-label": `${m} ${n}歩` }, el("em", {}, n >= 1000 ? (n / 1000).toFixed(1) + "千" : String(n)), el("i", { style: `height:${Math.max(n / max * 110, 2)}px` }), el("span", {}, m.replace("月", "")))))), el("section", { class: "box", "data-fact": "medical" }, el("h2", {}, "緊急時の情報"), card(story.health.medical)))];
};
VIEWS.memo = v => [bar("メモ", btn("ib", "新しいメモ", () => { S.memos.unshift({ body: "", at: now() }); go({ k: "mine", i: 0 }); }, svg(I.plus))), scroll("list",
  S.memos.map((m, i) => btn("row", null, () => go({ k: "mine", i }), el("span", { class: "tx" }, el("b", {}, m.body.split("\n")[0] || "新しいメモ"), el("span", {}, "あなたのメモ")), el("time", {}, short(m.at)))),
  story.memos.map((m, i) => btn("row", null, () => go({ k: "note", i }), el("span", { class: "tx" }, el("b", {}, m.title), el("span", {}, m.body.split("\n")[0])), el("time", {}, m.date.replace(/^\d+年/, "")))))];
VIEWS.note = v => { const m = story.memos[v.i]; return [bar(m.title), scroll("pad paper", el("small", {}, m.date), m.body.split("\n").map(t => el("p", {}, t)))]; };
VIEWS.mine = v => { const m = S.memos[v.i]; return [bar("メモ", btn("txt", "このメモを消す", () => { S.memos.splice(v.i, 1); S.nav.memo = [{ k: "memo" }]; render(); }, "消す")), el("textarea", { class: "sheet-paper", "aria-label": "メモの本文", placeholder: "ここに書けます", value: m.body, oninput: e => { m.body = e.target.value.slice(0, 5000); m.at = now(); save(); } })]; };
VIEWS.set = v => [bar("設定"), scroll("pad", el("small", { class: "cap" }, "この電話について"), el("div", { "data-fact": "name" }, card([["名前", "わたるの電話"], ["使いはじめ", "2021年4月"], ["保存している写真", `${story.photos.length + S.shots.length}枚`]])), el("small", { class: "cap" }, "画面と音"), card([["通知", "オン"], ["着信音", "なし（3月16日に変更）"], ["明るさ", "自動"]]), el("small", { class: "cap" }, "ロック"), card([["暗証番号", "オン（2024年6月10日に変更）"]]))];
VIEWS.web = v => {
  const find = q => { if (q.trim()) { const p = story.pages.find(x => x.id === v.id); go({ k: "web", q: q.trim().slice(0, 60) }); } };
  const input = el("input", { type: "search", placeholder: "検索する言葉を入力", "aria-label": "検索する言葉", value: v.q ?? "", enterKeyHint: "search" }), form = el("form", { class: "url", onsubmit: e => { e.preventDefault(); find(input.value); } }, S.nav.web.length > 1 ? btn("ib", "前のページへ", back, svg(I.back)) : null, svg(I.search), input), open = id => () => go({ k: "web", id });
  if (v.id) {
    const p = story.pages.find(x => x.id === v.id), [site, host] = story.sites[p.site]; input.placeholder = host;
    return [form, el("div", { class: "scroll site " + p.site }, el("div", { class: "in" }, el("div", { class: "mast" }, site), el("article", { "data-fact": p.id }, el("h1", {}, p.title), p.date ? el("time", {}, p.date) : null, p.body.map(t => { const l = t.match(/^<<([\w-]+)\|(.*)>>$/); return l ? el("p", {}, btn("lk", null, open(l[1]), l[2])) : t.startsWith("# ") ? el("h2", {}, t.slice(2)) : el("p", {}, t); }))))];
  }
  if (v.q) {
    const ws = v.q.split(/[\s　]+|の/).map(R.norm).filter(Boolean), hit = story.pages.map(p => ({ p, n: ws.reduce((a, w) => a + (R.norm(p.title).includes(w) ? 4 : 0) + (R.norm(p.key).includes(w) ? 3 : 0) + (R.norm(p.body.join("")).includes(w) ? 1 : 0), 0) })).filter(x => x.n).sort((a, b) => b.n - a.n);
    return [form, scroll("list", hit.length ? hit.map(({ p }) => btn("res", null, open(p.id), el("small", {}, story.sites[p.site].join("　")), el("b", {}, p.title), el("span", {}, (p.date ? p.date.split(" ")[0] + "　" : "") + p.body[0].slice(0, 54) + "…"))) : el("p", { class: "note" }, `「${v.q}」に合うページは見つかりませんでした。言葉を短くしてみてください。`))];
  }
  return [form, scroll("list", el("h2", { class: "sub" }, "見たページの履歴"), story.history.map(([d, t, id]) => btn("row", null, open(id), el("span", { class: "tx" }, el("b", {}, t), el("span", {}, d)))))];
};
VIEWS.nagi = v => {
  const box = scroll("nagi", story.nagiLog.map(([d, q, a]) => [el("p", { class: "day" }, d), el("div", { class: "msg me" }, el("span", { class: "bb" }, q)), el("p", { class: "ans" }, a)]), el("p", { class: "day" }, R.dayName(now0, now0)), el("p", { class: "ans" }, story.nagi.hello), S.nagi.map(m => m.me ? el("div", { class: "msg me" }, el("span", { class: "bb" }, m.text)) : el("p", { class: "ans" }, m.text)));
  const input = el("input", { placeholder: "ナギに聞く", "aria-label": "ナギに聞く" });
  queueMicrotask(() => box.scrollTop = box.scrollHeight);
  return [bar("ナギ"), box, el("form", { class: "write", onsubmit: e => { e.preventDefault(); const t = input.value.trim().slice(0, 200); if (!t) return; askNagi(t); } }, input, el("button", { type: "submit", class: "ib go", "aria-label": "聞く" }, svg(I.send)))];
};
async function askNagi(t) {
  const log = S.nagi.slice(-8), base = nagi(t), now = S, show = () => { if (S === now && here()?.k === "nagi" && !S.locked) { const d = $(".write input", scr)?.value; render(); const i = $(".write input", scr); i.value = d ?? ""; i.focus(); } };
  const mine = { me: true, text: t }, a = { text: S.ai ? "…" : base }; S.nagi.push(mine, a); $(".write input", scr).value = ""; show(); if (!S.ai) return;
  a.text = (await askAI(R.nagiPrompt(log, t, base)))?.trim() || base; save(); show();
}
function nagi(t) {
  const n = R.norm(t), h = story.nagi.how.find(x => x.w.some(w => n.includes(w))); if (h) return h.t;
  if (/ヒント|どう|わから|分から|次|なに|何|教え|助け|困/.test(t)) { const i = story.nagi.hints.findIndex(x => R.open(S, x)), x = story.nagi.hints[i], k = "nagi" + i, c = S.cycle[k] = Math.min((S.cycle[k] ?? -1) + 1, x.steps.length - 1); return x.steps[c]; }
  const c = S.cycle.nod = (S.cycle.nod ?? -1) + 1; return story.nagi.nod[c % 2];
}

// ---- 使っていたアプリの一覧、上からの操作 ----
function recents() {
  if ($(".recents", phone)) return closeAll(); if (S.locked) return; keep(); closeAll(); const cur = S.app;
  const n = el("div", { class: "recents", role: "dialog", "aria-label": "使っていたアプリ", onclick: e => e.target === n && n.remove() }, S.recent.length ? S.recent.map(k => btn("rc", APPS[k][0], () => openApp(k), el("span", { class: "rt" }, appIcon(k), APPS[k][0]), preview(k))) : el("p", {}, "使っていたアプリはありません"));
  S.app = cur; phone.append(n); $("button", n)?.focus({ preventScroll: true });
}
const seenApps = {};
function preview(k) { if (k === S.app) seenApps[k] = copyScreen(); return seenApps[k] ? mini(seenApps[k], 190) : el("span", { class: "frame blank", style: "width:190px;height:380px" }, appIcon(k)); }
function control() {
  if (S.locked) return; if ($(".sheet.top", phone)) return closeAll();
  const n = sheet("操作の一覧", el("div", { class: "quick" }, btn("q", null, shoot, svg(I.cam), "画面を撮る"), btn("q", null, () => { closeAll(); lock(); }, svg("<rect x='6' y='11' width='12' height='9' rx='2'/><path d='M9 11V8a3 3 0 0 1 6 0v3'/>"), "画面を消す")),
    btn("line give", null, askGive, el("b", {}, "この電話を返しに行く"), el("small", {}, "30日の17時まで")),
    btn("line give", null, () => { closeAll(); keep(); save(); gate(boot); }, el("b", {}, "返事の作り方"), el("small", {}, S.ai ? ai?.label ?? "AI" : "用意された返事")),
    btn("txt", null, askAgain, "最初から始める"));
  n.classList.add("top");
}
const askAgain = () => sheet("最初から始めますか？", el("p", { class: "note" }, "ここまでの記録は消えます。"), btn("main", null, again, "最初から始める"), btn("txt", null, closeAll, "やめる"));
function again() { saveOff = true; try { localStorage.removeItem(KEY()); localStorage.removeItem(KEY() + ":back"); } catch { /* 消すものがない */ } location.reload(); }

// ---- 電話を返す ----
function askGive() {
  const come = S.flags.includes("a-come");
  sheet("電話を返しに行く", el("p", { class: "note" }, "返したあとは、この電話からメッセージを送れません。伝え忘れたことは、ありませんか。"), btn("main", null, () => giveBack("shop"), "修理店へ返しに行く"),
    come ? btn("main", null, () => giveBack("akari"), "駅で、灯さんに渡す") : null, btn("txt", null, closeAll, "まだ持っている"));
}
function giveBack(to) {
  closeAll(); S.wall = Date.now(); save(); try { localStorage.setItem(KEY() + ":back", JSON.stringify(S)); } catch { /* 戻れなくても、先へは進める */ }
  const id = R.endingOf(S, to); S.over = { id, n: 0 }; S.queue = []; save(); phone = null; scr = null;
  const lines = story.returning[to === "akari" ? "akari" : S.flags.includes("confessed") ? "shopK" : "shop"], early = R.dayOf(now()) !== R.dayOf(R.parseTime(story.deadline));
  scene(early ? [story.returning.early, ...lines] : lines, "自分の電話の電源を入れる", epilogue);
}
// 1行ずつ進む、短い場面
function scene(lines, end, then, top = null) {
  const line = i => { const last = i === lines.length - 1; app.replaceChildren(el("div", { class: "desk dark" }, el("div", { class: "scene" }, last ? top : null, lines.slice(0, i + 1).map((t, k) => el("p", { class: k === i ? "in" : "" }, t)), btn("ask", null, () => last ? then() : line(i + 1), last ? end : "……")))); $(".ask").focus({ preventScroll: true }); };
  line(0);
}

// ---- 戻ってきた自分の電話 ----
// 後日の便りが、日付を追って届く。who のない日は、だれからも届かない
function epilogue() {
  const mails = R.mailsOf(story, S, S.over.id), m = mails[S.over.n]; if (!m) return theEnd();
  const [day, time] = m.at.split(" "), who = m.who, step = () => { S.over.n++; save(); dark(epilogue); };
  const color = { "灯": "#d08a2e", "柏木": "#3b6ea5", "立花ふみ": "#b5654a" }[who] ?? "#5b6b7c", mark = who && face({ color, face: who[0] });
  const note = el("div", { class: "l-notes" }), go = btn("l-open", null, () => who ? read() : step(), who ? "押して開く" : "画面を消す"), top = el("div", { class: "lock own" }, el("div", { class: "l-top" }, el("span", {}, day), el("b", {}, time)), note, go);
  shell(top); if (who) { go.disabled = true; setTimeout(() => { note.append(el("div", { class: "l-note in" }, mark, el("span", {}, el("b", {}, who), el("span", {}, m.say.at(-1))))); go.disabled = false; go.focus({ preventScroll: true }); }, 900); }
  function read() {
    const before = mails.slice(0, S.over.n).filter(x => x.who === who), all = [...before, m];
    const body = el("div", { class: "scroll thread", tabIndex: 0, "aria-label": who + "からのメッセージ" }, el("div", { class: "in" }, all.flatMap(x => [el("p", { class: "day" }, x.at.split(" ")[0]), x.photo ? el("div", { class: "msg" }, face({ color, face: who[0] }), el("img", { class: "sent", src: BASE + "photos/" + x.photo, alt: x.alt })) : null, x.say.map((t, i) => el("div", { class: "msg" + (i || x.photo ? " cont" : "") }, face({ color, face: who[0] }), el("span", { class: "bb" }, t), el("small", {}, x.at.split(" ")[1])))])));
    shell(el("section", { class: "screen app-talk" }, el("header", { class: "bar" }, el("h1", {}, who)), body, btn("main off", null, step, "画面を消す")), time); body.scrollTop = body.scrollHeight;
  }
}
const shell = (body, time) => { app.replaceChildren(el("div", { class: "desk dark table" }, phone = el("div", { class: "phone mine" }, el("div", { class: "status" }, el("b", {}, time ?? ""), el("span", {}, svg("<path d='M4 18v-3M9 18v-6M14 18V9M19 18V5'/>"))), body))); fit(); };
function dark(then) { shell(el("div", { class: "lock off" })); setTimeout(then, 1300); }
function theEnd() {
  phone = null; let kept = false; try { kept = !!localStorage.getItem(KEY() + ":back"); } catch { /* 戻れない */ }
  app.replaceChildren(el("div", { class: "desk dark" }, el("div", { class: "scene fin" }, el("h1", {}, story.title), el("p", {}, `結末「${story.endings[S.over.id].name}」`), btn("ask", null, truth, "物語の全容を読む"),
    kept ? btn("ask sub", null, () => { S = JSON.parse(localStorage.getItem(KEY() + ":back")); S.wall = Date.now(); S.ms = Math.min(S.ms, R.parseTime(story.deadline) - now0 - 3600000); S.locked = true; save(); boot(); }, "電話を返す前に戻る") : null, btn("ask sub", null, again, "受付票からもう一度"))));
}
function truth() {
  const t = story.truth;
  app.replaceChildren(el("div", { class: "desk" }, el("article", { class: "slip truth" }, el("header", {}, el("h1", {}, t.title), el("span", {}, story.title)), el("p", { class: "tiny" }, t.warn), el("section", { class: "yours" }, el("h2", {}, `あなたの結末　${story.endings[S.over.id].name}`), el("p", {}, story.endings[S.over.id].yours)),
    t.parts.map(([h, b]) => el("section", {}, el("h2", {}, h), b.split("\n").map(x => el("p", {}, x)))), el("section", {}, el("h2", {}, "手がかりの、本当の意味"), el("dl", {}, t.clues.map(([a, b]) => [el("dt", {}, a), el("dd", {}, b)]))), btn("ask", null, theEnd, "閉じる")))); scrollTo(0, 0); app.scrollTop = 0;
}

// ---- ロック画面 ----
function lock() { keep(); closeAll(); S.locked = true; save(); lockView(); }
function lockView() {
  $(".lock", phone)?.remove();
  const n = el("div", { class: "lock" }, el("div", { class: "l-top" }, el("span", {}, R.dayName(now(), now())), el("b", { class: "js-time" }, R.hhmm(now()))), el("div", { class: "l-notes" }), btn("l-open", null, () => pad(n), "押して開く")); phone.append(n); paintLockNotes();
}
function paintLockNotes() {
  const box = $(".l-notes", phone); if (!box) return;
  box.replaceChildren(...[...story.people].filter(p => unread(p.id)).sort((a, b) => all(b.id).at(-1).at - all(a.id).at(-1).at).map(p => { const m = all(p.id).filter(x => !x.me).at(-1), c = unread(p.id); return el("div", { class: "l-note" }, face(p), el("span", {}, el("b", {}, p.name), el("span", {}, R.fill(m.text, S))), el("small", {}, c > 1 ? `${c}件` : short(m.at))); }));
}
function pad(n) {
  let code = ""; const dots = el("div", { class: "dots", role: "status", "aria-label": "0桁入力" }, [0, 1, 2, 3].map(() => el("i")));
  const draw = () => { [...dots.children].forEach((d, i) => d.className = i < code.length ? "on" : ""); dots.setAttribute("aria-label", code.length + "桁入力"); };
  const hit = d => { if (code.length > 3) return; code += d; draw(); if (code.length === 4) setTimeout(() => { if (code === story.passcode) { S.locked = false; removeEventListener("keydown", key); n.remove(); render(true); save(); } else { dots.classList.add("no"); setTimeout(() => { dots.classList.remove("no"); code = ""; draw(); }, 420); } }, 140); };
  const key = e => { if (!n.isConnected) return removeEventListener("keydown", key); if ($(".flip", phone)) return; if (/^\d$/.test(e.key)) hit(e.key); if (e.key === "Backspace") { code = code.slice(0, -1); draw(); } }; addEventListener("keydown", key);
  n.classList.add("pad"); n.replaceChildren(el("p", {}, "暗証番号を入力"), dots, el("div", { class: "keys" }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => btn("k", String(d), () => hit(String(d)), String(d))), btn("k s", "電話を裏返す", () => flip(), "裏を見る"), btn("k", "0", () => hit("0"), "0"), btn("k s", "1字消す", () => { code = code.slice(0, -1); draw(); }, "消す")));
}
const rear = () => el("div", { class: "rear" }, el("span", { class: "lens", "aria-hidden": "true" }, el("i"), el("i")), el("div", { class: "seal" }, el("b", {}, story.sticker.name, "　", story.sticker.no), el("span", {}, "暗証番号　", story.sticker.code)));
function flip() { const n = btn("flip", "電話を表に戻す", () => n.remove(), rear(), el("em", {}, "押すと表に戻ります")); phone.append(n); n.focus({ preventScroll: true }); }

// ---- 始まり ----
// ---- 遊び方を選ぶ ----
// S がまだないあいだは、選んだ遊び方をここに置き、受付票を書いたときに S へ写す
let way = false;
// ゲームを選ぶページ（トップ）へ戻る。claude.ai版は1作品だけなので出さない
const toTop = () => onClaude ? null : el("a", { class: "to-top", href: "../" }, "ゲームを選び直す");
// 物語の背景。初めて開いたときに、遊び方を選ぶ前に見せる
function intro(next = null) {
  phone = null; app.replaceChildren(el("div", { class: "desk dark" }, el("div", { class: "intro" }, toTop(), el("p", { class: "name" }, story.title), el("h1", {}, story.intro.title), story.intro.body.map(t => el("p", {}, t)), btn("ask", null, () => gate(next), "遊び方を選ぶ")))); scrollTo(0, 0);
}
function gate(next = null) {
  const u = ai?.setup, ready = u?.ready(), now = S?.way ? S.ai : null;
  const go = on => { way = on; told = false; if (S) { S.ai = on; S.way = true; save(); } next ? next() : reception(); };
  const card = (name, text, ...kids) => el("section", {}, el("h2", {}, name), el("p", {}, text), kids);
  phone = null; app.replaceChildren(el("div", { class: "desk dark" }, el("div", { class: "gate" }, el("h1", {}, story.title), el("h2", { class: "pick" }, "遊び方を選んでください"),
    onClaude ? card("Claudeと話す", "登場人物やナギが、あなたの言葉に合わせて返事をします。書いた文とこれまでのやり取りがClaudeへ送られ、あなたのClaudeの利用枠を使います。本当の名前や連絡先は書かないでください。", btn("ask", null, () => go(true), "Claudeと話す")) : null,
    !onClaude && story.claude ? card("claude.ai版で遊ぶ", "登場人物やナギが、あなたの言葉に合わせて返事をします。Claudeのアカウントがあれば、準備はいりません。会話には、あなた自身のアカウントの利用枠を使います。", el("a", { class: "ask", href: story.claude, rel: "noopener" }, "claude.aiを開く")) : null,
    u ? card("自分のAIで遊ぶ", "登場人物やナギが、あなたの言葉に合わせて返事をします。Claude、ChatGPT、Gemini、さくらのAI Engineから選べます。各社のサイトで作る「APIキー」が必要です。", ready ? btn("ask", null, () => go(true), `${ai.label}で遊ぶ`) : null, btn(ready ? "ask sub" : "ask", null, () => askKey(() => go(true), () => gate(next)), ready ? "つなぐAIを変える" : "AIをつなぐ")) : null,
    card("AIなしで遊ぶ", "登場人物は、用意された返事をします。準備はいりません。最後まで遊べます。", btn("ask", null, () => go(false), "このまま遊ぶ")),
    now != null && next ? btn("txt", null, next, "変えずに戻る") : null,
    btn("txt", null, () => intro(next), "物語の背景を読む"), toTop())));
  scrollTo(0, 0);
}
// 自分のAPIキーを入れる画面。キーは表示せず、物語の記録にも入れない
function askKey(done, cancel) {
  const u = ai.setup, had = u.current; let on = had?.service ?? "claude", busy = false;
  const key = el("input", { id: "key", type: "password", autocomplete: "off", spellcheck: false }), model = el("select", { id: "model" }), keepIt = el("input", { type: "checkbox", id: "keep", checked: !!had?.keep }), msg = el("p", { class: "warn", role: "alert" }), get = el("a", { target: "_blank", rel: "noopener noreferrer" }), kn = el("label", { htmlFor: "key" }), advice = el("p", { class: "tiny" });
  const own = id => had?.service === id && had.hasKey, options = (list, now) => model.replaceChildren(...list.map(([v, t]) => el("option", { value: v, selected: v === now }, t)));
  const paint = () => { const s = u.services[on], list = own(on) && !s.models.some(m => m[0] === had.model) ? [...s.models, [had.model, had.model]] : s.models; kn.textContent = s.keyName; advice.textContent = s.advice; key.value = ""; key.placeholder = own(on) ? "設定済み（変えるときだけ入れる）" : s.hint; get.href = s.get; get.textContent = `${s.name}の${s.keyName}を作る`; msg.textContent = ""; options(list, own(on) ? had.model : list[0][0]); };
  const ok = el("button", { type: "submit", class: "ask" }, "このキーを使う");
  app.replaceChildren(el("div", { class: "desk dark" }, el("form", { class: "slip setup", onsubmit: async e => {
    e.preventDefault(); if (busy) return; busy = ok.disabled = true; msg.textContent = "キーを確かめています…"; const at = on, s = u.services[at];
    try { await u.use({ service: at, key: key.value, model: model.value, keep: keepIt.checked }); return done(); }
    catch (x) { if (x.ids?.length && at === on) options(x.ids.map(i => [i, i]), x.ids[0]);
      msg.textContent = { key: `${s.keyName}が正しくないか、使えない状態です。`, busy: "混み合っています。少し待ってから、もう一度お試しください。", credit: "残高が足りないようです。", model: x.ids?.length ? "選んだモデルは、いま提供されていません。使えるモデルを並べたので、選び直してください。" : "選んだモデルを使えませんでした。" }[x.kind] ?? `${s.name}につながりませんでした。通信の状態を確かめてください。`; }
    busy = ok.disabled = false;
  } }, el("header", {}, el("h1", {}, "AIをつなぐ")), el("p", {}, "使いたいAIを選び、APIキーを貼りつけてください。APIキーは、このゲームからAIを使うための、あなた専用の鍵になる文字列です。"),
    el("div", { class: "pickai", role: "radiogroup", "aria-label": "使うAI" }, Object.entries(u.services).map(([id, s]) => el("label", {}, el("input", { type: "radio", name: "service", value: id, checked: id === on, onchange: () => { on = id; paint(); } }), s.name))),
    kn, key, el("p", { class: "tiny" }, get), el("label", { htmlFor: "model" }, "モデル"), model, advice, el("label", { class: "check" }, keepIt, "このブラウザにキーを覚えておく"), el("p", { class: "tiny" }, "覚えない場合は、タブを閉じると消えます。共用のパソコンでは覚えさせないでください。"),
    el("p", { class: "tiny" }, "あなたが書いた文と、これまでのやり取りが、選んだサービスへ直接送られます。料金はキーの持ち主にかかります。本当の名前や連絡先は書かないでください。"), msg, ok, btn("txt", null, cancel, "やめる"), had ? btn("txt", null, () => { u.forget(); if (S) { S.ai = false; save(); } cancel(); }, "キーを消す") : null)));
  paint(); scrollTo(0, 0);
}
function reception() {
  const f = story.form; let fault = "";
  const name = el("input", { id: "nm", maxLength: 16, autocomplete: "off", required: true }), why = el("input", { id: "why", maxLength: 40, autocomplete: "off", required: true, placeholder: "選ぶか、書いてください" });
  app.replaceChildren(el("div", { class: "desk" }, el("form", { class: "slip", onsubmit: e => { e.preventDefault(); const n = name.value.trim(), w = why.value.trim(); if (!n || !w) return; start(n, w); } },
    el("header", {}, el("h1", {}, "修理受付票"), el("span", {}, f.shop)), el("p", { class: "dt" }, "受付日時", el("b", {}, f.date)),
    el("label", { htmlFor: "nm" }, "お名前"), el("div", { class: "nm" }, name, "様"), el("p", { class: "tiny" }, "物語の中で呼ばれる名前です。本名でなくてもかまいません。"),
    el("label", { htmlFor: "why" }, "故障の状況"), why, el("div", { class: "chips" }, f.faults.map(t => btn("chip", null, () => { why.value = t; }, t))),
    el("p", { class: "dt" }, "お渡し予定", el("b", {}, "12月30日（火）17時まで")),
    el("button", { type: "submit", class: "ask" }, `「${f.ask}」と聞く`)),
    el("div", { class: "outside" }, el("p", {}, "記録は、このブラウザの中にだけ残ります。"), btn("txt", null, () => gate(), "遊び方を選び直す"))));
}
function start(name, fault) {
  S = { v: 1, edition: story.edition, name, fault, ai: way, way: true, ms: 0, wall: Date.now(), on: false, locked: true, flags: [], used: [], fired: [], cycle: {}, msgs: {}, seen: {}, done: {}, queue: [], shots: [], memos: [], nagi: [], app: null, nav: {}, recent: [] };
  scene(story.counter, "受け取る", night, el("div", { class: "hand" }, rear()));
}
function night() {
  app.replaceChildren(el("div", { class: "desk dark" }, el("div", { class: "scene" }, el("p", { class: "in" }, "家に帰って、夕飯をすませた。"), el("p", { class: "in" }, "借りた電話の電源を、まだ入れていない。"), btn("ask", null, () => { S.on = true; S.wall = Date.now(); arm(); save(); boot(); }, "電源を入れる")))); $(".ask").focus({ preventScroll: true });
}
function boot() {
  scr = el("section", { class: "screen home", "aria-label": "電話の画面" });
  phone = el("div", { class: "phone" }, btn("status", "操作の一覧を開く", control, el("b", { class: "js-time" }, R.hhmm(now())), el("span", {}, svg("<path d='M4 18v-3M9 18v-6M14 18V9M19 18V5'/>"), svg("<rect x='2' y='8' width='17' height='9' rx='2.5'/><path d='M22 11v3'/><path d='M5 12.500h8' stroke-width='4'/>"))), scr,
    el("nav", { class: "keysbar", "aria-label": "電話の操作" }, btn("", "戻る", back, svg(I.back)), btn("", "ホーム", () => { if (!S.locked) home(); }, svg(I.home)), btn("", "使っていたアプリ", recents, svg(I.recent))),
    btn("banner", null, null), el("div", { class: "toast", role: "status" }));
  unhide.disconnect(); unhide.observe(phone, { childList: true });
  app.replaceChildren(el("div", { class: "desk dark table" }, phone)); render(); if (S.locked) lockView(); fit(); pump();
}
// パソコンでは、机に置いた1台として見せる。画面が低いときは、全体を縮める
function fit() { const vv = visualViewport, h = vv?.height ?? innerHeight; document.documentElement.style.setProperty("--vh", h + "px"); if (!phone) return; const wide = innerWidth > 560; phone.style.zoom = ""; if (wide) phone.style.zoom = Math.min(1, (h - 32) / 844); else scrollTo(0, 0); if (!S.over && here()?.k === "thread" && document.activeElement?.tagName === "TEXTAREA") toEnd(); }
addEventListener("resize", fit); visualViewport?.addEventListener("resize", fit);
document.addEventListener("visibilitychange", () => { pump(); save(); }); addEventListener("pagehide", save);
// ブラウザの「戻る」でページを離れてしまわないように、電話の「戻る」として受けとめる
addEventListener("popstate", () => { if (phone) { if (!S.over) back(); history.pushState(1, ""); } });

const get = async (u, k) => { const r = await fetch(BASE + u); if (!r.ok) throw Error(u); return r[k](); };
try {
  story = await get("story.json", "json"); now0 = R.parseTime(story.start);
  for (const p of story.people) H[p.id] = (await Promise.all(p.talk.map(t => get(`talk/${t}.txt`, "text")))).flatMap(R.parseTalk);
  // claude.ai の中では、つながるまで時間がかかることがある。待たずに始めて、返事を頼むときに待つ
  link = connectAI().then(a => ai = a, () => null); if (!onClaude) await link;
  history.replaceState(0, ""); history.pushState(1, "");
  S = load(); if (S?.on && S.edition === story.edition) { S.locked = true; const on = () => { arm(); boot(); }; if (S.over) epilogue(); else if (S.way) on(); else gate(on); } else { S = null; intro(); }
  setInterval(pump, 500);
} catch (e) { console.error(e); app.replaceChildren(el("p", { class: "fail" }, "読み込めませんでした。ページを開き直してください。")); }
