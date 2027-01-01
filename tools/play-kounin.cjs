// 「後任」を最後まで通して動かす。使い方: node tools/play-kounin.cjs <下の名前> [幅] [高さ] [fast]
// fast を付けると、途中の画面の写しを撮らない。木曜より後の名前は、believe が残した木曜の初めの記録があれば、そこから始める
//先に python3 -m http.server 8123 を動かしておく
const { chromium } = require("playwright");
// だれかに話すための言葉。決めた相手がいるときだけ選ぶ
const SPEAK = /^お母さん|^ミナト、|^食べてない|^自分で、|^いっしょに、|^……うん/;
const TELL = "^学費のこと|^金曜までに|^先輩の代わり|^わからない", BOND = "^服飾です|^キノシタさんも";
// end は着くはずの結末。say は場面ごとに選ぶ言葉（* はすべての場面）、act は地図のボタン、call は電話をかける場面と相手
const MODES = {
  no: { end: "quiet", say: { noon: "^ごめんなさい" } },
  quit: { end: "quiet", say: { regist: "やめておきます$|やめます$" }, leaveForm: true },
  tell: { end: "quiet", say: { regist: TELL }, waitForm: true },
  late: { end: "station", say: { regist: TELL } },
  asks: { end: "quiet", say: { noon: "か？$", hello: "か？$", photo: "か？$", regist: "か？$|^やっぱり、やめ|^すみません。やめ" }, leaveForm: true },
  early: { end: "station", say: { night: "^まだ聞けてない|^行く前に|^会社の名前を|行くのをやめます$|^行きません" } },
  door: { end: "station", act: "^帰る" }, stay: { end: "station", act: "^行くのを" }, back: { end: "station", say: { thu: "^聞いていた話" } }, keep: { end: "oil", call: ["tea", "お母さん"] }, doorcall: { end: "station", call: ["thu", "警察の相談"] }, doormom: { end: "station", call: ["thu", "お母さん"] },
  thursday: { end: "oil", say: { thunight: "^お母さんに話|^食べてない" } }, thumina: { end: "oil", say: { thunight: "^いっしょに、警察" } }, thutel: { end: "oil", say: { thunight: "^自分で、" }, call: ["thunight", "緊急"] }, news: { end: "oil", say: { fri: "^……うん" } }, newstel: { end: "oil", call: ["fri", "警察の相談"] }, friday: { end: "oil", say: { threat: "^やめます|^お母さん、" } }, mina: { end: "oil", say: { threat: "^やめます|^ミナト、" } }, police: { end: "oil", say: { threat: "^やめます" }, call: ["threat", "警察の相談"] },
  saturday: { end: "oil", say: { sat: "^お母さん、" } }, away: { end: "oil", say: { sat: "^おとといの|^1人で|^ミナト、" }, act: "^駅前|^乗らず", nobond: true },
  believe: { end: "believed", act: "^駅前|^乗らず" }, unread: { end: "unread", act: "^駅前|^車に" }, thirteen: { end: "thirteen", act: "^駅前|^車に", nobond: true }
};
(async () => {
  const mode = process.argv[2] || "believe", M = MODES[mode], shots = require("node:path").join(__dirname, "../dist/kounin-shots"); require("fs").mkdirSync(shots, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.argv[3] || 390), height: +(process.argv[4] || 760) } }), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  const X = 40; // 何倍の速さで進めるか
  // 既読がつく前に「入力中」が出たら、エラーとして残す
  await p.addInitScript(() => new MutationObserver(() => { const t = document.querySelector(".thread .typing:not([hidden])"), m = [...document.querySelectorAll(".thread .msg.me")].at(-1); if (t && m && !/既読/.test(m.textContent)) console.error("既読より先に入力中: " + m.textContent); }).observe(document, { childList: true, subtree: true, attributes: true }));
  await p.addInitScript(x => { const now = performance.now.bind(performance), si = setInterval.bind(window), st = setTimeout.bind(window); performance.now = () => now() * x; window.setInterval = (f, ms) => si(f, ms / 6); window.setTimeout = (f, ms) => st(f, ms / x); }, X);
  await p.emulateMedia({ reducedMotion: "reduce" }); await p.goto("http://localhost:8123/kounin/"); let t = 0, n = 0, idle = 0; const trail = [];
  const run = async s => { await new Promise(f => setTimeout(f, s * 1000 / X)); t += s; }, has = q => p.locator(q).count(), tap = async (q, w = 1) => { idle = 0; await p.locator(q).first().dispatchEvent("pointerdown").catch(() => {}); if (await p.locator(q).count()) await p.locator(q).first().evaluate(n => n.click()).catch(() => {}); await run(w); };
  const shot = async name => process.argv[5] !== "fast" && p.screenshot({ path: `${shots}/${mode}-${String(++n).padStart(3, "0")}-${name}.png` });
  const KEY = "novel:kounin:haru:v1", fs = require("fs"), at = shots + "/thu.json", later = !M.say?.noon && !M.say?.regist && !M.say?.night && mode !== "believe";
  if (later && fs.existsSync(at)) { const o = JSON.parse(fs.readFileSync(at)); if (M.nobond) o.log = o.log.filter(l => l.id !== "sew"); await p.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(o)]); await p.reload(); }
  await shot("intro"); await tap(".ask");
  const dial = async () => { await tap(".keysbar button >> nth=1"); await tap('.cell[aria-label="電話"]'); await shot("phone"); await tap(`.row[aria-label^="${M.call[1]}"]`); };
  // 通知のない会話へ、ホームから回る
  const visit = async () => { const k = ["カタライ", "メッセージ"][used.v = (used.v ?? 0) + 1 & 1]; await tap(".keysbar button >> nth=1"); await tap(`.cell[aria-label^="${k}"]`); if (await has(".row")) await tap(`.row >> nth=${(used.w = (used.w ?? 0) + 1) >> 1 & 1}`); };
  const used = {}, scene = () => p.evaluate(() => JSON.parse(localStorage.getItem("novel:kounin:haru:v1"))?.scene);
  const began = Date.now(); while (t < 3000 && Date.now() - began < 108000 && !await has(".aft")) {
    if (await has(".off.down .l-open")) { await shot("down"); await tap(".off.down .l-open"); continue; }
    if (await has(".off,.flash,.bagged,.lock.other")) { const k = await has(".bagged") ? "bag" : await has(".off.down") ? "down" : ""; if (k && !(used[k + t / 8 | 0]++)) { used[k + (t / 8 | 0)] = 1; await shot(k); } await run(2); continue; }
    if (await has(".sheet .main")) { await shot("sheet"); await tap(".sheet .main"); continue; }
    const sc = await scene(), chips = await has(".picks button.chip") ? await p.locator(".picks button.chip").allInnerTexts() : []; if (trail.at(-1) !== sc) { trail.push(sc); if (sc === "thu" && mode === "believe") fs.writeFileSync(at, await p.evaluate(k => localStorage.getItem(k), KEY)); }
    if (await has(".go:not(:disabled)")) { await tap(".go", 2); continue; }
    if (await has(".finder img") && !used.cam) { used.cam = 1; await shot("cam"); await tap(".shutter"); continue; }
    if (await has(".app-form .main:disabled")) {
      if (M.leaveForm && await has(".idc")) { await tap(".keysbar button"); continue; }
      if (M.waitForm && await has(".idc") && await p.locator(".fld.put").count() === 1) { await run(4); if (await has(".banner.on")) await tap(".banner.on"); continue; }
      await tap(".fld.put", 2); continue;
    }
    if (await has(".app-form .main:not(:disabled)")) { await shot("form"); await tap(".app-form .main"); continue; }
    if (await has(".acts button")) {
      if (M.call?.[0] === sc && !used.call && (await p.locator(".acts button").allInnerTexts()).some(x => /電話する/.test(x))) { used.call = 1; await shot("acts"); await dial(); continue; }
      await shot("acts"); const a = await p.locator(".acts button").allInnerTexts(), i = Math.max(0, a.findIndex(x => new RegExp(M.act ?? "^$").test(x))); if (M.act || sc !== "sat") { await tap(`.acts button >> nth=${i}`); continue; }
    }
    // 電話の画面を開いたままなら、警察の相談にかける
    if (sc === "station" && await has('.row[aria-label^="警察の相談"]')) { await tap('.row[aria-label^="警察の相談"]'); continue; }
    if (process.env.TRACE) console.log(Math.round(t), sc, "|", chips.join("/"), "|", (await p.locator(".bar h1").allInnerTexts()).join(), await has(".lock"), await has(".banner.on"));
    if (chips.length) {
      if (M.call?.[0] === sc && !used.call && (sc === "thunight" && Object.keys(used).some(k => /^thunight自分で/.test(k)) || sc === "fri" && chips.some(c => /ここだった/.test(c)))) { used.call = 1; await dial(); continue; }
      const want = M.say?.[sc], link = await has(".msg .main") ? await p.locator(".msg .main").last().innerText() : "", fresh = link && !used[link]; let i = want ? chips.findIndex(c => new RegExp(want).test(c)) : -1;
      if (i < 0 && sc !== "regist" && !(M.nobond)) i = chips.findIndex(c => new RegExp(BOND).test(c)); if (i < 0 && M.nobond) { const k = chips.findIndex(c => !new RegExp(BOND + "|" + SPEAK.source).test(c) && !(/^やめます/.test(c) && chips.length > 1) && !used[sc + c]); if (k >= 0) i = k; }
      if (fresh && (i < 0 || M.leaveForm)) { used[link] = 1; await p.locator(".msg .main").last().evaluate(n => n.click()); await run(1); continue; }
      // だれかに話せる場面では、決めた相手にだけ話す
      const open = ["threat", "sat", "thunight", "fri"].includes(sc) && i < 0 && chips.every(c => SPEAK.test(c) || want && /^わかりました。明日/.test(c)), able = chips.findIndex(c => !used[sc + c] && !(["threat", "sat", "thunight", "fri"].includes(sc) && SPEAK.test(c)) && !(/^やめます/.test(c) && chips.length > 1) && !(M.say?.[sc] && /^わかりました。明日/.test(c)));
      if (!open) { if (i < 0) i = able; if (i < 0) i = 0; used[sc + chips[i]] = 1; await tap(`.picks button.chip >> nth=${i}`, 2); continue; }
      if (M.call?.[0] === sc && !used.call) { used.call = 1; await dial(); continue; }
    }
    if (await has(".banner.on")) { await shot("banner"); await tap(".banner.on"); await shot("app"); continue; }
    if (await has(".lock .l-note")) { await shot("lock"); await tap(".lock .l-note"); await shot("app"); continue; }
    if (await has(".msg .main")) { const l = await p.locator(".msg .main").last().innerText(); if (!used[l]) { used[l] = 1; await p.locator(".msg .main").last().evaluate(n => n.click()); await run(1); continue; } }
    await run(1);
    // 通知を見落としたときは、通知の一覧から開く
    if (++idle > 20 && !await has(".lock,.off,.banner.on") && await has(".keysbar")) { idle = 0; await p.locator(".keysbar button").nth(2).evaluate(n => n.click()); await run(.3); if (await has(".sheet .l-note")) await tap(".sheet .l-note"); else { await tap(".sheet .ib"); await visit(); } }
    if (await has(".lock") && !await has(".lock .l-note") && idle > 15) await tap(".l-open");
  }
  const ended = await has(".aft"); await shot("after"); if (ended) await p.screenshot({ path: `${shots}/${mode}-after-full.png`, fullPage: true });
  const end = await p.evaluate(() => JSON.parse(localStorage.getItem("novel:kounin:haru:v1"))?.end), ok = ended && end === M.end && !errs.length;
  console.log(ok ? "OK" : "NG", mode, Math.round(t) + "秒", "結末:", end, "場面:", trail.join(">"), "エラー:", errs.join(" / ") || "なし"); if (!ok) console.log((await p.locator(".aft,.phone").innerText()).slice(-500));
  await b.close(); if (!ok) process.exit(1);
})();
