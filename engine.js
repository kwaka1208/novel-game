import * as L from "./logic.js";
import { connectAI, failure, onClaude } from "./ai.js";

// claude.ai の外では、ページから送れる先をここに書いた所だけに絞る。キーがほかへ送られないようにするため
if (!onClaude) document.head.append(Object.assign(document.createElement("meta"), { httpEquiv: "Content-Security-Policy", content: "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://api.anthropic.com https://api.openai.com https://generativelanguage.googleapis.com https://api.ai.sakura.ad.jp; form-action 'none'; base-uri 'none'" }));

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
const ROOT = new URL(".", import.meta.url).href;
let tabs = {}, tab = "start", person = null, busy = null, front = "web", playing = false;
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
let beat = 0;
// 町の時間は現実と同じだけ進む。ページを閉じていた時間も、S.wall（最後に見た現実の時刻）との差で足す
const away = () => S.wall ? Math.max(Date.now() - S.wall, 0) : 0;
function pump() {
  if (!S) return;
  if (!playing) { const n = $(".login .time"); if (n) { const t = stamp(S.ms + away()); n.textContent = t.time; $(".login .day").textContent = t.day; } return; }
  const goal = S.ms + away(); S.wall = Date.now();
  if (!S.end) for (let n = 0; n < 200; n++) { // 離れていたあいだの出来事を、起きた順にたどる
    for (const m of story.mails) if (L.mailReady(S, m) && S.arrived[m.id] == null) S.sched[m.id] ??= S.ms + later(m.after ?? [120, 300]);
    const next = [...story.mails.filter(m => S.sched[m.id] != null && S.arrived[m.id] == null).filter(m => L.mailReady(S, m)).map(m => ({ m, at: L.mailTime(S, m) })), ...S.pending.filter(ready).map(job => ({ job, at: job.due }))].filter(x => x.at <= goal).sort((a, b) => a.at - b.at)[0];
    if (!next) break;
    S.ms = Math.max(S.ms, next.at);
    if (next.job) deliver(next.job); else { const m = (S.forms ??= {})[next.m.id] = L.compose(S, next.m); S.arrived[next.m.id] = S.ms; notify(story.mailName, m.from, m.subject); repaintMail(); }
  }
  S.ms = goal; if (!S.end && story.deadline && S.ms >= story.deadline * 60000) return finish(story.leave.ending, true);
  const c = $("#clock"); if (c && c.textContent !== clock()) c.textContent = clock();
  const typing = S.pending.some(j => !j.mail && j.due - S.ms < 9000); if (typing !== wasTyping) { wasTyping = typing; if (tab === "talk") paintThread(); }
  if (++beat % 10 === 0) save();
}
// 返事の文が用意できているか。作っている途中で閉じられたときは、もう一度だけ作り直す
function ready(job) {
  if (job.answer != null) return true; if (asking.has(job) || job.due > S.ms + 60000 && !job.again) return false;
  const p = personOf(job.who);
  if (talks() && !job.again) { job.again = true; think(p, job); return job.answer != null; }
  job.answer = job.learn?.length ? p.reactions[job.learn.at(-1)] : L.canned(story, S, p, job.text); return true;
}
let wasTyping = false;
let noteTimer;
function notify(appName, who, text) {
  const n = $("#note"); n.replaceChildren(el("small", {}, appName), el("b", {}, who), el("span", {}, text)); n.classList.add("on");
  clearTimeout(noteTimer); noteTimer = setTimeout(() => n.classList.remove("on"), 7000); paintDock(); paintTabs(); save();
}

// 目にした事実は、印を付けずに覚えておく。人に話したとき、根拠を見たうえでの話かどうかに使う
function see(id) { if (!S.clues.includes(id)) S.clues.push(id); }
function learn(ids) { S.insights.push(...ids.filter(i => !S.insights.includes(i))); }

// ---- 本文の印を、押せる部品に変える ----
function rich(text) {
  const out = []; let rest = text;
  const re = /\{\{(\w+)\|(.*?)\}\}|\[\[(.*?)\]\]|<<(\w+)\|(.*?)>>/;
  for (let m; (m = re.exec(rest)); rest = rest.slice(m.index + m[0].length)) {
    if (m.index) out.push(rest.slice(0, m.index));
    if (m[1]) { see(m[1]); out.push(m[2]); }
    else if (m[3]) out.push(m[3]); // 調べられる言葉。押しても動かず、読む人が自分で検索する
    else { const to = m[4]; out.push(el("button", { class: "lk", type: "button", onclick: () => goTo({ kind: "page", id: to }) }, m[5])); }
  }
  if (rest) out.push(rest); return out;
}
const lines = body => body.map(t => t.startsWith("# ") ? el("h3", {}, rich(t.slice(2))) : el("p", {}, rich(t)));
function photo(p) {
  (p.spots ?? []).forEach(s => see(s.clue));
  const box = el("button", { type: "button", class: "photo", "aria-label": p.alt + "。押すと拡大", onclick: e => {
    const r = box.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; if (!box.classList.toggle("near") || !e.detail) return;
    let v = box.parentElement; while (v && !/auto|scroll/.test(getComputedStyle(v).overflowY)) v = v.parentElement; if (!v) return; // 押したところを真ん中に
    const b = box.getBoundingClientRect(), w = v.getBoundingClientRect(); v.scrollLeft += b.left + b.width * fx - w.left - w.width / 2; v.scrollTop += b.top + b.height * fy - w.top - w.height / 2;
  } }, el("img", { src: base + p.src, alt: "" })); return [box];
}

// ---- 窓 ----
const APPS = {
  web: { name: "ブラウザ", icon: '<rect x="3" y="6" width="34" height="28" rx="6" fill="#0a84ff"/><path d="M3 15h34" stroke="#fff" stroke-width="2"/><circle cx="19" cy="24" r="5" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M23 28l4 4" stroke="#fff" stroke-width="2.5"/>' },
  finder: { name: "ファインダー", icon: '<rect x="3" y="5" width="34" height="30" rx="7" fill="#e9f3ff"/><path d="M8 13a2 2 0 0 1 2-2h7l3 3h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" fill="#3b9cf5"/><path d="M8 18h24v9a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" fill="#6cbcff"/>' },
  term: { name: "ターミナル", icon: '<rect x="3" y="6" width="34" height="28" rx="6" fill="#1e1e1e"/><path d="M10 15l6 5-6 5M20 27h9" stroke="#e9efe8" stroke-width="3" fill="none"/>' },
  aide: { name: "ナギ（AI）", icon: '<rect x="3" y="4" width="34" height="32" rx="9" fill="#14808a"/><path d="M8 24q4-5 8 0t8 0 8 0" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M12 17q4-4 8 0t8 0" stroke="#a9e4e0" stroke-width="2.6" fill="none" stroke-linecap="round"/>' },
  book: { name: "メモ", icon: '<rect x="7" y="4" width="27" height="32" rx="4" fill="#ff9f0a"/><rect x="11" y="4" width="3" height="32" fill="#c97700"/><path d="M19 13h10M19 19h10M19 25h6" stroke="#fdf3e6" stroke-width="2.5"/>' }
};
const apps = () => story.apps ?? ["web", "finder", "book"]; // ターミナルを使う物語は、ここに "term" を足す
let wins = {}, z = 10;
const wide = () => innerWidth >= 900;
function layout() {
  const W = innerWidth, H = $(".desk").clientHeight, g = 14, lw = Math.round((W - g * 3) * .54), rw = W - g * 3 - lw, h = H - g * 2, x = g * 2 + lw;
  const put = (k, x, y, w, hh) => wins[k] && Object.assign(wins[k].style, { left: x + "px", top: y + "px", width: w + "px", height: hh + "px" });
  put("web", g, g, lw, h); put("doc", Math.round(W * .2), 30, Math.min(660, W * .56), Math.min(h - 20, 640));
  put("aide", W - Math.min(440, rw) - g, g + 30, Math.min(440, rw), Math.min(h - 30, 600));
  const right = apps().filter(k => k !== "web" && k !== "aide"), stack = h < 560 || right.length > 2, step = stack ? 44 : 0, hh = stack ? h - step * (right.length - 1) : Math.round(h / 2) - g / 2;
  right.forEach((k, i) => put(k, x, g + i * (stack ? step : hh + g), rw, hh)); // 縦が短いときは、少しずらして重ねる
}
function show(k) {
  const w = wins[k]; front = k; w.hidden = false; w.style.zIndex = ++z;
  for (const n in wins) wins[n].classList.toggle("front", n === k);
  paintDock();
}
// 窓のふち。四辺と四隅のどこをつかんでも、大きさを変えられる
const MIN_W = 320, MIN_H = 240;
function edges(w) {
  return ["n", "s", "e", "w", "ne", "nw", "se", "sw"].map(d => el("span", { class: "edge " + d, "aria-hidden": "true", onpointerdown: e => {
    if (e.button || !wide()) return; e.preventDefault();
    const h = e.currentTarget, x0 = e.clientX, y0 = e.clientY, desk = $(".desk").getBoundingClientRect(), l = w.offsetLeft, t = w.offsetTop, W = w.offsetWidth, H = w.offsetHeight; h.setPointerCapture(e.pointerId);
    const move = m => {
      const dx = Math.min(Math.max(m.clientX, 0), innerWidth) - x0, dy = Math.min(Math.max(m.clientY, desk.top), desk.bottom) - y0;
      const nw = Math.max(MIN_W, d.includes("e") ? W + dx : d.includes("w") ? W - dx : W), nh = Math.max(MIN_H, d.includes("s") ? H + dy : d.includes("n") ? H - Math.max(dy, -t) : H);
      Object.assign(w.style, { width: nw + "px", height: nh + "px", left: (d.includes("w") ? l + W - nw : l) + "px", top: (d.includes("n") ? t + H - nh : t) + "px" });
    };
    const end = () => { h.removeEventListener("pointermove", move); h.removeEventListener("pointerup", end); h.removeEventListener("pointercancel", end); };
    h.addEventListener("pointermove", move); h.addEventListener("pointerup", end); h.addEventListener("pointercancel", end);
  } }));
}
function makeWin(k, title, ...body) {
  const head = el("header", {},
    el("button", { class: "red", type: "button", "aria-label": title + "を閉じる", onclick: () => { w.hidden = true; paintDock(); } }),
    el("button", { class: "yellow", type: "button", "aria-label": title + "をしまう", onclick: () => { w.hidden = true; paintDock(); } }),
    el("button", { class: "green", type: "button", "aria-label": title + "の大きさを切り替える", onclick: () => {
      if (w.dataset.big) { delete w.dataset.big; Object.assign(w.style, JSON.parse(w.dataset.was)); }
      else { w.dataset.was = JSON.stringify({ left: w.style.left, top: w.style.top, width: w.style.width, height: w.style.height }); w.dataset.big = 1; Object.assign(w.style, { left: 0, top: 0, width: "100%", height: "100%" }); }
    } }), el("h2", {}, title));
  const w = el("section", { class: "win " + k, "aria-label": title, onpointerdown: () => front !== k && show(k), onfocusin: () => front !== k && show(k) }, el("div", { class: "pane" }, head, ...body)); w.append(...edges(w));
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
  if (playing) S.open = Object.keys(wins).filter(k => k !== "doc" && !wins[k].hidden).sort((a, b) => wins[a].style.zIndex - wins[b].style.zIndex);
  const d = $(".dock"); if (!d) return; const on = $("#front"); if (on) on.textContent = !wins[front] || wins[front].hidden ? "" : APPS[front === "doc" ? "finder" : front].name;
  d.replaceChildren(...apps().map(k => {
    const a = APPS[k], n = k === "web" ? unread() + chatNew() : 0, icon = el("span"); icon.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${a.icon}</svg>`;
    return el("button", { type: "button", "aria-pressed": String(!!wins[k] && front === k && !wins[k].hidden), "data-app": k, onclick: () => { show(k); if (k === "term" && wide()) $("#cmd").focus(); if (k === "aide") { asideEnd(); if (wide()) $("#ask")?.focus(); } } }, icon, a.name, n ? el("span", { class: "badge", "aria-label": `未読${n}件` }, String(n)) : null);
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
      const f = o.file, part = (id, t) => { if (id) see(id); return t; };
      out.append(el("p", { class: "item" }, el("b", {}, L.leaf(f.path).replace(/\.\w+$/, "")), o.quote != null ? el("small", {}, o.quote) : el("small", {}, part(f.dateClue, f.date), "　変更した人：", part(f.byClue, f.by))));
    } else if (o.go) o.go.forEach(c => out.append(el("p", { class: "try" }, c)));
    else if (o.show) {
      const f = o.show; out.append(el("p", {}, `【${L.leaf(f.path).replace(/\.\w+$/, "")}】`)); if (f.photo) out.append(...photo(f.photo)); out.append(...lines(f.body));
     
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
  const part = (id, x) => { if (id) see(id); return x; };
  const detail = it => {
    F.sel = it.dir ?? it.f.path; list.querySelectorAll("[role=row][data-item]").forEach(n => n.setAttribute("aria-selected", String(n.dataset.item === F.sel)));
    info.replaceChildren(el("span", {}, it.dir ? it.dir : title(it.f), el("small", {}, it.dir ? "フォルダ" : it.quote || `変更日 ${it.f.date}　変更した人 ${it.f.by}`)),
      it.f?.deleted ? el("button", { class: "btn", type: "button", id: "restore", onclick: () => { S.restored.push(it.f.key); F.sel = null; tick(); save(); paintFinder(); toast(`「${title(it.f)}」を「${story.restoreTo}」に戻しました`); } }, "戻す") : el("button", { class: "btn sub", type: "button", id: "fopen", onclick: () => open(it) }, "開く"));
  };
  const open = it => { if (it.dir) return goDir(it.dir); if (it.f.deleted) return toast("ごみ箱の書類は、戻すと開けます。"); openDoc(it.f.key); };
  const row = it => {
    const f = it.f, tap = matchMedia("(hover:none)").matches;
    return el("div", { role: "row", class: "frow" + (secret(it.dir ?? top(f)) ? " dim" : ""), tabIndex: 0, "data-item": it.dir ?? f.path, "aria-selected": "false", onclick: e => { detail(it); if (tap) open(it); }, ondblclick: e => { if (!tap) open(it); }, onkeydown: e => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); detail(it); open(it); } } },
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
  body.replaceChildren(...(f.photo ? photo(f.photo) : []), ...lines(f.body)); body.scrollTop = 0; show("doc");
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
  if (n.kind === "mail") return [n.id ? "メール：" + (m => m && L.letterOf(S, m).subject)(story.mails.find(m => m.id === n.id)) : "メール：" + BOXES[n.box ?? "inbox"], ""];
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
    : rows(info.filter(({ x }) => box === "inbox" || S.stars?.includes(x.id)).map(({ x, log, end }) => ({ id: x.id, who: x.from + (log.length ? `、自分 ${log.length + 1}` : ""), subject: x.subject, text: end?.text ?? L.plain(x.body.filter(Boolean).join(" ")), date: end ? short(end.at) : when(x), old: S.read.includes(x.id) && !S.fresh[x.id], star: true })), box, "スターを付けたメールはありません。"), m && !m.openReply || !m && box === "inbox" ? closing() : null);
}
function rows(list, box, none) {
  return el("div", { class: "rows" }, list.length ? list.map(x => el("div", { class: "mrow" + (x.old ? "" : " new") }, x.star ? star(x.id) : el("span", { class: "star" }),
    el("button", { type: "button", class: "open", "data-mail": x.id, onclick: () => goTo({ kind: "mail", id: x.id, box, toEnd: x.old && threadOf(story.mails.find(m => m.id === x.id).talk, x.id).length > 0 }) }, el("span", { class: "from" }, x.who), el("span", { class: "sub" }, el("b", {}, x.subject), el("span", {}, " - " + x.text)), el("span", { class: "date" }, x.date)))) : el("p", { class: "none" }, none));
}
function letter(m, n) {
  const blank = m.openReply && el("form", { class: "compose", onsubmit: e => { e.preventDefault(); const off = veil(el("p", { class: "dark" }, "")); document.querySelector(".veil").classList.add("off"); setTimeout(() => { off(); story.truth ? truth() : lock(); }, 2600); } }, el("p", { class: "cap" }, "To: " + m.from), el("div", { class: "write" }, el("textarea", { id: "say", "aria-label": m.from + "への返信", maxLength: 400 }), el("button", { class: "btn", type: "submit", title: "送信（⌘ / Ctrl / Alt + Enter）" }, "送信")));
  if (blank) setTimeout(() => blank.isConnected && blank.querySelector("textarea").focus({ preventScroll: true }), 50);
  const p = !S.end && m.talk && story.people.find(x => x.id === m.talk);
  return el("article", { class: "letter" }, el("h3", {}, m.subject, el("span", { class: "tag" }, "受信トレイ")),
    el("div", { class: "head" }, face(m.from), el("p", {}, el("b", {}, m.from), " ", el("small", {}, "<", (m.addrClue && see(m.addrClue), m.addr), ">"), el("br"), el("small", {}, m.to ? `To: ${m.to}` : "To: 自分")), el("small", { class: "date" }, S.arrived[m.id] != null ? Object.values(stamp(S.arrived[m.id])).join(" ") : m.date), star(m.id)),
    el("div", { class: "text" }, lines(m.body)),
    p ? el("div", { id: "thread" }, threadNodes(p, m.id)) : null,
    p ? n.reply ? compose(p, m.id, () => { n.reply = false; n.toEnd = true; }) : el("button", { class: "replybtn", type: "button", id: "reply", onclick: () => { n.reply = n.toEnd = true; paintView(true); $("#say")?.focus(); } }, "↩ 返信") : blank || null);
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
function compose(p, mail, sent) {
  if (S.end) return null;
  const key = "say:" + (mail ?? p.id);
  if (ai && S.ai === null) return el("div", { class: "note" }, ai.notice, el("div", {}, el("button", { class: "btn", type: "button", id: "ai-on", onclick: wantAI }, "自由な言葉で話す"), el("button", { class: "btn sub", type: "button", id: "ai-off", onclick: () => setAI(false) }, "用意された返事で遊ぶ")));
  const input = el(mail ? "textarea" : "input", { id: "say", autocomplete: "off", maxLength: 400, placeholder: mail ? "" : "メッセージを書く", "aria-label": nameOf(p) + "への言葉", value: drafts[key] ?? "", oninput: () => drafts[key] = input.value });
  return el("form", { class: mail ? "compose" : "ask", onsubmit: e => { e.preventDefault(); const t = input.value.trim(); if (!t) return; delete drafts[key]; sent?.(); send(p, t, mail); } },
    mail ? el("p", { class: "cap" }, "To: " + nameOf(p)) : null, el("div", { class: "write" }, input, el("button", { class: "btn", type: "submit", title: "送信（⌘ / Ctrl / Alt + Enter）" }, "送信")));
}
function talk() {
  const list = story.people.filter(p => p.chat); person ??= list[0].id; const p = personOf(person);
  S.chats[p.id] ??= []; if (!threadOf(p.id).length) S.chats[p.id].push({ role: "them", text: p.first, at: 0 });
  delete S.fresh["chat:" + p.id];
  return el("div", { class: "talk" }, el("div", { class: "who" }, list.map(x => el("button", { type: "button", "aria-current": String(x.id === p.id), onclick: () => { person = x.id; paintView(); } }, face(nameOf(x)), nameOf(x)))),
    el("div", { class: "log", id: "thread", role: "log", tabIndex: 0, "aria-label": nameOf(p) + "とのチャット" }, threadNodes(p)), compose(p, null));
}
const talks = () => ai && S.ai === true && (!ai.setup || ai.setup.ready());
const wantAI = () => ai.setup ? askAI() : setAI(true);
function setAI(on) { S.ai = on; save(); paintAide(); if (tab === "talk" || here()?.reply) paintView(true); }
function send(p, text, mail = null) {
  const log = S.chats[p.id] ??= [], used = S.used[p.id] ??= [], job = { who: p.id, mail, text, answer: null, learn: [] };
  const end = S.decide?.who === p.id ? S.decide.id : null, asked = story.endings.find(e => e.id === end), sure = end ? L.answerTo(text, asked) : null; if (end) S.decide = null;
  log.push({ role: "me", text, mail, at: S.ms }); tick();
  if (sure === "yes") { save(); paintView(true); toEnd(); const st = S; setTimeout(() => { if (st === S && playing) finish(end); }, 1500); return; }
  const queue = S.pending.filter(j => j.who === p.id).map(j => j.due), hush = p.slow && !L.has(S, p.slow.until) && p.slow.words[0].some(w => text.includes(w)), wait = later(hush ? p.slow.delay : p.delay[mail ? "mail" : "chat"]);
  job.due = queue.length ? Math.max(...queue) + wait / 2 : S.ms + wait; S.pending.push(job);
  const { found, weak } = L.heard(story, S, p, text), plan = asked?.keep ? asked : L.decision(story, p, text, S), go = plan && L.ready(S, plan); job.learn = found; used.push(...found);
  if (sure === "no") { job.answer = asked.more ?? p.stay; if (asked.keep) job.decide = end; }
  else if (plan && !go && !found.length) job.answer = plan.early[p.id];
  else if (go) { job.answer = plan.check[p.id]; job.decide = plan.id; }
  else if (weak.length && !found.length) job.answer = L.pick(S, p.hunch?.[weak[0]]) ?? p.why;
  else if (talks()) think(p, job);
  else job.answer = found.length ? L.pick(S, p.reactions[found.at(-1)]) : L.canned(story, S, p, text);
  save(); paintView(true); toEnd(); if (mail) toast("メールを送信しました。");
}
function trouble(st, why) {
  if (why === "denied") st.ai = false; if (st !== S) return; const n = ai.label;
  toast({ denied: `${n}を使わない設定になったので、用意された返事で続けます。`, busy: `${n}が混み合っているか、利用枠の上限に達しています。今回は用意された返事になります。`, key: `${n}のキーが使えませんでした。左上のメニューの「返信の設定」で入れ直せます。今回は用意された返事になります。`, credit: `${n}の残高が足りないようです。今回は用意された返事になります。`, model: `選んだモデルを使えませんでした。左上のメニューの「返信の設定」で変えられます。` }[why] ?? `${n}につながらなかったので、今回は用意された返事になります。`);
}
async function think(p, job) {
  const say = async q => { try { return await ai.reply(q); } catch (e) { if (failure(e) !== "error") throw e; return await ai.reply(q); } };
  const st = S, n = p.id + ":n", count = st.used[n] ?? 0, plain = () => job.learn.length ? L.pick(st, p.reactions[job.learn.at(-1)]) : L.canned(story, st, p, job.text);
  if (count >= story.chatLimit) { job.answer = count === story.chatLimit && !job.learn.length ? story.chatLimitLine : plain(); st.used[n] = count + 1; return; }
  st.used[n] = count + 1; asking.add(job);
  try {
    if (!job.learn.length) {
      const q = L.judge(story, st, p, job.text);
      if (q) { const ids = ((await say(q.prompt)).match(/\d+/g) ?? []).map(x => q.list[x - 1]?.id).filter(Boolean); job.learn = L.heard(story, st, p, job.text, ids).found; st.used[p.id].push(...job.learn); }
    }
    const after = { ...st, insights: [...st.insights, ...job.learn], chats: { ...st.chats, [p.id]: st.chats[p.id].slice(0, -1) } };
    const text = (await say(L.prompt(story, after, p, job.text, { mail: !!job.mail, clock: clock(), learn: job.learn, must: job.learn.length ? L.pick(st, p.reactions[job.learn.at(-1)]) : "" }))).trim().replace(/^「([^「」]*)」$/, "$1");
    job.answer = !text || L.leaks(after, p, text) ? plain() : text;
  } catch (e) {
    const why = failure(e); job.answer = plain(); trouble(st, why);
  }
  asking.delete(job); if (st === S) save();
}
function deliver(job) {
  const p = personOf(job.who); S.pending = S.pending.filter(j => j !== job); (S.chats[p.id] ??= []).push({ role: "them", text: job.answer, mail: job.mail, at: S.ms });
  learn(job.learn ?? []); if (job.decide) S.decide = { id: job.decide, who: p.id };
  const looking = !wins.web.hidden && (wide() || front === "web") && (job.mail ? tab === "mail" && here().id === job.mail : tab === "talk" && person === p.id), key = job.mail ?? "chat:" + p.id;
  if (looking) paintThread(); else S.fresh[key] = (S.fresh[key] ?? 0) + 1;
  repaintMail(); notify(job.mail ? story.mailName : story.chatName, nameOf(p), job.answer);
}

// ---- メモ ----
// 自由に書けるメモ。物語の進み方には関わらない
function makeBook() { const t = el("textarea", { id: "memo", "aria-label": "メモ", placeholder: "覚えておきたいことを、自由に書けます。", value: S.memo ?? "", oninput: () => { S.memo = t.value; } }); t.addEventListener("change", save); return makeWin("book", "メモ", t); }

// ---- Macの中のAI ----
// 聞かれたときだけ答える。人とのやり取りとは別で、話の進み方は変えない
let musing = false;
const asideEnd = () => { const l = $(".aide .log"); if (l) l.scrollTop = l.scrollHeight; };
function makeAide() {
  const w = makeWin("aide", story.aide.name, el("div", { class: "talk" })); w.hidden = true; S.aide ??= { log: [], level: {} };
  if (S.aide.log.at(-1)?.role === "me") answerAide(S.aide.log.at(-1).text); else paintAide(); return w;
}
function paintAide() {
  const box = wins.aide?.querySelector(".talk"); if (!box) return;
  const line = m => el("div", { class: "line " + m.role }, el("p", { class: "say" + (m.role === "me" ? " me" : "") }, m.text));
  const had = document.activeElement?.id === "ask", input = el("input", { id: "ask", autocomplete: "off", maxLength: 300, placeholder: story.aide.name + "に聞く", "aria-label": story.aide.name + "への言葉", value: drafts.aide ?? "", oninput: () => drafts.aide = input.value });
  const form = S.end ? null : ai && S.ai === null ? el("div", { class: "note" }, ai.notice, el("div", {}, el("button", { class: "btn", type: "button", onclick: wantAI }, "自由な言葉で話す"), el("button", { class: "btn sub", type: "button", onclick: () => setAI(false) }, "用意された返事で遊ぶ")))
    : el("form", { class: "ask", onsubmit: e => { e.preventDefault(); const t = input.value.trim(); if (!t || musing) return; delete drafts.aide; S.aide.log.push({ role: "me", text: t }); save(); answerAide(t); } }, el("div", { class: "write" }, input, el("button", { class: "btn", type: "submit", disabled: musing }, "送信")));
  box.replaceChildren(...[el("div", { class: "log", role: "log", tabIndex: 0, "aria-label": story.aide.name + "との会話" }, line({ role: "them", text: story.aide.first }), S.aide.log.map(line), musing ? el("p", { class: "cap" }, "考えています…") : null), form].filter(Boolean)); asideEnd(); if (had) $("#ask")?.focus({ preventScroll: true, focusVisible: false });
}
async function answerAide(text) {
  const st = S, a = L.aideAnswer(story, st, text); musing = true; paintAide(); const wait = new Promise(r => setTimeout(r, 900 + Math.random() * 900)); let out = a.text;
  if (ai && st.ai === true && (!ai.setup || ai.setup.ready()) && !a.fixed && (st.used["aide:n"] ??= 0) < story.chatLimit * 2) {
    st.used["aide:n"]++;
    try { const t = (await ai.reply(L.aidePrompt(story, { ...st, aide: { ...st.aide, log: st.aide.log.slice(0, -1) } }, text, { hint: a.hint, clock: clock() }))).trim(); if (t && !L.tooFar(story, st, t, a.text + text)) out = t; }
    catch (e) { trouble(st, failure(e)); }
  }
  await wait; musing = false; st.aide.log.push({ role: "them", text: out }); if (st.aide.log.length > 200) st.aide.log.splice(0, 100); if (st === S) { save(); paintAide(); }
}

// ---- 決断と結末 ----
function veil(...kids) {
  const back = document.activeElement, v = el("div", { class: "veil", role: "dialog", "aria-modal": "true" }, ...kids); app.inert = true; document.body.append(v); v.querySelector("button")?.focus({ preventScroll: true }); v.scrollTop = 0;
  const close = () => { v.remove(); app.inert = false; back?.focus?.({ preventScroll: true }); }; v.addEventListener("keydown", e => e.key === "Escape" && close()); return close;
}
// Macの確認画面。buttons は [文, 動作, id]
function dialog(title, text, buttons) {
  const close = veil(el("div", { class: "box" }, el("h2", {}, title), [].concat(text).map(t => el("p", {}, t)), el("div", { class: "row" }, buttons.map(([t, run, id], i) => el("button", { class: i ? "btn sub" : "btn", type: "button", id, onclick: () => { close(); run?.(); } }, t)))));
}
// 結末は語らず、後日のMacに届いたメールで見せる
const kinds = e => ["part", "full"].filter(k => e[k]);
function finish(id, late) {
  if (late) S.ms = Math.min(S.ms, story.deadline * 60000);
  const { before, ...now } = S, r = L.ending(story, S, id), [h, m] = r.at[1].split(":").map(Number); save(); playing = false;
  const day = Math.floor((story.startMinutes + now.ms / 60000 - 300) / 1440); // 朝5時までは、前の日の夜とみなす
  const next = { ...structuredClone(now), before: structuredClone(now), end: r.key, pending: [], fresh: {}, decide: null, wall: Date.now(), ms: Math.max(((day + r.at[0]) * 1440 + h * 60 + m - story.startMinutes) * 60000, now.ms) };
  if (!next.endings.includes(r.key)) next.endings.push(r.key); next.before.endings = next.endings; if (late) next.before.ms -= 86400000; // 締め切りを過ぎたときは、前の日に戻れるようにする
  const mails = story.mails.filter(x => x.ending === r.key); mails.forEach((x, i) => next.arrived[x.id] = next.ms - (mails.length - i) * 17 * 60000);
  S = next; store.set(S); const off = veil(el("p", { class: "dark" }, "")); document.querySelector(".veil").classList.add("off");
  setTimeout(() => { off(); lock(); }, 2600);
}
// 事件の全容。後日のメールをすべて読むと開けるようになる。真相にたどり着いていないときは、先に確かめる
const canTell = () => !!story.truth && !!S?.end && story.mails.every(m => m.ending !== S.end || S.read.includes(m.id));
const askTruth = () => L.has(S, story.truth.needs) ? truth() : dialog(story.truth.title, story.truth.warn, [["前の状態に戻す", restore, "truth-back"], ["全容を読む", truth, "truth-go"]]);
const closing = () => canTell() ? el("div", { class: "closing" }, el("p", {}, "物語は、ここで終わりです。"), el("button", { type: "button", class: "btn", id: "truth", onclick: askTruth }, story.truth.button)) : null;
function truth() {
  if (playing) save(); playing = false;
  const t = story.truth, all = story.endings.flatMap(e => kinds(e).map(k => [`${e.id}:${k}`, e[k].title])), para = x => x.map(p => el("p", {}, p));
  app.replaceChildren(el("div", { class: "intro truth", tabIndex: -1 }, el("div", {}, el("p", { class: "name" }, document.title), el("h1", {}, t.title), para(t.lead),
    t.photo ? el("figure", {}, el("img", { src: base + t.photo.src, alt: t.photo.alt }), el("figcaption", {}, t.photo.caption)) : null,
    t.parts.map(([h, body]) => [el("h2", {}, h), para(body)]).flat(2), el("h2", {}, t.cluesTitle), el("dl", {}, t.clues.map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b)))),
    el("h2", {}, `${t.yoursTitle}「${all.find(x => x[0] === S.end)[1]}」`), para(t.yours[S.end]), el("p", { class: "count" }, `結末は、ほかにもあります。これまでに迎えた結末 ${all.filter(x => S.endings.includes(x[0])).length}／${all.length}`),
    el("div", { class: "row" }, el("button", { type: "button", class: "btn", id: "truth-close", onclick: () => lock() }, "Macに戻る"), el("button", { type: "button", class: "btn sub", id: "truth-restore", onclick: restore }, "前の状態に戻して、別の結末を探す")))));
  $(".truth").focus({ preventScroll: true });
}
const goBack = S1 => { S = { ...S1, endings: S.endings, ai: ai?.setup ? S.ai : S.ai || null, wall: S1.ms ? Date.now() : null }; F = { at: "home", sel: null, q: "", past: [] }; Object.keys(drafts).forEach(k => delete drafts[k]); store.set(S); playing = false; lock(); };
function restore() {
  const seen = story.endings.flatMap(e => kinds(e).filter(k => S.endings.includes(`${e.id}:${k}`)).map(k => `「${e[k].title}」`));
  dialog("前の状態に戻す", ["選んだ時点のあとに書いたメール、チャット、メモは消えます。", seen.length ? `これまでに迎えた結末 ${seen.length}／${story.endings.flatMap(kinds).length}：${seen.join("")}` : ""].filter(Boolean),
    [S.end && S.before ? [`${Object.values(stampOf(S.before.ms)).join(" ")}の状態`, () => goBack(S.before), "resume"] : null, [`最初の状態（${Object.values(stampOf(0)).join(" ")}）`, () => goBack(L.newState(story)), "reset"], ["やめる", null, "stop"]].filter(Boolean).sort((a, b) => S.end ? 0 : (a[2] === "reset") - (b[2] === "reset")));
}
const stampOf = ms => stamp(ms);
function shutDown() { S.end ? lock() : dialog(story.leave.title, story.leave.text, [["システム終了", () => finish(story.leave.ending), "yes"], ["キャンセル"]]); }
// 自分のAPIキーを入れる画面。キーは表示せず、物語の記録にも入れない
function askKey(chosen = null) {
  const u = ai.setup, had = u.current; let on = had?.service ?? "claude", busyNow = false;
  const key = el("input", { id: "key", type: "password", autocomplete: "off", spellcheck: false }), model = el("select", { id: "model" }), keep = el("input", { id: "keep", type: "checkbox", checked: !!had?.keep }), msg = el("p", { class: "warn", role: "alert" }), get = el("a", { target: "_blank", rel: "noopener noreferrer" }), kn = el("span"), advice = el("p", { class: "cap", id: "advice" });
  const own = id => had?.service === id && had.hasKey, options = (list, now) => model.replaceChildren(...list.map(([v, t]) => el("option", { value: v, selected: v === now }, t)));
  const paint = () => { const s = u.services[on]; kn.textContent = s.keyName; advice.textContent = s.advice; key.value = ""; key.placeholder = own(on) ? "設定済み（変えるときだけ入れる）" : s.hint; get.href = s.get; get.textContent = `${s.name}の${s.keyName}を作る`; msg.textContent = "";
    const list = own(on) && !s.models.some(m => m[0] === had.model) ? [...s.models, [had.model, had.model]] : s.models; options(list, own(on) ? had.model : list[0][0]); };
  const pick = el("div", { class: "pick", role: "radiogroup", "aria-label": "使うAI" }, Object.entries(u.services).map(([id, s]) => el("label", {}, el("input", { type: "radio", name: "service", value: id, checked: id === on, onchange: () => { on = id; paint(); } }), s.name)));
  const go = el("button", { class: "btn", type: "submit", id: "ai-on" }, "このキーを使う");
  const close = veil(el("form", { class: "box setup", onsubmit: async e => {
    e.preventDefault(); if (busyNow) return; busyNow = go.disabled = true; msg.textContent = "キーを確かめています…"; const at = on;
    try { await u.use({ service: at, key: key.value, model: model.value, keep: keep.checked }); close(); chosen ? chosen() : setAI(true); toast(`${ai.label}につながりました。`); }
    catch (x) { const s = u.services[at]; if (x.ids?.length && at === on) options(x.ids.map(i => [i, i]), x.ids[0]);
      msg.textContent = { key: `${s.keyName}が正しくないか、使えない状態です。`, busy: "混み合っています。少し待ってから、もう一度お試しください。", credit: "残高が足りないようです。", model: x.ids?.length ? "選んだモデルは、いま提供されていません。使えるモデルを並べたので、選び直してください。" : "選んだモデルを使えませんでした。" }[x.kind] ?? `${s.name}につながりませんでした。通信の状態を確かめてください。`; }
    busyNow = go.disabled = false;
  } }, el("h2", {}, chosen ? "自分のAIで遊ぶ" : "返信の作り方を選んでください"), chosen ? null : el("p", {}, ai.notice), el("p", {}, "使いたいAIを選び、APIキーを貼りつけてください。APIキーは、このゲームからAIを使うための、あなた専用の鍵になる文字列です。下のリンクから、各社のサイトで作れます。"), pick, el("label", { class: "field" }, kn, key), el("p", { class: "cap" }, get), el("label", { class: "field" }, el("span", {}, "モデル"), model), advice,
    el("label", { class: "check" }, keep, "このブラウザにキーを覚えておく"), el("p", { class: "cap" }, "覚えない場合は、タブを閉じると消えます。共用のパソコンでは覚えさせないでください。"),
    el("p", { class: "cap" }, "書いたメール、チャット、AIへの質問が、選んだサービスへ直接送られます。料金はキーの持ち主にかかります。名前や連絡先は書かないでください。"), msg,
    el("div", { class: "row" }, go, el("button", { class: "btn sub", type: "button", id: "ai-off", onclick: () => { close(); if (!chosen) setAI(false); } }, chosen ? "やめる" : "使わない（用意された返事で進む）"), had ? el("button", { class: "btn sub", type: "button", id: "forget", onclick: () => { u.forget(); close(); chosen ? gate() : setAI(false); toast("キーを消しました。"); } }, "キーを消す") : null)));
  paint();
}
function askAI() { if (ai.setup) return askKey(); dialog("返信の作り方を選んでください", ai.notice, [["Claudeを使う", () => setAI(true), "ai-on"], ["使わない（用意された返事で進む）", () => setAI(false), "ai-off"]]); }

// ---- 起動 ----
function sysMenu(open) { const b = $("#sys"); if (!b) return; b.setAttribute("aria-expanded", String(open)); b.nextSibling.hidden = !open; }
function bar() {
  const item = (t, id, run) => el("button", { type: "button", id, onclick: () => { sysMenu(false); run(); } }, t);
  return el("div", { class: "bar" }, el("div", { class: "sys" }, el("button", { type: "button", id: "sys", "aria-expanded": "false", onclick: e => sysMenu(e.currentTarget.getAttribute("aria-expanded") !== "true") }, story.machine),
    el("div", { hidden: true }, item("スリープ", "sleep", lock), ai ? item("返信の設定…", "ai", askAI) : null, item("前の状態に戻す…", "restore", restore), canTell() ? item(story.truth.button + "…", "truth-menu", askTruth) : null, item("システム終了…", "leave", shutDown))), el("b", { id: "front" }), el("span", { class: "sp" }), el("span", { id: "clock" }, clock()));
}
function desktop() {
  playing = true; tabs = {}; tab = "mail"; tabs.mail = [{ kind: "mail" }]; person = null; wins = {}; S = L.upgrade(story, S); S.wall ??= Date.now(); const open = S.open ?? [];
  app.replaceChildren(bar(), el("div", { class: "desk" }, story.sticky ? el("div", { class: "sticky" }, story.sticky.map(t => el("p", {}, t))) : null), el("nav", { class: "dock", "aria-label": "アプリ" }));
  const make = { web: makeWeb, finder: makeFinder, book: makeBook, aide: makeAide, term: makeTerm }; $(".desk").append(...apps().map(k => make[k]()), makeDoc()); front = "web"; layout(); paintFinder(); paintView(); show("web");
  if (!S.read.length || S.end && !S.read.some(id => story.mails.find(m => m.id === id)?.ending)) open.length = 0;
  // 初めて起動したときは、何も開かず、机の付せんを見せる。続きからなら、開いていた窓だけを、重なりの順に戻す
  for (const k in wins) wins[k].hidden = true; front = null; open.filter(k => wins[k]).forEach(show);
  paintDock(); pump();
}
// メールとチャットは、Command、Ctrl、Alt のどれかと Enter で送れる（Mac以外でも遊べるように）。変換中の Enter では送らない
document.addEventListener("keydown", e => {
  if (e.key !== "Enter" || !(e.metaKey || e.ctrlKey || e.altKey) || !["say", "ask"].includes(e.target.id) || e.isComposing || e.keyCode === 229) return;
  e.preventDefault(); if (!e.repeat) e.target.form.requestSubmit();
});
document.addEventListener("pointerdown", e => { if (!e.target.closest?.(".sys")) sysMenu(false); });
// 物語の背景。入口では、途中の記録があるときも、遊び方を選ぶ前に必ず見せる（claude.ai の中では、初めて開いたときに、ログイン画面の手前で見せる）。あとからは、ログイン画面のボタンで読み返せる
function intro(next = () => lock(true), label = story.intro.button) {
  const n = story.intro;
  app.replaceChildren(el("div", { class: "intro" }, el("div", {}, toTop(), el("p", { class: "name" }, document.title), el("h1", {}, n.title), n.body.map(t => el("p", {}, t)), el("button", { type: "button", class: "btn", id: "enter", onclick: () => next() }, label)))); $("#enter").focus({ preventScroll: true, focusVisible: false });
}
// ログイン画面。机の上の付せんを見せる
function lock(told = false) {
  if (playing) save(); playing = false; if (!S) { const old = store.get(story.id); S = old && (old.edition ?? 1) === (story.edition ?? 1) ? old : { ...L.newState(story), ai: old?.ai || null }; } // 物語を書き直したときは、最初から始める
  if (story.intro && !S.wall && told !== true) return intro();
  const t = stamp((S.ms ?? 0) + away());
  app.replaceChildren(el("div", { class: "login" }, el("p", { class: "day" }, t.day), el("p", { class: "time" }, t.time), S.end ? null : el("div", { class: "sticky" }, story.loginNote.map(x => el("p", {}, x))),
    el("div", { class: "user" }, face(story.user), el("b", {}, story.user), el("button", { type: "button", class: "btn", id: "login", onclick: () => { desktop(); save(); if (ai && !talks() && !S.end && !(ai.setup && S.ai === false)) askAI(); } }, "ログイン")),
    canTell() ? el("button", { type: "button", class: "again", id: "truth", onclick: askTruth }, story.truth.button) : null, S.wall ? el("button", { type: "button", class: "again", id: "again", onclick: () => dialog("最初の状態に戻しますか？", "これまでのメール、チャット、メモはすべて消えます。", [["やめる"], ["最初の状態に戻す", () => goBack(L.newState(story)), "reset"]]) }, "最初の状態に戻す") : null, story.intro ? el("button", { type: "button", class: "again", id: "about", onclick: () => intro() }, "物語の背景を読む") : null, ai?.setup ? el("button", { type: "button", class: "again", id: "ways", onclick: gate }, "遊び方を選び直す") : null));
}
// claude.ai の外で開いたときの入口。何と話すかを選ぶと、ログイン画面へ進む
function gate() {
  playing = false; const u = ai.setup, ready = u.ready(), kept = many ? null : store.get(story.id), old = kept?.wall && (kept.edition ?? 1) === (story.edition ?? 1) ? kept : null;
  const go = on => { S = null; if (many) return shelf(on); lock(true); S.ai = on; if (S.wall) store.set(S); };
  const card = (name, text, ...kids) => el("section", {}, el("h2", {}, name), el("p", {}, text), el("div", { class: "row" }, kids));
  app.replaceChildren(el("div", { class: "gate" }, toTop(), el("h1", {}, document.title), el("p", { class: "lead" }, "ブラウザで遊ぶミステリー。遊び方を選んでください。"),
    old ? el("div", { class: "resume" }, el("p", {}, "途中の記録があります。「自分のAI」「AIなし」のどちらを選んでも、続きから始まります。"), old.ai === false || old.ai && ready ? el("button", { type: "button", class: "btn", id: "go-on", onclick: () => go(old.ai) }, `前回と同じ遊び方で続ける（${old.ai ? ai.label : "AIなし"}）`) : null) : null, el("div", { class: "ways" },
    card("claude.ai版で遊ぶ", "登場人物と、自由な言葉で話せます。Claudeのアカウントがあれば、準備はいりません。会話には、あなた自身のアカウントの利用枠を使います。", el("a", { class: "btn", id: "go-claude", href: u.hosted, rel: "noopener" }, "claude.aiを開く")),
    card("自分のAIで遊ぶ", "登場人物と、自由な言葉で話せます。Claude、ChatGPT、Gemini、さくらのAI Engineから選べます。つなぐには「APIキー」（各社のサイトで作る、AIを使うための鍵）が必要です。", ready ? el("button", { class: "btn", type: "button", id: "go-key", onclick: () => go(true) }, `${ai.label}で遊ぶ`) : null, el("button", { class: ready ? "btn sub" : "btn", type: "button", id: "set-key", onclick: () => askKey(() => go(true)) }, ready ? "つなぐAIを変える" : "AIをつなぐ")),
    card("AIなしで遊ぶ", "登場人物は、用意された返事をします。アカウントも準備もいりません。最後まで遊べます。", el("button", { class: "btn", type: "button", id: "go-plain", onclick: () => go(false) }, "このまま遊ぶ"))),
    el("p", { class: "cap" }, "途中の記録は、このブラウザに残ります。claude.ai版の記録とは別です。"), story.intro ? el("button", { type: "button", class: "again", id: "background", onclick: () => intro(gate, "遊び方を選ぶ") }, "物語の背景を読む") : null));
}
let list = [], many = false;
// ゲームを選ぶページ（トップ）へ戻る。claude.ai版は1作品ずつなので出さない
const toTop = () => onClaude ? null : el("a", { class: "to-top", href: ROOT }, "ゲームを選び直す");
function shelf(on = null) {
  playing = false;
  app.replaceChildren(el("div", { class: "title" }, el("h1", {}, "物語を選ぶ"), list.map(x => el("p", {}, el("button", { class: "btn", type: "button", onclick: async () => { await load(x.id); lock(); if (on !== null) S.ai = on; } }, x.title), "　" + x.blurb))));
}
async function load(id) { base = `${ROOT}stories/${id}/`; story = await json(base + "story.json"); S = null;
  for (const e of story.endings) for (const k of kinds(e)) e[k].mails.forEach((m, i) => story.mails.push({ ...m, id: `${e.id}:${k}:${i}`, ending: `${e.id}:${k}` })); }

async function start(hot) {
  try {
    list = (await json(ROOT + "stories/index.json")).filter(x => !document.body.dataset.story || x.id === document.body.dataset.story); many = list.length > 1;
    await load(hot?.S && list.some(x => x.id === hot.S.story) ? hot.S.story : list[0].id);
  } catch { app.replaceChildren(el("div", { class: "title" }, el("p", {}, "物語を読み込めませんでした。ページを読み込み直してください。"))); return; }
  if (!onClaude) { ai = await connectAI(); return many || !story.intro ? gate() : intro(gate, "遊び方を選ぶ"); }
  Object.assign(drafts, hot?.drafts);
  if (hot?.S && hot.playing && (hot.S.edition ?? 1) === (story.edition ?? 1)) { S = hot.S; desktop(); if (hot.tabs?.[hot.tab]?.length) { tabs = hot.tabs; tab = hot.tab; person = hot.person; F = hot.F ?? F; paintView(); paintFinder(); } } else if (many) shelf(); else lock();
  ai = await connectAI();
  // 接続は遅れて届くことがある。遊んでいる途中の表示は残し、設定のボタンと会話の画面だけ更新する
  if (ai && playing) { $(".bar").replaceWith(bar()); paintDock(); paintAide(); if (tab === "talk" || here()?.reply) paintView(true); }
}
addEventListener("resize", () => { if (playing && wide() && !Object.values(wins).some(w => w.dataset.big)) layout(); });
setInterval(pump, 1000); addEventListener("pagehide", save);
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, playing, tabs, tab, person, drafts, F }));
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
