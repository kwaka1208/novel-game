// 「後任」の試作を最後まで通して動かす。使い方: node tools/play-kounin.cjs <yes|no|quit|tell|late> [幅] [高さ] [fast]
// yes は引き受けて登録まで、no は先輩を二度断る、quit は登録の途中でやめる、tell は登録の前に母に話す、late は登録したあとに母に話す
// fast を付けると、途中の画面の写しを撮らない。先に python3 -m http.server 8123 を動かしておく
const { chromium } = require("playwright");
const WANT = {
  yes: [/^やります|1回だけなら|続けます|^あるよ/], no: [/^ごめんなさい/], quit: [/^やります/, /やめておきます$|やめます$/], tell: [/^やります/, /学費のことなんだけど|^金曜までに|^先輩の代わり|^わからない/], late: [/^やります/, /学費のことなんだけど|^金曜までに|^先輩の代わり|^わからない/]
};
(async () => {
  const mode = process.argv[2] || "yes", shots = require("node:path").join(__dirname, "../dist/kounin-shots"); require("fs").mkdirSync(shots, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.argv[3] || 390), height: +(process.argv[4] || 760) } }), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  await p.clock.install(); await p.goto("http://localhost:8123/kounin/"); let t = 0, n = 0;
  const run = async s => { await p.clock.runFor(s * 1000); t += s; }, has = q => p.locator(q).count(), tap = async (q, w = 1) => { await p.locator(q).first().click({ timeout: 3000 }); await run(w); };
  const shot = async name => process.argv[5] !== "fast" && p.screenshot({ path: `${shots}/${mode}-${String(++n).padStart(2, "0")}-${name}.png` });
  await shot("intro"); await tap(".ask");
  const used = {}, scene = () => p.evaluate(() => JSON.parse(localStorage.getItem("novel:kounin:haru:v1"))?.scene);
  while (t < 1500 && !await has(".aft")) {
    if (await has(".off,.flash")) { await run(1); continue; }
    if (await has(".sheet .main")) { await shot("sheet"); await tap(".sheet .main"); continue; }
    const sc = await scene(), chips = await has(".picks button.chip") ? await p.locator(".picks button.chip").allInnerTexts() : [];
    if (await has(".go:not(:disabled)")) { await shot("typed"); await tap(".go", 2); continue; }
    if (await has(".finder img") && !used.cam) { used.cam = 1; await shot("cam"); await tap(".shutter"); continue; }
    if (await has(".app-form .main:disabled")) {
      if (mode === "quit" && await has(".idc")) { await shot("form"); await tap(".keysbar button"); continue; }
      if (mode === "tell" && await has(".idc") && await p.locator(".fld.put").count() === 1) { await shot("form"); await run(4); if (await has(".banner.on")) await tap(".banner.on"); continue; }
      await tap(".fld.put", 2); continue;
    }
    if (await has(".app-form .main:not(:disabled)")) { await shot("form"); await tap(".app-form .main"); continue; }
    if (chips.length) {
      const late = ["quit", "tell", "late"].includes(mode) && sc === "regist", want = WANT[mode][late ? 1 : 0];
      const link = await has(".msg .main") ? await p.locator(".msg .main").last().innerText() : "", kata = link && !used[link]; let i = chips.findIndex(c => want.test(c));
      if (kata && (i < 0 || mode === "quit")) { used[link] = 1; await shot("link"); await p.locator(".msg .main").last().click(); await run(1); continue; }
      if (i < 0) i = chips.findIndex(c => !used[sc + c]); if (i < 0) i = 0; used[sc + chips[i]] = 1; await tap(`.picks button.chip >> nth=${i}`, 2); continue;
    }
    if (await has(".banner.on")) { await shot("banner"); await tap(".banner.on"); await shot("app"); continue; }
    if (await has(".lock .l-note")) { await shot("lock"); await tap(".lock .l-note"); await shot("app"); continue; }
    if (await has(".msg .main")) { const l = await p.locator(".msg .main").last().innerText(); if (!used[l]) { used[l] = 1; await p.locator(".msg .main").last().click(); await run(1); continue; } }
    await run(1);
  }
  const ended = await has(".aft"); await shot("after"); console.log(mode, t, "秒", "最後まで進んだ:", !!ended, "エラー:", errs); console.log(await p.locator(".aft,.phone").innerText()); console.log(await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("novel:kounin:haru:v1")); return s.scene + " " + JSON.stringify(s.log); }));
  await b.close(); if (errs.length || !ended) process.exit(1);
})();
