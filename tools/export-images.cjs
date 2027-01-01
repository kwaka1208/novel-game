// OGP画像とアイコンを、元のSVGから書き出す。使い方: node tools/export-images.cjs [mio|kounin]（名前を付けると、その作品の og.png だけを書き出す）
// Playwright と、書体（Shippori Mincho、Zen Kaku Gothic New）が入った環境で動かす。
const { chromium } = require("playwright"), { readFileSync, writeFileSync } = require("node:fs"), { join } = require("node:path");
const at = f => join(__dirname, "..", f);
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const shot = async (svg, w, h, square) => {
    await p.setViewportSize({ width: w, height: h });
    let s = readFileSync(at(svg), "utf8"); if (square) s = s.replace(' rx="14"', ""); // 角の丸みは端末側で付く
    await p.setContent(`<style>*{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>${s}`); await p.evaluate(() => document.fonts.ready);
    return p.screenshot({ omitBackground: true });
  };
  const one = process.argv[2];
  for (const id of ["mio", "kounin"]) if (!one || one === id) writeFileSync(at(`${id}/og.png`), await shot(`design/og-${id}.svg`, 1200, 630));
  if (one) return b.close();
  writeFileSync(at("og-top.png"), await shot("design/og-top.svg", 1200, 630));
  writeFileSync(at("og.png"), await shot("design/og.svg", 1200, 630));
  writeFileSync(at("daitaiki/og.png"), await shot("design/og-daitaiki.svg", 1200, 630));
  writeFileSync(at("apple-touch-icon.png"), await shot("favicon.svg", 180, 180, true));
  const sizes = [16, 32, 48], pngs = []; for (const n of sizes) pngs.push(await shot("favicon.svg", n, n));
  const head = Buffer.alloc(6 + 16 * sizes.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4); let off = head.length;
  sizes.forEach((n, i) => { const o = 6 + 16 * i; head[o] = head[o + 1] = n; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(pngs[i].length, o + 8); head.writeUInt32LE(off, o + 12); off += pngs[i].length; });
  writeFileSync(at("favicon.ico"), Buffer.concat([head, ...pngs])); await b.close();
})();
