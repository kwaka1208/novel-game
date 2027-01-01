// 4作品で使う、画面の部品。物語のことは、ここには書かない
import { VERSION, onClaude } from "../version.js";
export const $ = (s, r = document) => r.querySelector(s);
// null と false の属性や中身は、付けない
export const el = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v != null && v !== false) {
    if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else if (k in n && k !== "list" && k !== "form") n[k] = v; else n.setAttribute(k, v);
  }
  n.append(...kids.flat(3).filter(k => k != null && k !== false)); return n;
};
export const btn = (cls, label, onclick, ...kids) => el("button", { type: "button", class: cls, "aria-label": label, onclick }, ...kids);
export const svg = (d, box = 24) => { const s = el("span", { class: "ic", "aria-hidden": "true" }); s.innerHTML = `<svg viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`; return s; };
export const I = {
  pin: "<path d='M12 21q7-7 7-12a7 7 0 0 0-14 0q0 5 7 12z'/><circle cx='12' cy='9' r='2.5'/>",
  moon: "<path d='M19 14.500A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.500z'/>",
  back: "<path d='M15 5l-7 7 7 7'/>",
  home: "<circle cx='12' cy='12' r='7'/>",
  bell: "<path d='M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4'/>",
  send: "<path d='M12 19V5M6 11l6-6 6 6'/>",
  search: "<circle cx='11' cy='11' r='6'/><path d='M16 16l4 4'/>",
  close: "<path d='M6 6l12 12M18 6L6 18'/>",
  check: "<path d='M5 13l4.5 4.500L19 7'/>",
  clock: "<circle cx='12' cy='12' r='8'/><path d='M12 8v4l3 2'/>",
  next: "<path d='M9 5l7 7-7 7'/>",
  heart: "<path d='M12 20Q3 14 4 8.5 5 5 8 5q3 0 4 3 1-3 4-3 3 0 4 3.5 1 5.5-8 11.500z'/>",
  copy: "<rect x='9' y='9' width='10' height='11' rx='2'/><path d='M15 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2'/>",
  recent: "<rect x='6' y='6' width='12' height='12' rx='2.5'/>",
  plus: "<path d='M12 5v14M5 12h14'/>",
  cam: "<path d='M4 8h4l2-3h4l2 3h4v11H4z'/><circle cx='12' cy='13' r='3.5'/>"
};
// アプリの絵。a は [名前, 地の色, 絵]
export const tile = a => { const s = el("span", { class: "app-ic", style: `background:${a[1]}`, "aria-hidden": "true" }); s.innerHTML = `<svg viewBox="0 0 40 40">${a[2]}</svg>`; return s; };
export const face = p => el("span", { class: "face", style: `background:${p.color}`, "aria-hidden": "true" }, p.face);
export const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; }, hhmm = m => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}`;
export const store = (k, v) => { try { return v === undefined ? JSON.parse(localStorage.getItem(k)) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
// 通知の一覧などで隠れているあいだも、物語は進む。隠すもの（sel）がなくなったら repaint を呼ぶ。返ってくる関数に、電話の画面を渡して使う
export function uncover(sel, repaint) {
  let root = null; const o = new MutationObserver(ms => { if (root?.isConnected && ms.some(m => [...m.removedNodes].some(n => n.matches?.(sel))) && !$(sel, root)) repaint(); });
  return node => { o.disconnect(); root = node; o.observe(node, { childList: true }); };
}
// ---- 振動 ----
// 震えるのは、対応しているブラウザで、ページを一度でも押したあとだけ。iPhone と Firefox には、ページから震わせる方法がない
export const buzz = p => { try { navigator.vibrate?.(p); } catch { /* 震えなくても遊べる */ } };
// 通知が届いた合図。電話を2回震わせ、震えない機器でも気づけるように、画面も同じ間合いで小さく揺らす
export function shudder(phone) {
  buzz([180, 110, 180]); if (!phone) return;
  phone.classList.remove("buzz"); void phone.offsetWidth; phone.classList.add("buzz"); phone.onanimationend = e => { if (e.target === phone) phone.classList.remove("buzz"); };
}

// ---- バージョン ----
export const GEAR = ["設定", "#8b929c", "<circle cx='20' cy='20' r='8' fill='none' stroke='#fff' stroke-width='4.5'/><path d='M20 8v5M20 27v5M8 20h5M27 20h5M11.5 11.500l3.5 3.500M25 25l3.5 3.500M28.5 11.500L25 15M15 25l-3.5 3.5' stroke='#fff' stroke-width='3'/>"];
// 開いている版が最新かを、サーバーにある version.js と比べて確かめる。結果はこの要素の中に出る
let shown = null, asked = 0; // 画面を描き直すたびに確かめ直さないように、30秒は同じ要素を使う
function latest() {
  if (shown && Date.now() - asked < 30000) return shown;
  const n = el("span", { class: "latest", role: "status" }), show = (t, b, run) => n.replaceChildren(t, ...b ? [el("button", { type: "button", onclick: run }, b)] : []);
  const check = async () => {
    show("確かめています…");
    try {
      const r = await fetch(new URL("../version.js", import.meta.url), { cache: "no-store" }), v = r.ok && (await r.text()).match(/VERSION = "(.+?)"/)?.[1]; if (!v) throw Error("version");
      v === VERSION ? show("最新です") : show(`新しい版（${v}）があります`, "更新する", update);
    } catch { show("確かめられませんでした", "もう一度", check); }
  };
  // ブラウザに残っている古いファイルを取り直してから、開き直す
  const update = async () => {
    show("更新しています…"); const own = performance.getEntriesByType("resource").map(e => e.name).filter(u => u.startsWith(location.origin + "/"));
    await Promise.allSettled([location.href, ...new Set(own)].map(u => fetch(u, { cache: "reload" }))); location.reload();
  };
  if (onClaude) show("ページを開き直すと、最新になります"); else check(); asked = Date.now(); return shown = n;
}
export const versionRows = () => [["ゲーム", document.title], ["バージョン", VERSION], ["更新", latest()]];
