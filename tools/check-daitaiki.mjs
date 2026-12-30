// 「代替機」の物語に食い違いがないかを確かめる。使い方: node tools/check-daitaiki.mjs
import { readFileSync as read, existsSync } from "node:fs";
import * as R from "../phone/rules.js";
const dir = new URL("../stories/daitaiki/", import.meta.url), story = JSON.parse(read(new URL("story.json", dir))), bad = [];
const ok = (c, t) => { if (!c) bad.push(t); };
const talk = Object.fromEntries(story.people.map(p => [p.id, p.talk.flatMap(t => R.parseTalk(read(new URL(`talk/${t}.txt`, dir), "utf8")))]));
for (const [id, ms] of Object.entries(talk)) ms.forEach((m, i) => ok(m.at > 0 && (!i || m.at >= ms[i - 1].at), `${id}: 日時の順が逆 ${R.dayOf(m.at)}`));
ok(talk.akari.filter(m => !m.me && m.at >= R.parseTime("2025-03-20 00:00")).length === 214, "灯の未読が214件でない");
ok(!talk.fumi.some(m => !m.me && m.at > R.parseTime("2025-03-17 00:00") && /わたる|航|孫/.test(m.text)), "3月17日より後のふみの言葉に、名前がある");
ok(![...story.rules.fumi.flatMap(r => r.say), ...story.fallback.fumi.flatMap(f => f.say), ...story.events.filter(e => e.who === "fumi").flatMap(e => e.say)].some(t => /わたる|航|孫/.test(t)), "ふみの返事に、名前がある");
// 見回りの夜は、ふみから何も届いていない日と一致する
const nights = story.visits.filter(v => v.rows[0][0].startsWith("22:")).map(v => { const [m, d] = v.date.match(/\d+/g); return `2025-${m.padStart(2, "0")}-${d.padStart(2, "0")}`; }).sort(), wrote = new Set(talk.fumi.filter(m => !m.me).map(m => R.dayOf(m.at))), silent = [];
for (let t = R.parseTime("2025-03-18 00:00"); t < R.parseTime("2025-12-26 00:00"); t += 864e5) if (!wrote.has(R.dayOf(t))) silent.push(R.dayOf(t));
ok(String(nights) === String(silent), `見回りの夜と返事のない夜が違う\n${nights}\n${silent}`);
for (const v of story.visits) { const [m, d] = v.date.match(/\d+/g).map(Number); ok(v.date.includes(R.WEEK[new Date(Date.UTC(2025, m - 1, d)).getUTCDay()] + "）"), "曜日が違う " + v.date); }
const ids = story.pages.map(p => p.id); for (const id of [...story.history.map(h => h[2]), ...story.pages.flatMap(p => p.body.flatMap(b => [...b.matchAll(/<<([\w-]+)\|/g)].map(m => m[1])))]) ok(ids.includes(id), "ページがない " + id);
for (const p of [...story.photos, ...Object.values(story.endings).flatMap(e => [...e.mails, ...(e.alt ?? []), ...(e.more?.mails ?? [])]).filter(m => m.photo).map(m => ({ src: m.photo }))]) ok(existsSync(new URL("photos/" + p.src, dir)), "写真がない " + p.src);
const sum = story.wallet.rows.filter(r => r[1] === "立花ふみ").length; ok(sum === 9, "送金が9回でない");
{ const row = JSON.parse(read(new URL("../stories/index.json", import.meta.url))).find(s => s.id === story.id), hidden = read(new URL("../daitaiki/index.html", import.meta.url)).includes("noindex"); ok(!row === hidden && (!row || row.claude && row.claude === story.claude), "トップページへの掲載、noindex、claude.ai版のURLがそろっていない"); }
// よくありそうな返事に、すれ違わない答えが返るか
const say = (who, text, flags = [], facts = []) => R.answer(story, { flags, used: [], name: "", fault: "" }, who, text, facts)?.id ?? null;
for (const [who, text, want, flags, facts] of [
  ["fumi", "まだ食べてないです", "notyet"], ["fumi", "食べたよ", "ate"], ["fumi", "ラーメン", "food"], ["fumi", "すみません、人違いだと思います", "other"], ["fumi", "大みそか、行きます", "go"], ["fumi", "行けないです", "cant"], ["fumi", "そばアレルギーなんだけど", "allergy"], ["fumi", "航さんは亡くなりました", "dead"],
  ["akari", "代替機として借りました", "borrowed"], ["akari", "本町のお店で借りました", "shop"], ["akari", "お兄ちゃんだよ", "pretend"], ["akari", "勝手に読んでごめんなさい", "read"], ["akari", "だれですか", "who"], ["akari", "おばあさんに、だれかが返事をしています", "tell"], ["akari", "はい", "final2", ["tell"]], ["akari", "", "final", [], ["after"]], ["akari", "", "card", [], ["card"]],
  ["akari", "書いていたのは修理店の店員さんでした", "kashi", ["final"]], ["akari", "おばあさんは最初から知っていたみたいです", "knows", ["final"]], ["akari", "おばあさんは知っていますか？", null, ["final"]], ["akari", "お金は使っていないし、詐欺ではないと思います", "notscam", ["final", "scam"]], ["akari", "毎月5000円受け取っています。詐欺かもしれません", "scam", ["final"]], ["akari", "大みそかに、そばを二人前ゆでるそうです", "soba", ["final"]], ["akari", "施設に入る署名が必要みたいです", "sign", ["final"]], ["akari", "電話はお返しします", "come", ["final"]], ["akari", "", "kashi", ["final"], ["order"]], ["akari", "", "scam", ["final"], ["money"]],
  ["shop", "おばあさんに返事を書いていたのは、あなたですか", "accuse"], ["shop", "本当のことを教えてください", "accuse2", ["k-deny"]], ["shop", "おばあさんは、はじめから知っていましたよ", "k-knows", ["confessed"]], ["shop", "信号は青だったそうです", "k-ao", ["confessed"]], ["shop", "妹さんに電話を返してください", "k-akari", ["confessed"]],
  ["fumi", "返事を書いていたのは航さんではなく、別の人です", "writer"], ["fumi", "柏木さんという人です", "t-kashi", ["fumi-told", "f-true"]], ["nonomura", "妹の灯さんに伝えます", "akari"],
  ["shop", "修理はいつ終わりますか", "repair"], ["shop", "前の人のデータが残っています", "init"], ["shop", "立花航さんを知っていますか", "watari"]
]) { const got = say(who, text, flags, facts); ok(got === want, `${who}「${text}」→ ${got}（${want} のはず）`); }
for (const [flags, to, want] of [[[], "shop", "1"], [["scam"], "shop", "2"], [["promise"], "shop", "3"], [["confessed", "k-knows"], "shop", "4"], [["a-kashi", "a-knows"], "shop", "5"], [["a-kashi", "k-knows"], "akari", "5"], [["a-kashi", "scam"], "shop", "5b"], [["fumi-other", "fumi-told", "f-true"], "shop", "6"], [["a-come"], "akari", "7"], [["scam", "a-clear"], "shop", "1"]]) { const got = R.endingOf({ flags }, to); ok(got === want, `結末 ${flags} → ${got}（${want} のはず）`); }
// 条件に使う印が、どこかで付くか
const list = [...story.events, ...Object.values(story.rules).flat(), ...story.pre, ...story.nagi.hints, ...Object.values(story.fallback).flat()], set = new Set(list.flatMap(x => x.set ?? []));
for (const x of list) for (const f of [...(x.when ?? []), ...(x.unless ?? [])]) ok(set.has(f) || /^(open|to):/.test(f), "付くことのない印 " + f);
if (bad.length) { console.error(bad.join("\n")); process.exit(1); } console.log("食い違いはありません");
