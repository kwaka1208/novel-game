// 「ミオのスマホ」を最後まで通して動かす。使い方: node tools/play-mio.cjs <talk|fine|idle> [幅] [高さ]
// talk は話したい、fine は大丈夫です、idle は何も操作しない。先に python3 -m http.server 8123 を動かしておく
const { chromium } = require("playwright");
(async () => {
  const [mode, shots] = [process.argv[2], require("node:path").join(__dirname, "../dist/mio-shots")]; require("fs").mkdirSync(shots, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.argv[3] || 390), height: +(process.argv[4] || 760) } }); const errs = [];
  // 既読がつく前に「入力中」が出たら、エラーとして残す
  await p.addInitScript(() => new MutationObserver(() => { const t = document.querySelector(".thread .typing:not([hidden])"), m = [...document.querySelectorAll(".thread .msg.me")].at(-1); if (t && m && !/既読/.test(m.textContent)) console.error("既読より先に入力中: " + m.textContent); }).observe(document, { childList: true, subtree: true, attributes: true }));
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  await p.clock.install(); await p.goto("http://localhost:8123/mio/"); await p.screenshot({ path: `${shots}/${mode}-0.png` });
  await p.click(".ask"); let t = 0, n = 0; const run = async s => { await p.clock.runFor(s * 1000); t += s; };
  const shot = async name => p.screenshot({ path: `${shots}/${mode}-${String(++n).padStart(2, "0")}-${name}.png` });
  const log = []; let scene = -1; const mark = async () => { const s = await p.evaluate(() => JSON.parse(localStorage.getItem("novel:mio:v1"))?.scene); if (s !== scene) { scene = s; log.push(`場面${s + 1} ${t}s`); } };
  const has = q => p.locator(q).count(), tap = async (q, w = 1) => { await p.locator(q).first().click({ timeout: 3000 }); await run(w); };
  const tries = {}, prefer = mode === "fine" ? /大丈夫です$/ : /xx/;
  let lastState = "", lastEta = "", stuck = 0;
  while (t < 1200 && !await has(".aft")) {
    await mark();
    if (mode === "idle") { await run(5); if (t % 25 === 0) await shot("t" + t); if (await has(".lock .l-open") && (await p.locator(".lock .l-open").last().innerText()) === "スマホを置く") { await shot("final"); await tap(".lock .l-open"); } continue; }
    if (await has(".off,.cover")) { await shot("cover"); await run(1); continue; }
    if (await has(".eta") && !await has(".banner.on,.off,.cover")) { const e = await p.locator(".eta").innerText(); if (e !== lastEta) { lastEta = e; await shot("map"); } }
    if (await has(".app-queue .queue")) await shot("queue");
    if (await has(".alarm")) { await shot("alarm"); await tap(".stop"); continue; }
    if (await has(".sheet")) { await shot("sheet"); await tap(".sheet .main"); await run(3); continue; }
    if (await has(".lock .l-open") && (await p.locator(".lock .l-open").last().innerText()) === "スマホを置く") { await shot("final"); await tap(".lock .l-open"); continue; }
    if (await has(".banner.on")) { await shot("banner"); await tap(".banner.on"); await shot("app"); continue; }
    if (await has(".lock .l-note") ) { const fresh = await p.locator(".lock .l-note").first().innerText(); if (fresh !== lastState) { lastState = fresh; await shot("lock"); await tap(".lock .l-note"); await shot("app"); continue; } }
    if (await has(".finder img")) { await tap(".shutter"); await shot("cam"); continue; }
    if (await has('.todo[aria-checked="false"]')) { await tap('.todo[aria-checked="false"]'); continue; }
    if (await has(".app-form")) { const pick = async s => tap(`.opt:text-is("${s}")`); if (await has(".chip") && !tries.form) { tries.form = 1; await pick("大学（4年制）"); for (let i = 0; i < 3; i++) await pick("県外"); await shot("far"); await run(8); await pick("県内（自宅から通学）"); await tap(".form .chip", 3); await pick("いいえ"); await shot("form"); await tap(".form .main"); await shot("sent"); continue; } }
    if (await has(".app-meet") && await has(".form .main")) { await tap('.opt:text-is("あり")', .3); await shot("sorry"); await run(2); await tap('.opt:text-is("なし")'); await tap(".form .main"); await shot("meet"); continue; }
    if (await has(".url") && !tries["web" + scene]) { tries["web" + scene] = 1; await tap(".url input"); await shot("search"); await tap(".row.hist", 3); await shot("results"); if (scene === 2) { await tap(".res"); await shot("city"); await tap(".lk"); for (let i = 0; i < 4; i++) await tap(".cp >> nth=" + i); await shot("need"); } else { await tap(".res"); await shot("page"); } continue; }
    if (await has(".picks.tall button.chip")) { await tap(".picks.tall button.chip", 3); await shot("memo"); continue; }
    if (await has(".go:not(:disabled)") && await has(".comp:not(.empty)") && await has(".picks button.chip")) { if (await has(".chip.add")) { await tap(".chip.add", 2); continue; } await shot("typed"); await tap(".go", 1); continue; }
    const chips = await p.locator(".picks button.chip").allInnerTexts(); if (chips.length) { let i = chips.findIndex(c => prefer.test(c)); if (i < 0) i = chips.findIndex(c => (tries[scene + c] ?? 0) < 1); if (i < 0) i = chips.length - 1; tries[scene + chips[i]] = (tries[scene + chips[i]] ?? 0) + 1; await tap(`.picks button.chip >> nth=${i}`, 2); await shot("type"); await run(3); continue; }
    await run(1);
  }
  await shot("after"); console.log(mode, "計", t, "秒", log.join(" / ")); console.log(await p.locator(".aft,.phone").innerText()); const ended = await has(".aft"); console.log("最後まで進んだ:", ended, " エラー:", errs); await b.close(); if (errs.length || !ended) process.exit(1);
})();
