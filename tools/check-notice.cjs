// 言葉を打っている途中で通知をひらき、閉じたあとに送れるかを確かめる。使い方: node tools/check-notice.cjs <mio|kounin>
// 先に python3 -m http.server 8123 を動かしておく。閉じ方は「閉じる」、外側を押す、「戻る」、通知ボタンをもう一度、の4通り
const { chromium } = require("playwright"), id = process.argv[2] || "kounin";
(async () => {
  const b = await chromium.launch(), ways = { "閉じる": ".sheet .ib", "外側": "outside", "戻る": "[aria-label=戻る]", "通知をもう一度": "again" }, bad = [];
  await Promise.all(Object.entries(ways).map(async ([name, how]) => {
    const p = await b.newPage({ viewport: { width: 390, height: 760 }, hasTouch: true }); p.on("pageerror", e => bad.push(name + " " + e.message));
    await p.goto(`http://localhost:8123/${id}/`); await p.locator(".ask").tap(); 
    for (let i = 0; i < 90 && !await p.locator(".picks button.chip").count(); i++) { const q = ".lock .l-note:not(.cap),.banner.on,.stop,.alarm button"; if (await p.locator(q).count()) await p.locator(q).first().tap({ timeout: 1500 }).catch(() => {}); await p.waitForTimeout(500); }
    await p.locator(".picks button.chip").last().tap(); await p.locator(".keysbar [aria-label=通知]").tap(); await p.waitForSelector(".sheet"); await p.waitForTimeout(2500); // 打ち終わるのは、通知をひらいているあいだ
    if (how === "outside") await p.touchscreen.tap(195, 690 - 100); else if (how === "again") { await p.evaluate(() => document.querySelector(".keysbar [aria-label=通知]").click()); await p.locator(".sheet .ib").tap(); } else if (name === "戻る") await p.evaluate(() => document.querySelector(".keysbar [aria-label=戻る]").click()); else await p.locator(how).first().tap();
    await p.waitForTimeout(300); const before = await p.locator(".msg.me").count(), off = await p.locator(".go").isDisabled(); if (!off) await p.locator(".go").tap(); await p.waitForTimeout(300); const sent = await p.locator(".msg.me").count() === before + 1;
    if (name === "閉じる" && sent) { // 送ったあと、通知をひらいているあいだに届いた言葉と返事の候補も、閉じたらすぐ見えるか
      const shown = () => p.locator(".msg,.picks button.chip").allInnerTexts(); await p.locator(".keysbar [aria-label=通知]").tap(); await p.waitForTimeout(20000); await p.locator(".sheet .ib").tap(); await p.waitForTimeout(150);
      const who = (await p.locator(".bar h1,.bar h2,.bar b").first().innerText()).trim(), a = await shown(), n = await p.locator(".msg").count(); await p.evaluate(() => document.querySelector(".keysbar [aria-label=戻る]").click()); await p.locator(".row", { hasText: who }).first().tap(); await p.waitForTimeout(150); const c = await shown(), ok = n > before + 1 && a.join() === c.join(); console.log(id, "ひらいているあいだの返事", ok ? "見える" : "見えない", n - before - 1 + "件"); if (!ok) { console.log(a.slice(-4), c.slice(-4)); bad.push("返事"); }
    }
    console.log(id, name, sent ? "送れた" : "送れない", off ? "（送信ボタンが押せない）" : ""); if (!sent) bad.push(name); await p.close();
  }));
  await b.close(); if (bad.length) { console.log("NG", bad.join(" / ")); process.exit(1); }
})();
