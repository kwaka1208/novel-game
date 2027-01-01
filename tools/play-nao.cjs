// 「後任」のもう1台の電話（ナオ）を最後まで通して動かす。使い方: node tools/play-nao.cjs <下の名前> [幅] [高さ] [fast]
// 先に python3 -m http.server 8123 を動かしておく。haru は、ハルの記録に見立てる結末と選んだ言葉
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const MODES = {
  quitmon: { end: "early", say: ["^やっぱり、できません", "^どちらも", "^聞いてほしい"] },
  silent: { end: "thirteen", say: ["何も送りません"], avoid: "^乗るな|^聞いてほしい|^時間どおりにお願いします$" },
  ontime: { end: "thirteen", say: ["^時間どおりにお願いします$"], avoid: "^乗るな|^聞いてほしい|何も送りません" },
  late: { end: "late", say: ["何も送りません"], avoid: "^乗るな|^聞いてほしい|^時間どおりにお願いします$|^はじめまして。キノシタと申します。$", callAt: "thirteen" },
  latepal: { end: "late", say: ["何も送りません", "^もう、できません", "^聞いてほしい"], avoid: "^乗るな|^時間どおりにお願いします$|^はじめまして。キノシタと申します。$", tell: "thirteen" },
  empty: { end: "empty", haru: { end: "oil", ids: ["time2", "nosy", "mother", "k_meet", "k_taku", "a_rec", "f_deal", "n_tax", "where", "d_high", "nosay", "plain2", "t_tea", "pay1", "n_cop", "s_pay"] }, say: ["何も送りません"], avoid: "^乗るな|^聞いてほしい|^時間どおりにお願いします$" },
  warn: { end: "believed", say: ["^乗るな"], avoid: "^聞いてほしい|^時間どおりにお願いします$|何も送りません" },
  honest: { end: "believed", honest: true, haru: { end: "thirteen", ids: [] }, say: ["^乗るな", "^払われない", "^送れません", "^それでも"], avoid: "^聞いてほしい|^時間どおりにお願いします$|何も送りません" },
  unread: { end: "unread", haru: { end: "thirteen", ids: ["test"] }, say: ["^乗るな"], avoid: "^聞いてほしい|^時間どおりにお願いします$|何も送りません|^払われない" },
  friday: { end: "turned", say: ["^聞いてほしい"], stop: true }, fridaycall: { end: "turned", callAt: "frinight", stop: true, avoid: "^聞いてほしい" }
};
(async () => {
  const mode = process.argv[2] || "warn", M0 = MODES[mode], shots = path.join(__dirname, "../dist/nao-shots"), X = 40; fs.mkdirSync(shots, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.argv[3] || 390), height: +(process.argv[4] || 760) } }), errs = []; p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  await p.addInitScript(x => { const now = performance.now.bind(performance), si = setInterval.bind(window), st = setTimeout.bind(window); performance.now = () => now() * x; window.setInterval = (f, ms) => si(f, ms / 6); window.setTimeout = (f, ms) => st(f, ms / x); }, X);
  await p.emulateMedia({ reducedMotion: "reduce" }); await p.goto("http://localhost:8123/kounin/"); await p.evaluate(h => { localStorage.setItem("novel:kounin:side", '"nao"'); if (h) localStorage.setItem("novel:kounin:haru:v1", JSON.stringify({ over: true, end: h.end, log: h.ids.map(id => ({ id })) })); }, M0.haru); await p.reload();
  let t = 0, n = 0, idle = 0, v = 0; const used = {}, trail = [], said = [], began = Date.now();
  const run = async s => { await new Promise(f => setTimeout(f, s * 1000 / X)); t += s; }, has = q => p.locator(q).count(), tap = async (q, w = 1) => { idle = 0; await p.evaluate(s => { const m = s.match(/^(.*) >> nth=(\d+)$/), n = m ? document.querySelectorAll(m[1])[+m[2]] : document.querySelector(s); n?.dispatchEvent(new Event("pointerdown", { bubbles: true })); n?.click(); }, q); await run(w); };
  const shot = async name => process.argv[5] !== "fast" && p.screenshot({ path: `${shots}/${mode}-${String(++n).padStart(3, "0")}-${name}.png` }), scene = () => p.evaluate(() => JSON.parse(localStorage.getItem("novel:kounin:nao:v1"))?.scene), home = () => tap(".keysbar button >> nth=1");
  await shot("intro"); await tap(".ask");
  while (Date.now() - began < 100000 && !await has(".aft")) {
    if (await has(".off.down .l-open")) { await shot("down"); await tap(".off.down .l-open"); continue; }
    if (await has(".off,.flash,.bagged,.lock.other")) { const k = await has(".lock.other") ? "other" : await has(".bagged") ? "bag" : "off", key = k + Math.floor(t / 10); if (k !== "off" && !used[key]) { used[key] = 1; await shot(k); } await run(2); continue; }
    const sc = await scene(), chips = await p.locator(".picks button.chip").allInnerTexts(); if (trail.at(-1) !== sc) trail.push(sc);
    if (await has(".go:not(:disabled)")) { await tap(".go:not([disabled])", 2); continue; }
    if (M0.callAt === sc && await p.evaluate(s => s === "thirteen" ? [...document.querySelectorAll(".chip")].some(x => /^はじめまして。キノシタと/.test(x.textContent)) : [...document.querySelectorAll(".chip")].some(x => /^聞いてほしい/.test(x.textContent)), sc) && !used.call) { used.call = 1; await home(); await tap('.cell[aria-label="電話"]'); await tap('.row[aria-label^="緊急"]'); continue; }
    if (chips.length) {
      let i = chips.findIndex(c => (M0.say ?? []).some(s => new RegExp(s).test(c)) && !(M0.tell && sc !== M0.tell && /^聞いてほしい/.test(c)));
      const ok = k => !(M0.tell && sc !== M0.tell && /^聞いてほしい/.test(chips[k])) && !(M0.stop && sc === "frinight" && chips[k] === "わかりました") && !(M0.avoid && new RegExp(M0.avoid).test(chips[k])); if (i < 0 && M0.honest) { const q = chips.findLastIndex((c, k) => ok(k) && !used[c]); if (q > 0 && sc !== "mon") i = q; }
      if (i < 0) i = chips.findIndex((c, k) => ok(k) && !used[sc + c] && !/^やっぱり、できません|^もう、できません|^聞いてほしい/.test(c)); if (i < 0) i = chips.findIndex((c, k) => ok(k) && !/^やっぱり、できません|^もう、できません|^聞いてほしい/.test(c));
      if (i >= 0) { used[sc + chips[i]] = used[chips[i]] = 1; said.push(chips[i]); await tap(`.picks button.chip >> nth=${i}`, 2); continue; }
    }
    if (sc === "warned" && await has('.app-phone .row[aria-label^="緊急"]')) { await tap('.row[aria-label^="緊急"]'); continue; }
    if (await has(".acts button")) { await shot("act"); await tap(".acts button"); continue; }
    if (await has(".banner.on")) { await tap(".banner.on"); await shot("app"); continue; } if (await has(".lock .l-note")) { await shot("lock"); await tap(".lock .l-note"); await shot("app"); continue; }
    await run(1);
    if (idle > 16 && await has(".lock .l-open")) { await tap(".lock .l-open"); continue; }
    if (++idle > 16 && await has(".keysbar") && !await has(".lock")) { idle = 0; await tap(".keysbar button >> nth=2", .3); if (await has(".sheet .l-note")) await tap(".sheet .l-note"); else { await tap(".sheet .ib"); await home(); await tap(`.cell[aria-label^="${++v % 3 ? "カタライ" : "メッセージ"}"]`); await tap(`.row >> nth=${v % 2}`); } }
  }
  const ended = await has(".aft"); if (ended) await p.screenshot({ path: `${shots}/${mode}-after.png`, fullPage: true }); const end = await p.evaluate(() => JSON.parse(localStorage.getItem("novel:kounin:nao:v1"))?.end), ok = ended && end === M0.end && !errs.length;
  console.log(ok ? "OK" : "NG", mode, Math.round(t) + "秒", "結末:", end, "場面:", trail.join(">"), "エラー:", errs.join(" / ") || "なし"); if (!ok) console.log((await p.locator(".aft,.phone").innerText()).slice(-400), said.slice(-5)); await b.close(); if (!ok) process.exit(1);
})();
