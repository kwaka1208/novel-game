import * as L from "./logic.js";
import { connectAI, failure } from "./ai.js";

const $ = s => document.querySelector(s), app = $("#app");
const el = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k in n && k !== "list") n[k] = v; else n.setAttribute(k, v);
  }
  n.append(...kids.flat().filter(k => k != null && k !== false)); return n;
};
const json = async u => { const r = await fetch(u); if (!r.ok) throw Error(u); return r.json(); };
const store = {
  key: id => `novel:${id}:v1`,
  get(id) { try { return JSON.parse(localStorage.getItem(this.key(id))); } catch { return null; } },
  set(S) { try { localStorage.setItem(this.key(S.story), JSON.stringify(S)); } catch { /* 保存できなくても遊べる */ } }
};

let story, S, ai = null, base = "";
let tabs = {}, tab = "start", picked = [], person = null, busy = null, front = "web", playing = false;
const drafts = {};
const save = () => { if (S && playing) store.set(S); };

const here = () => tabs[tab]?.at(-1);
let toastTimer;
function toast(t) { const b = $("#toast"); b.textContent = t; b.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => b.classList.remove("on"), 3600); }

// ---- 進行 ----
function tick() { S.turns++; }
// 町の時計は、ページを開いているあいだ実時間で進む。S.ms は遊び始めてからの時間
function stamp(ms) {
  const m = story.startMinutes + Math.floor(ms / 60000), day = Math.floor(m / 1440), [mo, d] = story.date.match(/\d+/g).map(Number), on = new Date(2001, mo - 1, d + day);
  return { day: `${on.getMonth() + 1}月${on.getDate()}日`, time: `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")}` };
}
const clock = () => Object.values(stamp(S.ms)).join(" ");
const short = ms => { const a = stamp(ms); return a.day === stamp(S.ms).day ? a.time : a.day; };
const later = ([a, b]) => (a + Math.random() * (b - a)) * 1000;
let last = 0, beat = 0;
function pump() {
  const now = Date.now(), gone = Math.min(Math.max(now - last, 0), 300000); last = now; // パソコンが眠っていた時間は数えない
  if (!playing || !S) return;
  S.ms += gone; const c = $("#clock"); if (c && c.textContent !== clock()) c.textContent = clock();
  // 条件がそろったメールは、少し間を置いて届く
  for (const m of story.mails) if (L.mailReady(S, m) && S.arrived[m.id] == null) {
    S.sched[m.id] ??= S.ms + later(m.after ?? [120, 300]);
    if (S.sched[m.id] <= S.ms) { S.arrived[m.id] = S.ms; notify(story.mailName, m.from, m.subject); repaintMail(); }
  }
  for (const job of S.pending.filter(j => j.due <= S.ms)) {
    if (job.answer == null) { if (asking.has(job)) continue; job.answer = L.canned(story, S, personOf(job.who), job.text); }
    deliver(job);
  }
  const typing = S.pending.some(j => !j.mail && j.due - S.ms < 9000); if (typing !== wasTyping) { wasTyping = typing; if (tab === "talk") paintThread(); }
  if (++beat % 10 === 0) save();
}
let wasTyping = false;
let noteTimer;
function notify(appName, who, text) {
  const n = $("#note"); n.replaceChildren(el("small", {}, appName), el("b", {}, who), el("span", {}, text)); n.classList.add("on");
  clearTimeout(noteTimer); noteTimer = setTimeout(() => n.classList.remove("on"), 7000); paintDock(); paintTabs(); save();
}

function addClue(id) {
  if (!S.clues.includes(id)) { S.clues.push(id); toast("手帳に書きとめました：" + story.clues[id].text); tick(); save(); paintBook(); paintDock(); }
  document.querySelectorAll(`[data-clue="${id}"]`).forEach(n => n.classList.add("got"));
}
function addInsights(ids) {
  const fresh = ids.filter(i => !S.insights.includes(i)); if (!fresh.length) return;
  S.insights.push(...fresh); picked = []; tick();
  toast("気づき：" + fresh.map(i => story.insights.find(x => x.id === i).title).join("／"));
  save(); paintBook(); paintDock(); paintTabs();
  if (tab === "talk" || (tab === "mail" && here()?.reply)) paintView(true);
}

// ---- 本文の印を、押せる部品に変える ----
function rich(text) {
  const out = []; let rest = text;
  const re = /\{\{(\w+)\|(.*?)\}\}|\[\[(.*?)\]\]|<<(\w+)\|(.*?)>>/;
  for (let m; (m = re.exec(rest)); rest = rest.slice(m.index + m[0].length)) {
    if (m.index) out.push(rest.slice(0, m.index));
    if (m[1]) out.push(clueButton(m[1], m[2]));
    else if (m[3]) out.push(m[3]); // 調べられる言葉。押しても動かず、読む人が自分で検索する
    else { const to = m[4]; out.push(el("button", { class: "lk", type: "button", onclick: () => goTo({ kind: "page", id: to }) }, m[5])); }
  }
  if (rest) out.push(rest); return out;
}
function clueButton(id, text) {
  // 長い文も自然に折り返すよう、buttonではなくspanを使い、キーボードでも押せるようにする
  const hit = e => { if (e.type === "click" || e.key === "Enter" || e.key === " ") { e.preventDefault(); addClue(id); } };
  return el("span", { class: "clue" + (S.clues.includes(id) ? " got" : ""), role: "button", tabIndex: 0, "data-clue": id, title: "手帳に書きとめる", onclick: hit, onkeydown: hit }, text);
}
function photo(p) {
  return [el("div", { class: "photo" }, el("img", { src: base + p.src, alt: p.alt }),
    (p.spots ?? []).map(s => el("button", { type: "button", class: S.clues.includes(s.clue) ? "got" : "", "data-clue": s.clue, "aria-label": s.label + "を調べる", title: s.label, style: `left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%`, onclick: () => addClue(s.clue) }))),
  p.spots ? el("p", { class: "cap" }, "気になるところを押すと、詳しく見られます。") : ""];
}
const lines = body => body.map(t => t.startsWith("# ") ? el("h3", {}, t.slice(2)) : el("p", {}, rich(t)));

// ---- 窓 ----
const APPS = {
  web: { name: "ブラウザ", icon: '<rect x="3" y="6" width="34" height="28" rx="6" fill="#0a84ff"/><path d="M3 15h34" stroke="#fff" stroke-width="2"/><circle cx="19" cy="24" r="5" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M23 28l4 4" stroke="#fff" stroke-width="2.5"/>' },
  finder: { name: "ファインダー", icon: '<rect x="3" y="5" width="34" height="30" rx="7" fill="#e9f3ff"/><path d="M8 13a2 2 0 0 1 2-2h7l3 3h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" fill="#3b9cf5"/><path d="M8 18h24v9a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" fill="#6cbcff"/>' },
  term: { name: "ターミナル", icon: '<rect x="3" y="6" width="34" height="28" rx="6" fill="#1e1e1e"/><path d="M10 15l6 5-6 5M20 27h9" stroke="#e9efe8" stroke-width="3" fill="none"/>' },
  book: { name: "手帳", icon: '<rect x="7" y="4" width="27" height="32" rx="4" fill="#ff9f0a"/><rect x="11" y="4" width="3" height="32" fill="#c97700"/><path d="M19 13h10M19 19h10M19 25h6" stroke="#fdf3e6" stroke-width="2.5"/>' }
};
const apps = () => story.apps ?? ["web", "finder", "book"]; // ターミナルを使う物語は、ここに "term" を足す
let wins = {}, z = 10;
const wide = () => innerWidth >= 900;
function layout() {
  const W = innerWidth, H = $(".desk").clientHeight, g = 14, lw = Math.round((W - g * 3) * .54), rw = W - g * 3 - lw, h = H - g * 2, x = g * 2 + lw;
  const put = (k, x, y, w, hh) => wins[k] && Object.assign(wins[k].style, { left: x + "px", top: y + "px", width: w + "px", height: hh + "px" });
  put("web", g, g, lw, h); put("doc", Math.round(W * .2), 30, Math.min(660, W * .56), Math.min(h - 20, 640));
  const right = apps().filter(k => k !== "web"), stack = h < 560 || right.length > 2, step = stack ? 44 : 0, hh = stack ? h - step * (right.length - 1) : Math.round(h / 2) - g / 2;
  right.forEach((k, i) => put(k, x, g + i * (stack ? step : hh + g), rw, hh)); // 縦が短いときは、少しずらして重ねる
}
function show(k) {
  const w = wins[k]; front = k; w.hidden = false; w.style.zIndex = ++z;
  for (const n in wins) wins[n].classList.toggle("front", n === k);
  paintDock();
}
function makeWin(k, title, ...body) {
  const head = el("header", {},
    el("button", { class: "red", type: "button", "aria-label": title + "を閉じる", onclick: () => { w.hidden = true; paintDock(); } }),
    el("button", { class: "yellow", type: "button", "aria-label": title + "をしまう", onclick: () => { w.hidden = true; paintDock(); } }),
    el("button", { class: "green", type: "button", "aria-label": title + "の大きさを切り替える", onclick: () => {
      if (w.dataset.big) { delete w.dataset.big; Object.assign(w.style, JSON.parse(w.dataset.was)); }
      else { w.dataset.was = JSON.stringify({ left: w.style.left, top: w.style.top, width: w.style.width, height: w.style.height }); w.dataset.big = 1; Object.assign(w.style, { left: 0, top: 0, width: "100%", height: "100%" }); }
    } }), el("h2", {}, title));
  const w = el("section", { class: "win " + k, "aria-label": title, onpointerdown: () => front !== k && show(k), onfocusin: () => front !== k && show(k) }, head, ...body);
  head.addEventListener("pointerdown", e => {
    if (e.target.closest("button") || !wide()) return;
    const x = e.clientX - w.offsetLeft, y = e.clientY - w.offsetTop; head.setPointerCapture(e.pointerId);
    const move = m => { w.style.left = Math.min(Math.max(m.clientX - x, 80 - w.offsetWidth), innerWidth - 80) + "px"; w.style.top = Math.min(Math.max(m.clientY - y, 0), $(".desk").clientHeight - 40) + "px"; };
    head.addEventListener("pointermove", move); head.addEventListener("pointerup", () => head.removeEventListener("pointermove", move), { once: true });
  });
  return wins[k] = w;
}
const unread = () => L.mails(story, S).filter(m => !S.read.includes(m.id) || S.fresh[m.id]).length;
const chatNew = () => story.people.reduce((n, p) => n + (S.fresh["chat:" + p.id] ?? 0), 0);
function paintDock() {
  const d = $(".dock"); if (!d) return;
  d.replaceChildren(...apps().map(k => {
    const a = APPS[k], n = k === "web" ? unread() + chatNew() : 0, icon = el("span"); icon.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${a.icon}</svg>`;
    return el("button", { type: "button", "aria-pressed": String(front === k && !wins[k].hidden), "data-app": k, onclick: () => { show(k); if (k === "term" && wide()) $("#cmd").focus(); } }, icon, a.name, n ? el("span", { class: "badge", "aria-label": `未読${n}件` }, String(n)) : null);
  }));
}

// ---- ターミナル ----
let typed = [], typedAt = 0;
function makeTerm() {
  const out = el("div", { class: "tout", role: "log", tabIndex: 0, "aria-label": "ターミナルの表示" });
  const input = el("input", { id: "cmd", autocomplete: "off", "aria-label": "ターミナルへの言葉", value: drafts.cmd ?? "", oninput: () => drafts.cmd = input.value, onkeydown: e => {
    if (e.isComposing || !["ArrowUp", "ArrowDown"].includes(e.key) || !typed.length) return; // 上下キーで、前に打った言葉を呼び出す
    e.preventDefault(); typedAt = Math.min(Math.max(typedAt + (e.key === "ArrowUp" ? -1 : 1), 0), typed.length); input.value = drafts.cmd = typed[typedAt] ?? "";
  } });
  const form = el("form", { class: "tin", onsubmit: e => { e.preventDefault(); const v = input.value.trim(); input.value = drafts.cmd = ""; if (v) { typed.push(v); typedAt = typed.length; command(v); } } }, el("span", { "aria-hidden": "true" }, "›"), input, el("button", { class: "btn", type: "submit" }, "実行"));
  const win = makeWin("term", "ターミナル", out, form);
  story.terminalIntro.forEach(t => out.append(el("p", {}, t)));
  return win;
}
function command(line) {
  const out = wins.term.querySelector(".tout"), r = L.run(story, S, line);
  tick(); save(); paintFinder();
  if (r.wipe) { out.replaceChildren(); return; }
  const top = el("p", { class: "cmd" }, "› " + line); out.append(top);
  for (const o of r.out) {
    if (o.t != null) out.append(el("p", {}, rich(o.t)));
    else if (o.dir) out.append(el("p", { class: "item" }, el("b", {}, o.dir), el("small", {}, `フォルダ（${o.n}つ）`)));
    else if (o.file) {
      const f = o.file, part = (id, t) => id ? clueButton(id, t) : t;
      out.append(el("p", { class: "item" }, el("b", {}, L.leaf(f.path).replace(/\.\w+$/, "")), o.quote != null ? el("small", {}, o.quote) : el("small", {}, part(f.dateClue, f.date), "　変更した人：", part(f.byClue, f.by))));
    } else if (o.go) o.go.forEach(c => out.append(el("p", { class: "try" }, c)));
    else if (o.show) {
      const f = o.show; out.append(el("p", {}, `【${L.leaf(f.path).replace(/\.\w+$/, "")}】`)); if (f.photo) out.append(...photo(f.photo)); out.append(...lines(f.body));
      if (f.grants) addInsights([f.grants]);
    }
  }
  const go = () => out.scrollTop = top.offsetTop - out.offsetTop - 8; go(); out.querySelectorAll("img").forEach(i => i.complete || i.addEventListener("load", go, { once: true }));
}

// ---- ファインダー ----
let F = { at: "home", sel: null, q: "", past: [] };
const ICONS = { dir: '<path d="M3 9a3 3 0 0 1 3-3h8l4 4h16a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#3b9cf5"/><path d="M3 15h34v16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#6cbcff"/>', txt: '<path d="M8 3h17l8 8v26H8z" fill="#fff" stroke="#b9bcc2" stroke-width="1.5"/><path d="M25 3l8 8h-8z" fill="#dcdfe4"/><path d="M13 17h15M13 22h15M13 27h10" stroke="#9aa0a8" stroke-width="2"/>' };
const icon = k => { const s = el("span", { class: "ic" }); s.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${ICONS[k]}</svg>`; return s; };
const fileIcon = f => f.photo ? el("span", { class: "ic" }, el("img", { src: base + f.photo.src, alt: "" })) : icon("txt");
const title = f => L.leaf(f.path);
function makeFinder() {
  return makeWin("finder", "ファインダー", el("div", { class: "fbar" },
    el("button", { type: "button", id: "fback", "aria-label": "前のフォルダに戻る", onclick: () => { if (F.past.length) { F.at = F.past.pop(); F.sel = null; paintFinder(); } } }, "‹"), el("b", { id: "fname" }),
    el("div", { class: "fmenu" }, el("button", { type: "button", id: "fview", "aria-expanded": "false", onclick: e => menu(e.currentTarget.getAttribute("aria-expanded") !== "true") }, "表示"), el("div", { hidden: true }, el("button", { type: "button", id: "fhide", onclick: () => { S.showHidden = !S.showHidden; save(); menu(false); paintFinder(); } }))),
    el("form", { onsubmit: e => { e.preventDefault(); const v = $("#fq").value.trim(); if (v) { F.q = v; goDir("search"); } } }, el("input", { id: "fq", type: "search", autocomplete: "off", placeholder: "検索", "aria-label": "書類の中を検索" }))),
    el("div", { class: "fmain" }, el("nav", { class: "fside", "aria-label": "場所" }), el("div", { class: "flist", role: "grid", "aria-label": "書類" })), el("div", { class: "finfo" }));
}
function menu(open) { $("#fview").setAttribute("aria-expanded", String(open)); $("#fview").nextSibling.hidden = !open; }
function goDir(d) { if (F.at !== d) F.past.push(F.at); F.at = d; F.sel = null; tick(); if (d in story.hiddenFolders && !S.opened.includes(d)) S.opened.push(d); save(); paintFinder(); }
function paintFinder() {
  const w = wins.finder; if (!w) return;
  const all = L.files(story, S), top = f => f.path.includes("/") ? f.path.split("/")[0] : "", secret = d => d in story.hiddenFolders;
  const dirs = [...new Set(all.map(top).filter(Boolean))].filter(d => d !== story.trash && (!secret(d) || S.showHidden));
  const NAMES = { home: "書類", recent: "最近の操作", [story.trash]: story.trash, search: `「${F.q}」の検索結果` };
  $("#fname").textContent = NAMES[F.at] ?? F.at; $("#fback").disabled = !F.past.length; $("#fhide").textContent = S.showHidden ? "隠しファイルを表示しない" : "隠しファイルを表示";
  w.querySelector(".fside").replaceChildren(...["home", ...dirs.filter(d => !secret(d)), "recent", story.trash].map(d => el("button", { type: "button", "aria-current": String(F.at === d), "data-dir": d, onclick: () => goDir(d) }, NAMES[d] ?? d)));
  const list = w.querySelector(".flist"), info = w.querySelector(".finfo");
  if (F.at === "recent") { list.replaceChildren(el("div", { class: "acts" }, story.history.map(t => el("p", {}, rich(t))))); info.replaceChildren(el("span", {}, `${story.history.length}項目`)); return; }
  const items = F.at === "home" ? [...dirs.map(d => ({ dir: d })), ...all.filter(f => !top(f)).map(f => ({ f }))]
    : F.at === "search" ? L.searchFiles(story, S, F.q).map(x => ({ f: x.file, quote: x.quote })) : all.filter(f => top(f) === F.at).map(f => ({ f }));
  const part = (id, x) => id ? clueButton(id, x) : x;
  const detail = it => {
    F.sel = it.dir ?? it.f.path; list.querySelectorAll("[role=row][data-item]").forEach(n => n.setAttribute("aria-selected", String(n.dataset.item === F.sel)));
    info.replaceChildren(el("span", {}, it.dir ? it.dir : title(it.f), el("small", {}, it.dir ? "フォルダ" : it.quote || `変更日 ${it.f.date}　変更した人 ${it.f.by}`)),
      it.f?.deleted ? el("button", { class: "btn", type: "button", id: "restore", onclick: () => { S.restored.push(it.f.key); F.sel = null; tick(); save(); paintFinder(); toast(`「${title(it.f)}」を「${story.restoreTo}」に戻しました`); } }, "戻す") : el("button", { class: "btn sub", type: "button", id: "fopen", onclick: () => open(it) }, "開く"));
  };
  const open = it => { if (it.dir) return goDir(it.dir); if (it.f.deleted) return toast("ごみ箱の書類は、戻すと開けます。"); openDoc(it.f.key); };
  const row = it => {
    const f = it.f, tap = matchMedia("(hover:none)").matches;
    return el("div", { role: "row", class: "frow" + (secret(it.dir ?? top(f)) ? " dim" : ""), tabIndex: 0, "data-item": it.dir ?? f.path, "aria-selected": "false", onclick: e => { detail(it); if (tap && !e.target.closest(".clue")) open(it); }, ondblclick: e => { if (!tap && !e.target.closest(".clue")) open(it); }, onkeydown: e => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); detail(it); open(it); } } },
      el("span", { role: "gridcell" }, f ? fileIcon(f) : icon("dir"), el("span", {}, f ? title(f) : it.dir)), el("span", { role: "gridcell" }, f ? part(f.dateClue, f.date) : "--"), el("span", { role: "gridcell" }, f ? part(f.byClue, f.by) : "--"));
  };
  list.replaceChildren(el("div", { role: "row", class: "frow fhead" }, ["名前", "変更日", "変更した人"].map(x => el("span", { role: "columnheader" }, x))), ...items.map(row));
  if (!items.length) list.append(el("p", { class: "none" }, F.at === "search" ? "見つかりませんでした。" : "ここには何もありません。"));
  info.replaceChildren(el("span", {}, `${items.length}項目`));
}
// 書類や写真は、別の窓で開く
function openDoc(key) {
  const f = L.files(story, S).find(x => x.key === key); tick(); save();
  const body = wins.doc.querySelector(".paper"); wins.doc.querySelector("h2").textContent = title(f); wins.doc.classList.toggle("pic", !!f.photo);
  body.replaceChildren(...(f.photo ? photo(f.photo) : []), ...lines(f.body)); body.scrollTop = 0; show("doc"); if (f.grants) addInsights([f.grants]);
}
function makeDoc() { const w = makeWin("doc", "書類", el("div", { class: "docbar" }, el("button", { type: "button", onclick: () => { w.hidden = true; show("finder"); } }, "‹ ファインダー")), el("div", { class: "paper", tabIndex: 0 })); w.hidden = true; return w; }

// ---- ブラウザ ----
// タブごとに見ていたページを覚える。リンクも「戻る」も、いまのタブの中だけで動く
function makeWeb() {
  return makeWin("web", "ブラウザ", el("nav", { class: "tabs", "aria-label": "ブラウザのタブ" }),
    el("div", { class: "addr" }, el("button", { type: "button", id: "back", onclick: () => { if (tabs[tab].length > 1) { tabs[tab].pop(); paintView(); } } }, "戻る"), el("p", { id: "where", "aria-live": "polite" })),
    el("div", { class: "view" }));
}
const firstOf = id => ["start", "mail", "talk"].includes(id) ? { kind: id } : { kind: "page", id };
function openTab(id) { if (tab === id || id === "mail") tabs[id] = [firstOf(id)]; // メールは、新着に気づけるよう必ず一覧から
  tab = id; tabs[id] ??= [firstOf(id)]; paintView(); }
const badge = n => n ? el("span", { class: "badge" }, String(n)) : null;
function paintTabs() {
  const t = wins.web?.querySelector(".tabs"); if (!t) return;
  t.replaceChildren(...story.bookmarks.map(([id, name]) => el("button", { type: "button", "aria-current": String(tab === id), "data-tab": id, onclick: () => openTab(id) }, name, badge(id === "mail" ? unread() : id === "talk" ? chatNew() : 0))));
}
function goTo(n) { tabs[tab] = [...(tabs[tab] ?? []), n].slice(-40); if (["page", "search"].includes(n.kind)) tick(); save(); paintView(); }
function whereAmI(n) {
  if (n.kind === "start") return ["検索", ""];
  if (n.kind === "search") return [`「${n.q}」の検索結果`, ""];
  if (n.kind === "page") { const p = story.pages.find(x => x.id === n.id); return [p.title, p.url]; }
  if (n.kind === "mail") return [n.id ? "メール：" + story.mails.find(m => m.id === n.id)?.subject : "メール：" + BOXES[n.box ?? "inbox"], ""];
  return [story.chatName, ""];
}
function paintView(keep) {
  const v = wins.web.querySelector(".view"), n = here(), y = v.scrollTop, [name, url] = whereAmI(n);
  $("#back").disabled = tabs[tab].length < 2;
  $("#where").replaceChildren(el("b", {}, name), url ? el("small", {}, url) : "");
  v.replaceChildren(...[{ start: startPage, search: results, page, mail: mailBox, talk }[n.kind](n)].flat());
  paintTabs(); paintDock(); v.scrollTop = keep ? y : 0; if (n.kind === "talk") toEnd();
  if (n.toEnd) { n.toEnd = false; v.querySelector(".compose, #reply")?.scrollIntoView({ block: "end" }); }
}
function searchBox(q) {
  const input = el("input", { id: "q", type: "search", autocomplete: "off", "aria-label": "検索する言葉", value: q ?? drafts.q ?? "", oninput: () => drafts.q = input.value });
  return el("form", { class: "find", onsubmit: e => { e.preventDefault(); const t = input.value.trim(); if (t) { drafts.q = ""; goTo({ kind: "search", q: t }); } } }, input, el("button", { class: "btn", type: "submit" }, "検索"));
}
function startPage() { return el("div", { class: "seek" }, el("h3", {}, story.searchName), searchBox()); }
function results(n) {
  const r = L.search(story, n.q);
  return el("div", { class: "found" }, el("div", { class: "top" }, el("b", {}, story.searchName), searchBox(n.q)), el("p", { class: "cap" }, r.length ? `${r.length}件見つかりました` : "合うページはありませんでした。言葉を短くするか、別の言葉を試してください。"),
    r.map(p => el("button", { class: "res", type: "button", onclick: () => goTo({ kind: "page", id: p.id }) }, el("small", {}, el("i", {}, story.sites[p.site].name), p.url), el("b", {}, p.title), el("span", {}, L.plain(p.body.find(b => b && !b.startsWith("#")) ?? "").slice(0, 70) + "…"))));
}
// 架空のサイト。見た目はサイトごとの look、中身の並べ方はページごとの layout で決まる
const link = (id, ...kids) => el("button", { class: "lk", type: "button", onclick: () => goTo({ kind: "page", id }) }, ...kids);
const facts = f => f ? el("dl", { class: "facts" }, f.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v)))) : null;
const cards = c => c ? el("div", { class: "cards" }, c.map(x => {
  const kids = [el("img", { src: base + x.src, alt: x.alt }), el("span", { class: "tag" }, x.tag), el("b", {}, x.title), el("span", { class: "txt" }, x.text)];
  return x.to ? el("button", { type: "button", class: "tile", "data-to": x.to, onclick: () => goTo({ kind: "page", id: x.to }) }, ...kids) : el("div", { class: "tile" }, ...kids);
})) : null;
// 縦書きの中の数字を横に並べる
function upright(box) {
  const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), all = []; while (walk.nextNode()) all.push(walk.currentNode);
  for (const n of all) if (/\d/.test(n.data)) n.replaceWith(...n.data.split(/(\d+)/).filter(Boolean).map(x => /^\d{1,3}$/.test(x) ? el("span", { class: "tcy" }, x) : x));
  return box;
}
const LAYOUTS = {
  home: p => [el("div", { class: "hero" }, el("img", { src: base + p.hero.src, alt: p.hero.alt }), el("div", {}, el("h3", {}, p.hero.title), el("p", {}, p.hero.text))),
    el("div", { class: "pg" }, el("section", {}, lines(p.body)), cards(p.cards), el("section", { class: "two" }, el("div", {}, el("h4", {}, p.newsTitle), el("ul", { class: "newslist" }, p.news.map(([d, x, to]) => el("li", {}, el("span", {}, d), to ? link(to, x) : x)))), el("div", {}, el("h4", {}, "ご利用案内"), facts(p.facts))))],
  article: p => el("div", { class: "pg" }, p.crumb ? el("p", { class: "crumb" }, p.crumb.flatMap(id => [link(id, id === "museum" ? "トップ" : story.pages.find(x => x.id === id).title), " › "]), p.title) : null, p.tag ? el("p", { class: "cap" }, el("span", { class: "tag" }, p.tag), "　", p.date) : null,
    lines(p.body.slice(0, 1)), p.by ? el("div", { class: "by" }, face(p.by[0]), el("p", {}, el("b", {}, p.by[0]), el("br"), p.by[1])) : null, p.photo ? photo(p.photo) : null, lines(p.body.slice(1)), cards(p.cards), facts(p.facts)),
  paper: p => el("div", { class: "pg" }, el("div", { class: "sheet" }, el("div", { class: "issue" }, p.issue.map(x => el("span", {}, x))),
    el("div", { class: "papertop" }, el("div", { class: "mast" }, story.sites[p.site].name), el("div", { class: "tate", tabIndex: 0, "aria-label": "記事" }, upright(el("div", {}, lines(p.body))))),
    p.lost ? el("figure", {}, el("div", { class: "lost" }, p.lost.text), el("figcaption", {}, rich(p.lost.caption))) : null, el("div", { class: "ads" }, p.ads.map(a => el("span", {}, a)))), p.links.map(x => el("p", {}, rich(x)))),
  issue: p => el("div", { class: "pg split" }, el("div", { class: "cover" }, el("b", {}, p.cover.name), el("span", {}, p.cover.year + " ", el("i", {}, p.cover.month), "月号"), el("img", { src: base + p.cover.src, alt: p.cover.alt })), el("div", {}, lines(p.body))),
  book: p => el("div", { class: "pg split" }, el("div", { class: "jacket" }, el("b", {}, p.book.title), el("span", {}, p.book.author)), el("div", { class: "leaf" }, lines(p.body), el("p", { class: "cap" }, p.book.note))),
  thread: p => el("div", { class: "pg" }, lines(p.body.slice(0, 1)), el("p", { class: "cap" }, `書き込み ${p.posts.length}件`), p.posts.map(([who, date], i) => el("div", { class: "post" }, el("p", { class: "cap" }, `${i + 1}　`, el("b", {}, who), "　" + date), el("p", {}, rich(p.body[i + 1].replace(/^\d+：/, ""))))))
};
function page(n) {
  const p = story.pages.find(x => x.id === n.id), s = story.sites[p.site];
  return el("article", { class: "wpage " + s.look }, el("header", { class: "site" }, el("div", { class: "logo" }, el("b", {}, s.name), el("span", {}, s.sub)), el("nav", { "aria-label": s.name }, s.nav.map(([id, x]) => el("button", { type: "button", "aria-current": String(id === p.id || !!p.crumb?.slice(1).includes(id)), "data-nav": id, onclick: () => goTo({ kind: "page", id }) }, x)))),
    LAYOUTS[p.layout](p), el("footer", {}, s.foot.map((x, i) => el(i ? "p" : "b", {}, x))));
}
// よくあるメールの画面。左に箱、右に一覧か本文。返信は本文の下にそのまま続く
const BOXES = { inbox: "受信トレイ", star: "スター付き", sent: "送信済み" };
const COLORS = ["#7a5c99", "#2f6f8f", "#a0522d", "#4f7a4a", "#8a4a62"];
const threadOf = (who, mail) => (S.chats[who] ?? []).filter(m => (m.mail ?? null) === (mail ?? null));
const when = m => S.arrived[m.id] != null ? short(S.arrived[m.id]) : ((day, ...rest) => day === stamp(S.ms).day ? rest.join(" ") : day)(...m.date.split(" "));
const repaintMail = () => { if (tab === "mail" && !here()?.id) paintView(true); };
function face(name) {
  const c = name.replace(/[（(]/g, "")[0]; let k = 0; for (const x of name) k += x.charCodeAt(0);
  return el("span", { class: "face", "aria-hidden": "true", style: `background:${name.startsWith("（") ? "#80868b" : COLORS[k % COLORS.length]}` }, name.startsWith("（") ? "?" : c);
}
function star(id) {
  const on = (S.stars ??= []).includes(id);
  return el("button", { class: "star", type: "button", "aria-pressed": String(on), "aria-label": "スターを付ける", onclick: () => { S.stars = on ? S.stars.filter(x => x !== id) : [...S.stars, id]; save(); paintView(true); } }, on ? "★" : "☆");
}
function mailBox(n) {
  const all = L.mails(story, S), m = n.id && all.find(x => x.id === n.id), box = n.box ?? "inbox";
  if (m) { if (!S.read.includes(m.id)) S.read.push(m.id); delete S.fresh[m.id]; save(); }
  const info = all.map((x, i) => { const log = x.talk ? threadOf(x.talk, x.id) : [], end = log.at(-1); return { x, log, end, order: Math.max(end?.at ?? -1, S.arrived[x.id] ?? -1 - i) }; }).sort((a, b) => b.order - a.order);
  const side = el("nav", { class: "boxes", "aria-label": "メールの箱" }, Object.entries(BOXES).map(([id, name]) => el("button", { type: "button", "aria-current": String(box === id), "data-box": id, onclick: () => goTo({ kind: "mail", box: id }) }, name, id === "inbox" && unread() ? el("b", {}, String(unread())) : null)));
  return el("div", { class: "mail" }, el("div", { class: "brand" }, story.mailName), side, m ? letter(m, n) : box === "sent"
    ? rows(info.filter(o => o.log.some(e => e.role === "me")).map(({ x, log }) => { const e = log.findLast(e => e.role === "me"); return { id: x.id, who: "宛先: " + nameOf(personOf(x.talk)), subject: "Re: " + x.subject, text: e.text, date: short(e.at), old: true }; }), "sent", "送ったメールはありません。")
    : rows(info.filter(({ x }) => box === "inbox" || S.stars?.includes(x.id)).map(({ x, log, end }) => ({ id: x.id, who: x.from + (log.length ? `、自分 ${log.length + 1}` : ""), subject: x.subject, text: end?.text ?? L.plain(x.body.filter(Boolean).join(" ")), date: end ? short(end.at) : when(x), old: S.read.includes(x.id) && !S.fresh[x.id], star: true })), box, "スターを付けたメールはありません。"));
}
function rows(list, box, none) {
  return el("div", { class: "rows" }, list.length ? list.map(x => el("div", { class: "mrow" + (x.old ? "" : " new") }, x.star ? star(x.id) : el("span", { class: "star" }),
    el("button", { type: "button", class: "open", "data-mail": x.id, onclick: () => goTo({ kind: "mail", id: x.id, box, toEnd: x.old && threadOf(story.mails.find(m => m.id === x.id).talk, x.id).length > 0 }) }, el("span", { class: "from" }, x.who), el("span", { class: "sub" }, el("b", {}, x.subject), el("span", {}, " - " + x.text)), el("span", { class: "date" }, x.date)))) : el("p", { class: "none" }, none));
}
function letter(m, n) {
  const p = m.talk && story.people.find(x => x.id === m.talk);
  return el("article", { class: "letter" }, el("h3", {}, m.subject, el("span", { class: "tag" }, "受信トレイ")),
    el("div", { class: "head" }, face(m.from), el("p", {}, el("b", {}, m.from), " ", el("small", {}, "<", m.addrClue ? clueButton(m.addrClue, m.addr) : m.addr, ">"), el("br"), el("small", {}, m.to ? `To: ${m.to}` : "To: 自分")), el("small", { class: "date" }, S.arrived[m.id] != null ? Object.values(stamp(S.arrived[m.id])).join(" ") : m.date), star(m.id)),
    el("div", { class: "text" }, lines(m.body)),
    p ? el("div", { id: "thread" }, threadNodes(p, m.id)) : null,
    p ? n.reply ? compose(p, m.id, () => { n.reply = false; n.toEnd = true; }) : el("button", { class: "replybtn", type: "button", id: "reply", onclick: () => { n.reply = n.toEnd = true; paintView(true); $("#say")?.focus(); } }, "↩ 返信") : null);
}

// ---- 会話 ----
// 送った言葉には、相手に応じた時間がたってから返事が届く。待つあいだに別のことを調べられる
const personOf = id => story.people.find(p => p.id === id);
const nameOf = p => p.nameAfter && S.insights.includes(p.nameAfter[0]) ? p.nameAfter[1] : p.name;
const asking = new Set();
const toEnd = () => { const l = $(".log"); if (l) l.scrollTop = l.scrollHeight; };
function threadNodes(p, mail) {
  const at = m => el("small", { class: "at" }, m.at == null ? "" : short(m.at));
  if (mail) return threadOf(p.id, mail).map(m => { const who = m.role === "me" ? "自分" : nameOf(p); return el("div", { class: "thread" }, face(who), el("div", {}, el("b", {}, who), at(m), el("p", {}, m.text))); });
  const typing = S.pending.some(j => j.who === p.id && !j.mail && j.due - S.ms < 9000);
  return [...threadOf(p.id).map(m => el("div", { class: "line " + m.role }, m.role === "them" ? face(nameOf(p)) : null, el("p", { class: "say" + (m.role === "me" ? " me" : "") }, m.text), at(m))), typing ? el("p", { class: "cap", id: "typing" }, nameOf(p) + "が入力しています…") : null].filter(Boolean);
}
function paintThread() {
  const box = $("#thread"), n = here(); if (!box) return;
  const p = tab === "talk" ? personOf(person) : personOf(story.mails.find(m => m.id === n.id).talk); box.replaceChildren(...threadNodes(p, tab === "talk" ? null : n.id)); if (tab === "talk") toEnd();
}
const tellText = i => `「${i.title}」とわかりました。`;
function compose(p, mail, sent) {
  const asked = S.used[p.id] ??= [], key = "say:" + (mail ?? p.id);
  if (ai && S.ai === null) return el("div", { class: "note" }, ai.notice, el("div", {}, el("button", { class: "btn", type: "button", id: "ai-on", onclick: () => setAI(true) }, "自由な言葉で話す"), el("button", { class: "btn sub", type: "button", id: "ai-off", onclick: () => setAI(false) }, "用意された返事で遊ぶ")));
  const input = el(mail ? "textarea" : "input", { id: "say", autocomplete: "off", maxLength: 400, placeholder: mail ? "" : "メッセージを書く", "aria-label": nameOf(p) + "への言葉", value: drafts[key] ?? "", oninput: () => drafts[key] = input.value });
  const pick = (text, cls) => el("button", { type: "button", class: cls, onclick: () => { input.value = drafts[key] = text; input.focus(); } }, text);
  const words = [...story.insights.filter(i => S.insights.includes(i.id) && p.reactions[i.id] && !asked.includes(i.id)).map(i => pick(tellText(i), "show")), ...p.asks.filter(a => L.openTo(S, a) && !asked.includes(a.q)).map(a => pick(a.q, ""))];
  return el("form", { class: mail ? "compose" : "ask", onsubmit: e => { e.preventDefault(); const t = input.value.trim(); if (!t) return; delete drafts[key]; sent?.(); send(p, t, mail); } },
    mail ? el("p", { class: "cap" }, "To: " + nameOf(p)) : null, words.length ? el("details", { class: "ideas" }, el("summary", {}, "書くことに迷ったら"), el("div", { class: "qs" }, words)) : null, el("div", { class: "write" }, input, el("button", { class: "btn", type: "submit" }, "送信")));
}
function talk() {
  const list = story.people.filter(p => p.chat); person ??= list[0].id; const p = personOf(person);
  S.chats[p.id] ??= []; if (!threadOf(p.id).length) S.chats[p.id].push({ role: "them", text: p.first, at: 0 });
  delete S.fresh["chat:" + p.id];
  return el("div", { class: "talk" }, el("div", { class: "who" }, list.map(x => el("button", { type: "button", "aria-current": String(x.id === p.id), onclick: () => { person = x.id; paintView(); } }, face(nameOf(x)), nameOf(x)))),
    el("div", { class: "log", id: "thread", role: "log", tabIndex: 0, "aria-label": nameOf(p) + "とのチャット" }, threadNodes(p)), compose(p, null));
}
function setAI(on) { S.ai = on; save(); if (tab === "talk" || here()?.reply) paintView(true); }
function send(p, text, mail = null) {
  const log = S.chats[p.id] ??= [], asked = S.used[p.id] ??= [], req = ai && S.ai === true ? L.prompt(story, S, p, text, { mail: !!mail, clock: clock() }) : null;
  const a = p.asks.find(a => a.q === text && L.openTo(S, a)), i = story.insights.find(i => S.insights.includes(i.id) && tellText(i) === text);
  log.push({ role: "me", text, mail, at: S.ms }); tick();
  const queue = S.pending.filter(j => j.who === p.id).map(j => j.due), wait = later(p.delay[mail ? "mail" : "chat"]);
  const job = { who: p.id, mail, text, answer: null, due: queue.length ? Math.max(...queue) + wait / 2 : S.ms + wait }; S.pending.push(job);
  if (a) { asked.push(a.q); job.answer = a.a; } else if (i) { asked.push(i.id); job.answer = p.reactions[i.id]; } else if (req) think(p, job, req); else job.answer = L.canned(story, S, p, text);
  save(); paintView(true); toEnd(); if (mail) toast("メールを送信しました。");
}
async function think(p, job, req) {
  const st = S, n = p.id + ":n", used = st.used[n] ?? 0;
  if (used >= story.chatLimit) { job.answer = used === story.chatLimit ? story.chatLimitLine : L.canned(story, st, p, job.text); st.used[n] = used + 1; return; }
  st.used[n] = used + 1; asking.add(job);
  try {
    const text = (await ai.reply(req, () => {})).trim().replace(/^「([^「」]*)」$/, "$1");
    job.answer = !text || L.leaks(st, p, text) ? p.deflect[used % p.deflect.length] : text;
  } catch (e) {
    const why = failure(e); job.answer = L.canned(story, st, p, job.text); if (why === "denied") st.ai = false;
    if (st === S) toast(why === "denied" ? "Claudeを使わない設定になったので、用意された返事で続けます。" : why === "busy" ? "Claudeが混み合っているか、利用枠の上限に達しています。今回は用意された返事になります。" : "Claudeにつながらなかったので、今回は用意された返事になります。");
  }
  asking.delete(job); if (st === S) save();
}
function deliver(job) {
  const p = personOf(job.who); S.pending = S.pending.filter(j => j !== job); (S.chats[p.id] ??= []).push({ role: "them", text: job.answer, mail: job.mail, at: S.ms });
  const looking = !wins.web.hidden && (wide() || front === "web") && (job.mail ? tab === "mail" && here().id === job.mail : tab === "talk" && person === p.id), key = job.mail ?? "chat:" + p.id;
  if (looking) paintThread(); else S.fresh[key] = (S.fresh[key] ?? 0) + 1;
  repaintMail(); notify(job.mail ? story.mailName : story.chatName, nameOf(p), job.answer);
}

// ---- 手帳 ----
function makeBook() { return makeWin("book", "手帳", el("div", { class: "notes" }), el("div", { class: "join" })); }
function toggle(id) { picked = picked.includes(id) ? picked.filter(x => x !== id) : [...picked, id].slice(-3); paintBook(); }
function join() {
  const r = L.connect(story, S, picked); tick();
  if (r.made.length) return addInsights(r.made);
  toast(r.old ? "それは、もう気づいていることです。" : r.near ? "まだつながりません。どちらかは、別の手がかりとつながりそうです。" : "この組み合わせからは、何も見えてきません。");
}
function paintBook() {
  const b = wins.book?.querySelector(".notes"); if (!b) return; const y = b.scrollTop;
  const card = (id, text, from, cls = "") => el("button", { type: "button", class: "card " + cls, "aria-pressed": String(picked.includes(id)), "data-pick": id, onclick: () => toggle(id) }, text, el("small", {}, from));
  const got = S.insights.map(i => story.insights.find(x => x.id === i)), next = story.insights.find(i => !S.insights.includes(i.id)), lv = next ? S.hints[next.id] ?? 0 : 0;
  b.replaceChildren(
    el("h3", {}, `気づき　${got.length}／${story.insights.length}`),
    ...(got.length ? got.map(i => card(i.id, i.title, i.text, "ins")) : [el("p", {}, "手がかりを2つ選んでつなぐと、気づきが生まれます。")]),
    el("h3", {}, `手がかり　${S.clues.length}`),
    ...(S.clues.length ? [...S.clues].reverse().map(c => card(c, story.clues[c].text, story.clues[c].from)) : [el("p", {}, "点線の付いた言葉や、写真の気になるところを押すと、ここに書きとめます。")]),
    el("h3", {}, "行きづまったら"),
    ...(next ? [...next.hints.slice(0, lv).map(h => el("p", { class: "hint" }, h)), lv < next.hints.length ? el("button", { class: "btn sub", type: "button", id: "hint", onclick: () => { S.hints[next.id] = lv + 1; save(); paintBook(); } }, lv ? "もう少し詳しく" : "ヒントを見る") : null].filter(Boolean) : [el("p", {}, "手がかりは、すべてつながりました。あとは、あなたが決めるだけです。")]),
    el("h3", {}, "どうするか決める"), el("p", {}, "いつ決めてもかまいません。気づいたことによって、その後が変わります。"),
    ...story.endings.map(e => el("button", { type: "button", class: "card", "data-end": e.id, onclick: () => decide(e) }, e.label, el("small", {}, e.note))));
  b.scrollTop = y;
  wins.book.querySelector(".join").replaceChildren(el("span", { "aria-live": "polite" }, picked.length < 2 ? "手がかりを2つか3つ選んでください" : `${picked.length}つ選んでいます`), el("button", { class: "btn", type: "button", id: "join", disabled: picked.length < 2, onclick: join }, "つなぐ"));
}

// ---- 決断と結末 ----
function veil(...kids) {
  const back = document.activeElement, v = el("div", { class: "veil", role: "dialog", "aria-modal": "true" }, ...kids); app.inert = true; document.body.append(v); v.querySelector("button")?.focus({ preventScroll: true }); v.scrollTop = 0;
  const close = () => { v.remove(); app.inert = false; back?.focus?.({ preventScroll: true }); }; v.addEventListener("keydown", e => e.key === "Escape" && close()); return close;
}
function decide(e) {
  const close = veil(el("div", { class: "box" }, el("h2", {}, e.label), el("p", {}, "今夜はこれで終わりにしますか。結末を見たあとで、ここに戻ることもできます。"),
    el("div", { class: "row" }, el("button", { class: "btn", type: "button", id: "yes", onclick: () => { close(); finish(e.id); } }, "決める"), el("button", { class: "btn sub", type: "button", onclick: () => close() }, "もう少し調べる"))));
}
function finish(id) {
  const r = L.ending(story, S, id); if (!S.endings.includes(r.key)) S.endings.push(r.key); save();
  const close = veil(el("div", { class: "end" }, el("h2", {}, r.title), r.body.map(t => el("p", {}, t)),
    el("div", { class: "sum" }, `気づき ${S.insights.length}／${story.insights.length}　見た結末 ${S.endings.length}／${story.endings.length * 2}`, r.kind === "part" ? el("p", {}, "もう少し調べてから同じことを選ぶと、別の結末になります。") : null,
      el("div", { class: "row" }, el("button", { class: "btn", type: "button", id: "resume", onclick: () => close() }, "決める前に戻る"), el("button", { class: "btn sub", type: "button", onclick: () => { close(); titleScreen(); } }, "タイトルへ")))));
}

// ---- 起動 ----
const aiButton = () => el("button", { type: "button", id: "ai", onclick: () => { setAI(S.ai !== true); toast(S.ai ? "会話にClaudeを使います。" : "会話は用意された返事になります。"); } }, "会話の設定");
function desktop() {
  playing = true; tabs = {}; tab = "start"; picked = []; person = null; wins = {}; last = Date.now(); S = L.upgrade(story, S);
  app.replaceChildren(el("div", { class: "bar" }, el("b", {}, story.machine), el("button", { type: "button", onclick: () => titleScreen() }, "タイトルへ"), ai ? aiButton() : null, el("span", { class: "sp" }), el("span", { id: "clock" }, clock())), el("div", { class: "desk" }), el("nav", { class: "dock", "aria-label": "アプリ" }));
  const make = { web: makeWeb, finder: makeFinder, book: makeBook, term: makeTerm }; $(".desk").append(...apps().map(k => make[k]()), makeDoc()); front = "web"; paintDock(); layout(); paintBook(); paintFinder();
  if (S.read.length) tabs.start = [{ kind: "start" }]; else { tab = "mail"; tabs.mail = [{ kind: "mail" }, { kind: "mail", id: story.firstMail }]; }
  paintView(); show("web");
}
function begin(fresh) { if (fresh) F = { at: "home", sel: null, q: "", past: [] };
  S = fresh ? { ...L.newState(story), endings: S?.endings ?? [], ai: S?.ai ?? null } : S; playing = true; save(); desktop(); }
function titleScreen(sure) {
  save(); playing = false; const old = store.get(story.id) ?? (S?.turns || S?.ms ? S : null); if (old) S = old;
  app.replaceChildren(el("div", { class: "title" }, el("h1", {}, story.title), story.lead.map(t => el("p", {}, t)), el("p", { class: "about" }, sure ? "いまの手帳は消えます。はじめから遊びますか。" : story.about),
    el("div", { class: "row" }, sure ? [el("button", { class: "btn", type: "button", onclick: () => begin(true) }, "はじめから遊ぶ"), el("button", { class: "btn sub", type: "button", onclick: () => titleScreen() }, "やめる")]
      : [old ? el("button", { class: "btn", type: "button", id: "cont", onclick: () => begin(false) }, "つづきから") : null, el("button", { class: old ? "btn sub" : "btn", type: "button", id: "new", onclick: () => old ? titleScreen(true) : begin(true) }, "はじめから"), many ? el("button", { class: "btn sub", type: "button", onclick: shelf }, "ほかの物語") : null])));
}
let list = [], many = false;
function shelf() {
  playing = false;
  app.replaceChildren(el("div", { class: "title" }, el("h1", {}, "物語を選ぶ"), list.map(x => el("p", {}, el("button", { class: "btn", type: "button", onclick: async () => { await load(x.id); titleScreen(); } }, x.title), "　" + x.blurb))));
}
async function load(id) { base = `stories/${id}/`; story = await json(base + "story.json"); S = null; }

async function start(hot) {
  try {
    list = await json("stories/index.json"); many = list.length > 1;
    await load(hot?.S && list.some(x => x.id === hot.S.story) ? hot.S.story : list[0].id);
  } catch { app.replaceChildren(el("div", { class: "title" }, el("p", {}, "物語を読み込めませんでした。ページを読み込み直してください。"))); return; }
  Object.assign(drafts, hot?.drafts);
  if (hot?.S && hot.playing) { S = hot.S; desktop(); if (hot.tabs?.[hot.tab]?.length) { tabs = hot.tabs; tab = hot.tab; person = hot.person; F = hot.F ?? F; paintView(); paintFinder(); } } else if (many) shelf(); else titleScreen();
  ai = await connectAI();
  // 接続は遅れて届くことがある。遊んでいる途中の表示は残し、設定のボタンと会話の画面だけ更新する
  if (ai && playing) { $(".bar .sp").before(aiButton()); if (tab === "talk" || here()?.reply) paintView(true); }
}
addEventListener("resize", () => { if (playing && wide() && !Object.values(wins).some(w => w.dataset.big)) layout(); });
setInterval(pump, 1000); addEventListener("pagehide", save);
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, playing, tabs, tab, person, drafts, F }));
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
