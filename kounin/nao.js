// 「後任」のナオの電話。集める側に回された人の5日間。画面の部品は kounin.js にある。物語の全体は ../stories/kounin/STORY.md
// 12番の言葉は、ハルとして遊んだときに選んだもの（log）を使う。記録がないところは、用意した言葉（LINES）になる
// ここに書くのは、その席に座った人の考えと気持ちまで。人を誘ったり、おどしたり、だましたりするときにそのまま使える手順は書かない
import { TOWN as T0 } from "./scenes.js";
import { store } from "../phone/parts.js";
export const TOWN = { ...T0, "会社": [200, 110] };
export const EVENTS = [], MONEY = [[-10, "", 42310], [-3, "給与", 168400], [-1, "返済", -150000], [0, "スーパー", -864]], FORM = [], HIST = ["借金 肩代わり やめたい", "会社 昼だけ 副業"], DOCK = ["talk", "kata"];
export const BEGIN = { scene: "mon", day: 1, min: 1330, cap: 1330, place: "自宅", apps: ["web", "map", "list", "memo", "pay", "phone"] };
export const CONTACTS = [["police", "警察の相談", "#9110"], ["emergency", "緊急の通報", "110"]];
export const INTRO = {
  title: "後任　もう1台の電話",
  body: ["ナオは26歳。昼は事務の会社員をしている。友人の借金を引き受けて、まだ90万円が残っている。", "3か月前、「書類を運ぶ仕事」に応募して、1度だけ運んだ。そのあと、こう言われた。「あなたは人の話を聞ける。集める側に回れば、もう運ばなくていい」", "2月の月曜日、夜。電話を1台わたされた。前の担当者が、急に来られなくなったという。"],
  how: ["ハルの電話と、使い方は同じです。自分あてのメッセージも、この電話に届くようにしてあります。", "12番は、あなたがハルとして選んだ言葉を送ってきます。ハルが途中で降りていたときは、その先を、降りなかったハルが続けます。", "この電話では、ひとをだます側の言葉を送ることになります。つらくなったら、いつでも閉じてください。続きから始められます。", "出てくる人、会社、身分証はすべて作り物です。"],
  button: "月曜の夜から始める"
};
export const PEOPLE = {
  hq: { name: "本部", face: "本", color: "#3a3f45", app: "kata" }, haru: { name: "12番", face: "12", color: "#6d7f92", app: "kata" }, next: { name: "13番", face: "13", color: "#6d7f92", app: "kata" }, saeki: { name: "佐伯さん", face: "佐", color: "#a0785a" },
  police: { name: "警察の相談 #9110", face: "警", color: "#3c5f86", app: "phone" }, emergency: { name: "110番", face: "110", color: "#3c5f86", app: "phone" }
};
export const HISTORY = { saeki: [[1, "12:20", "saeki", "お昼、先に行ってるね"], [1, "12:22", "me", "すぐ行きます"]], hq: [], haru: [], next: [], police: [], emergency: [] };
export const PAGES = [
  { id: "self", match: "死|消えたい", care: "これはゲームの中の検索です。もし、いまつらいのがあなた自身なら、身近な人や、お住まいの地域の相談窓口に、そのことを話してみてください。" },
  { id: "debt", match: "借金|返済|肩代わり|返せない|90万", look: "town", site: "みどり野市 くらしの相談", url: "みどり野市 › お金のこと", title: "借金は、整理する方法があります", desc: "返す額を減らしたり、止めたりする手続きの相談。", body: ["返せなくなった借金は、法律の手続きで、減らしたり、分けて返したりできることがあります。相談は無料の窓口から始められます。", "「返済の代わりに仕事をしてほしい」と言われたときは、引き受ける前にご相談ください。", "もう引き受けてしまったときの相談は、警察の #9110 でも受けています。"] },
  { id: "recruit", match: "紹介|集める|勧誘|罪|捕ま|逮捕|自首|警察|9110|やめたい|やめられ|闇バイト|キノシタ|脅|おど", look: "town", site: "みどり野市 くらしの相談", url: "みどり野市 › 仕事のトラブル › 人を紹介してしまったとき", title: "紹介しただけでも、罪になることがあります", desc: "それでも、いまから引き返せます。", body: ["危ない仕事に人を紹介しただけでも、罪に問われることがあります。自分は運んでいない、という理由では済みません。", "それでも、いま話せば、次の人が向かう前に止められることがあります。自分が身分証を渡してしまっていても、家族のことでおどされていても、相談できます。", { call: "police", text: "#9110 に電話する" }] },
  { id: "news1", from: 5, match: "ニュース|つつじ台|320|詐欺|だまし", look: "town", site: "みどり野新聞", url: "みどり野新聞 › 地域", title: "78歳女性、320万円だまし取られる　つつじ台", desc: "4日午後、自宅を訪れた若い人に現金を手渡した。", body: ["みどり野市つつじ台に住む78歳の女性が4日午後、自宅を訪れた若い人に、現金320万円入りの封筒を渡した。", "女性は「寒い中を来てくれて、ていねいな人だった。お茶をすすめたけれど、飲まずに帰ってしまった」と話している。"] }
];
// 前の担当者のメモ。読んだ人がまねできる台本にはせず、どこが人を動かしていたのかは、終わったあとに説明する
export const MEMO = ["返事は早く。", "まず褒める。", "困っていることを聞く。", "会社のことは「あとで」。", "迷っていたら、「無理しなくて大丈夫ですよ」。", "最初の5,000円は、ちゃんと払う。"], SIGN = "前のキノシタ";
export const roster = S => {
  const f = S.flags, weak = f.weak ?? [], rows = [];
  if (f.full) rows.push({ no: 1, left: 0, off: true, f: [] }, { no: 2, left: 0, off: true, f: [] }, { no: 3, name: "ナオ", left: f.nao0 ? 0 : 1, off: f.nao0, hot: !f.nao0, f: [["生まれた日", "2000年7月19日"], ["弱いところ", "借金。人に頼れない"], ["受け取ったもの", "社員証、実家の住所"], ["使い方", "話を聞ける。集める側"]] }, { no: 4, left: 0, off: true, f: [] }, { no: 5, left: 0, off: true, f: [] }, { no: 6, left: 0, off: true, f: [["使い方", "前のキノシタ"]] }, { no: 7, left: 0, off: true, f: [] });
  rows.push({ no: 8, name: "拓海", left: 0, off: true, f: [["弱いところ", "家族"], ["使い方", "後輩を1人、連れてきた"]] }, { no: 9, left: 0, off: true, f: [] }, { no: 10, left: 0, off: true, f: [] }, { no: 11, left: 0, off: true, f: [] });
  if (f.twelve) rows.push({ no: 12, name: "ハル", left: f.gone12 ? 0 : 1, off: f.gone12, f: [["紹介", "8番"], ["弱いところ", weak.join("、") || "（空欄）"], ["受け取ったもの", f.card ? "学生証、実家の住所、母親の名前" : "（まだ）"], ...(f.paid ? [["経費", "5,000円"]] : []), ...(f.unpaid ? [["約束の3万円", "払わない"]] : []), ...(f.alone ? [["メモ", "1人暮らし。まだある"]] : [])] });
  if (f.thirteen) rows.push({ no: 13, name: f.met13 ? "" : "（まだ）", left: 1, f: f.met13 ? [["紹介", "11番"], ["弱いところ", "（空欄）"]] : [] });
  return rows;
};

const c = (id, text, more) => ({ id, text, ...more });
const WATCH = { out: [[80, 470], [200, 470], [200, 390]], turn: [[200, 390], [200, 470], [320, 470], [320, 390]], hand: [[320, 390], [200, 390]], sta: [[80, 470], [80, 250], [200, 250]], home: [[200, 250], [80, 250], [80, 470]], car: [[200, 250], [320, 250], [320, 330]] };
const CARD = { img: "card.svg", alt: "ハルの学生証。写真のハルは、少し笑っている。" }, QUEUE = { img: "queue.svg", alt: "夕方の駅前。甘味の店「まめ福」の前に、7人が並んでいる。" }, GATE = { img: "home.svg", alt: "夜に撮られた、ハルの実家の玄関。表札に「柚木」。明かりの下に、自転車が止まっている。" }, MINE = { img: "staff.svg", alt: "ナオの社員証。まっすぐ前を見ている。" };

// 12番の言葉と、ナオの返事。返事の先頭に ! があるものは、ほんとうのこと。本部に取り消される
const R = {
  time1: ["平日は4時まで授業です", "わかりました。必ず夕方以降にします。学業優先で大丈夫です。", "学校があるのに、すみません。夕方以降にしますね。"],
  time2: ["課題があるので、夕方からだと助かります", "わかりました。必ず夕方以降にします。学業優先で大丈夫です。", "課題があるのに、すみません。夕方以降にしますね。"],
  sew: ["服飾です。縫うほうです", "すてきですね。手に技術がある方は信頼できます。", "縫うほう、いいですね。わたしは、ボタンもつけられません。"],
  nosy: ["それって、お仕事に関係ありますか？", "すみません、余計でしたね。緊張されていないかなと思って。", "関係ないですね。ごめんなさい。"],
  fee: ["学費の残りが払えてなくて", "それは落ち着かないですよね。間に合うように考えますね。", "!学校に、待ってもらえるか聞いてみてください。"],
  mother: ["母に頼りたくなくて", "お母さま思いなんですね。その気持ち、よくわかります。", "!お母さんに、話したほうがいいです。"],
  vague: ["まあ、いろいろあって", "そうですよね。話せるときで大丈夫です。", "!無理に、引き受けなくていいです。"],
  k_high: ["荷物を運ぶだけで、どうして3万円なんですか？", "急ぎで、時間の決まったお荷物なんです。", "!わたしも、なぜかは知らないんです。"],
  k_post: ["宅配便じゃ、だめなんですか？", "直接お渡しすることを、先方が大切にされているんです。", "!宅配便でいいと、わたしも思います。"],
  k_firm: ["なんていう会社ですか？", "くわしくは、ご登録のあとにお話しできます。", "!会社の名前を、わたしも聞いていません。"],
  k_in: ["荷物の中身は、何ですか？", "お客さまの大切な書類です。", "!中身は、わたしも見たことがありません。"],
  k_taku: ["拓海先輩は、どうして来られなくなったんですか？", "ご家庭のご事情と、うかがっています。", "!拓海さんと、連絡がつかないそうです。"],
  k_meet: ["一度、会ってお話しできますか？", "すみません。やり取りは、文字でお願いしています。", "!会ったら、やめたほうがいいと言ってしまいそうです。"],
  plain: ["このままのメッセージじゃ、だめですか？", "ハルさんの情報を守るためなんです。", "皆さんに、お願いしているんです。"],
  a_gone: ["どうして、メッセージが24時間で消えるんですか？", "お客さまの情報を、残さないためです。", "!消えると、困る人がいなくなるからだと思います。"],
  a_rec: ["昨日は、記録が残るほうが安心って言ってましたよね？", "言葉が足りませんでした。個人情報のある方だけ、移っていただいています。", "!そうですね。おかしいですよね。"],
  f_id: ["運ぶだけなのに、身分証が要るんですか？", "大切なお荷物をお預けするので、皆さんにお願いしています。", "!送らないほうがいいです。わたしは、送ってしまいました。"],
  use: ["実家の住所は、何に使うんですか？", "急な体調不良などのときのためです。使うことは、まずありません。", "!やめられなくなります。"],
  f_deal: ["契約書みたいなものは、ないんですか？", "1回ごとのお仕事なので、ご登録が契約の代わりになります。", "!わたしも、もらっていません。"],
  f_del: ["送った身分証は、あとで消してもらえますか？", "お仕事が終わりましたら、こちらで消します。", "!消してもらえた人を、わたしは知りません。"],
  f_firm: ["登録したら、会社の名前を教えてもらえますか？", "はい。明日、現地でご説明しますね。", "!教えられる名前が、ないんです。"],
  w_suit: ["荷物を運ぶのに、スーツなんですか？", "お客さまにお会いするので、身だしなみとしてお願いしています。", "!わたしのときも、そうでした。"],
  n_firm: ["会社の名前を、教えてもらえますか？", "ご不安にさせてしまいましたね。明日、現地でお話しします。", "!わかりません。わからないまま、ここにいます。"],
  n_firm2: ["行く前に、知りたいんです", "今夜は担当の者が帰ってしまって、正確にお答えできないんです。", "!知らないまま行かないでください。"],
  n_high: ["友だちが、3万円は高すぎるって言っています", "お友だちは、このお仕事をご存じないので。", "!お友だちの言うとおりです。"],
  n_tax: ["給料明細は、もらえますか？", "はい。お支払いのあとに、お送りします。", "!もらったことが、ないです。"],
  where: ["会社じゃないんですか？", "お客さまのご自宅です。こちらからうかがっています。", "!帰っていいです。"],
  t_why: ["どうして、急に変わったんですか？", "先方のご都合です。よくあることなので、ご安心ください。", "!いま聞いたばかりで、わたしも知りません。"],
  t_take: ["届けるんじゃなくて、受け取るんですか？", "はい。先に受け取って、それを届けていただきます。", "!話が変わっていますよね。"],
  which: ["会社の名前は、なんて言えばいいですか？", "「会社の者です」だけで、伝わります。", "!言える名前が、ないんです。"],
  d_lie: ["わたし、会社の人じゃないですけど、いいんですか？", "お仕事をお願いしているので、同じことです。", "!よくないです。"],
  d_high: ["書類を受け取るだけで、3万円なんですか？", "それだけ、大切な書類ということです。", "!おかしいと思ったら、帰ってください。"],
  d_call: ["この家の人に、先に電話で確かめてもいいですか？", "お電話はしないでください。こちらから、連絡してありますので。", "!してください。"],
  t_son: ["「息子をよろしく」と手紙にありました。だれのことですか？", "ごあいさつのようなものだと思います。", "!息子さんは、何も知らないと思います。"],
  t_tea: ["お茶代の千円、もらってよかったんですか？", "お気持ちですから、受け取ってください。", "大切に、とっておいてください。"],
  t_firm: ["会社の名前、教えてくれるはずでしたよね？", "そうでしたね。あらためて、書面でお送りします。", "!ごめんなさい。ありません。"],
  kind: ["優しい人でした。1人で暮らしてるみたいで、お茶まですすめてくれて", "そうでしたか。教えてくださって、ありがとうございます。", "!そのことは、だれにも言わないでください。"],
  plain2: ["ふつうの人でした", "緊張しましたよね。おつかれさまでした。", "それだけで、十分です。"],
  nosay: ["そういうことは、言いたくないです", "すみません。今のは、忘れてください。", "言わなくていいです。"],
  care: ["キノシタさんも、寒いので気をつけてください", "ありがとうございます。", "そんなこと、久しぶりに言われました。"],
  pay2: ["3万円、今日ですよね？", "振り込み、確認中です。もう少しだけ、お待ちください。", "!待っても、届きません。"],
  f_what: ["確認って、だれが何を確認してるんですか？", "わたしも、くわしくは聞いていないんです。", "!だれも、確認していません。"],
  news1: ["昨日の家が、ニュースに出ています", "つつじ台は、広いですから。別のお宅のことだと思います。", "!わたしも読みました。同じ家です。"],
  n_env: ["あの封筒、お金だったんですか？", "ハルさんは、受け取っただけです。", "!320万円です。"],
  n_son: ["「息子」って、だれのことだったんですか？", "知らないほうがいいと思います。", "!うその電話だったんです。"],
  n_cop: ["警察に話したほうが、いいですか？", "だれにも言わないのが、いちばんです。", "!話してください。いますぐ。"],
  you: ["キノシタさんも、言わされてるんですか？", "どうして、そう思うんですか。", "!はい。"],
  s_what: ["電気が消えてからって、何をするんですか？", "着いたら、聞いてください。", "!行かないでください。"],
  s_pay: ["これが終わったら、3万円もらえるんですか？", "そう聞いています。", "!もらえません。わたしも、そうでした。"],
  s_no: ["行かなかったら、どうなりますか？", "写真、見ましたよね。", "!警察に電話してください。守ってもらえます。"],
  wrote: ["1人で暮らしてるって、わたしが書いたからですか", "時間どおりに、お願いします。", "!ちがいます。集めたのは、わたしです。"],
  same: ["おとといの、あの人の家です", "時間どおりに、お願いします。", "!同じ家です。だから、行かないでください。"]
};
const TEST = { test: "試してるんですか？", who: "だれですか？", w_why: "どうして、急にそんなこと言うんですか？" };
// 記録がないときに使う12番
const LINES = ["time1", "sew", "fee", "k_high", "k_firm", "k_in", "plain", "a_gone", "f_id", "use", "w_suit", "n_firm", "n_high", "where", "which", "d_call", "kind", "t_son", "care", "news1", "n_env", "you", "s_what", "s_no", "wrote", "w_why"];
const DAYS = { hello: ["time1", "time2", "sew", "nosy", "fee", "mother", "vague"], ask: ["k_high", "k_post", "k_firm", "k_in", "k_taku", "k_meet"], reg: ["plain", "a_gone", "a_rec", "f_id", "use", "f_deal", "f_del", "f_firm", "w_suit"], night: ["n_firm", "n_firm2", "n_high", "n_tax"], way: ["where", "t_why", "t_take", "which", "d_lie", "d_high", "d_call"], tea: ["t_son", "t_tea", "t_firm"], fri: ["news1", "n_env", "n_son", "n_cop", "you"], sat: ["s_what", "s_pay", "s_no"] };
// ハルの記録から、その場面で12番が書いたことを順に取り出す。ひとつもなければ、用意した言葉を使う
function record() {
  const r = store("novel:kounin:haru:v1"), log = (r?.log ?? []).map(l => l.id), end = r?.over ? r.end : null, got = ids => { const a = log.filter((x, i) => ids.includes(x) && log.indexOf(x) === i); return a.length ? a : LINES.filter(x => ids.includes(x)); };
  return { end, got };
}
const H = S => (S.haru ??= (() => { const r = record(), o = { end: r.end }; for (const [k, v] of Object.entries(DAYS)) o[k] = r.got(v); o.trait = r.got(["kind", "nosay", "plain2"]).at(-1); o.care = r.got(["care", "pay1"])[0]; o.test = r.got(["test", "who", "w_why"])[0]; return o; })());

// 本部とのやり取り。本部は、句点も呼びかけも使わない
const hq = (g, ...l) => g.talk("hq", l.map((x, i) => Array.isArray(x) ? x : [i ? 3 : 0, x]));
// 本部に聞いてみること。a は返ってくる言葉。聞きたいだけ聞いてから、ends のどれかで先へ進む。一度に並べる質問は3つまで
const q = (id, text, ...a) => ({ c: c(id, text), a: a.map((t, i) => Array.isArray(t) ? t : [i ? 3 : 5, t]) });
async function ask(g, qs, ends, nudge = "返事") {
  const left = [...qs]; for (;;) { const got = await g.reply("hq", [...left.slice(0, 3).map(x => x.c), ...ends], 60, [() => hq(g, nudge)]), x = left.find(y => y.c.id === got); if (!x) return got; left.splice(left.indexOf(x), 1); await g.talk("hq", x.a); }
}
// こちらから書きはじめるとき。会話を見ていなければ、知らせを出す
const todo = (g, id = "haru") => { if (!g.viewing(id)) g.notify({ key: "go" + id, app: "kata", title: PEOPLE[id].name, text: "返事を書く", to: { k: "thread", id } }); };
const write = (g, cs, nudges = []) => { todo(g); return g.reply("haru", cs, 30, [...nudges, () => todo(g), () => todo(g)]); };
const SCOLD = [["消した", "聞かれたことに 答えなくていい"], ["また消した", "3番は 運ぶほうが いい？"], ["次に書いたら", "3番の家に 人が行く"]];
async function undone(g) { const { S } = g; S.flags.honest = (S.flags.honest ?? 0) + 1; await g.wait(2.5); g.undo("haru"); await g.wait(1); await hq(g, ...(SCOLD[S.flags.honest - 1] ?? ["消した"])); await g.until(() => g.viewing("hq"), 7); await g.wait(2.5); }
// 12番のひとことに、返事を選ぶ。ほんとうのことを書くと、読まれる前に取り消されて、書き直しになる
async function turn(g, id) {
  const [line, ...opts] = R[id]; await g.talk("haru", [[4, line]]); const cs = opts.map((t, i) => c(`n:${id}:${i}`, t.replace(/^!/, ""), { real: t[0] === "!" }));
  const got = await g.reply("haru", cs, 50, [() => hq(g, "返事は 早く")]); if (!cs.find(x => x.id === got).real) return;
  await undone(g); await write(g, cs.filter(x => !x.real), [() => hq(g, "早く")]);
}
const openList = (g, text) => g.notify({ key: "list", app: "list", title: "名簿", text, to: { k: "list" } });
async function seeList(g, text) { g.S.done.list = false; openList(g, text); await g.need(() => g.S.done.list && g.seeing("list"), 25, [() => openList(g, text), () => openList(g, text)]); await g.wait(6); }
const mark = (S, id) => { S.flags["seen:" + id] = true; }, leave = (S, id) => { S.exits = [id]; };
const TEL = ["call:police", "call:emergency"], telNote = (g, text = "夜と休みの日の相談は 110") => g.notify({ key: "tel", app: "phone", title: "電話", text, to: { k: "phone" } });
const headline = async (g, text, body) => { g.S.headline = [text, ...body]; g.S.web = { q: "", page: "now" }; const n = () => g.notify({ key: "news", app: "web", title: "みどり野新聞", text, to: { k: "web" } }); n(); await g.until(() => g.seeing("web"), 16); if (g.seeing("web")) await g.wait(9); };
// 地図の上で、12番の点が動くのを見る
const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; }, look = (g, text) => { g.S.watch = ["12番", text]; g.notify({ key: "trip", app: "map", title: "地図　12番", text, to: { k: "map" } }); };
async function watch(g, to, path, dep, arr, secs) { const { S } = g; g.depart(to, path, dep, arr, ""); look(g, to + "へ向かっている"); await g.until(() => g.seeing("map"), 8); g.at(dep, arr, (toMin(arr) - toMin(dep)) / secs); await g.wait(secs); S.min = S.cap = toMin(arr); S.trip.done = true; look(g, to + "に着いた"); await g.wait(2); }
const unwatch = g => { g.S.watch = g.S.trip = null; g.S.notes = g.S.notes.filter(n => n.key !== "trip"); g.render(); };
// 地図のボタンで、自分で動く。押されるまで待つ
async function move(g, id, label) { const a = [c(id, "", { label })], re = () => g.notify({ key: "act", app: "map", title: g.S.place, text: label, to: { k: "map" } }); g.act(a); await g.need(() => g.S.done[id], 30, [re, re, re]); g.act([]); }
// 電話を伏せて、考える
const ponder = (g, text, where, time, secs = 7) => { g.think(text); return g.facedown(where, time, secs); };

export const scenes = {
  // 月曜の夜。電話を渡された
  mon: async g => {
    const { S } = g; mark(S, "mon"); H(S); g.at("22:10", "22:20"); g.lock(); await g.wait(2);
    await hq(g, "前のキノシタは もう来ない", "名前は そのまま使って", "引き継ぎを 読んで"); await g.until(() => g.viewing("hq"), 10); await g.wait(2); const memo = () => g.notify({ key: "memo", app: "memo", title: "引き継ぎ", text: "前のキノシタが書いたもの", to: { k: "memo" } }); S.done.memo = false; memo(); await g.need(() => S.done.memo, 25, [memo, memo]); await g.wait(8);
    await hq(g, "3番の 仕事は 人を集めること", "今週 1人", "できたら 残りを減らす");
    const r = await ask(g, [q("m_who", "前の人は、どうしたんですか", "気にしなくていい"), q("m_left", "残りって、借金のことですよね", "そう思ってていい"), q("m_what", "集めた人は、何をするんですか", "運ぶだけ", "3番も やったでしょ"), q("m_name", "どうして、キノシタと名乗るんですか", "名前は 替えがきく"), q("m_num", "わたしは、3番なんですか", "名前で呼ぶと 情がうつる"), q("m_hq", "本部って、どこの会社ですか", "聞かない人のほうが 長くいられる")], [c("m_ok", "わかりました"), c("m_no", "やっぱり、できません")], "読んだ？");
    if (r === "m_no") { await hq(g, [6, "いいよ"], [4, "かわりに もう一回 運んで"]); if (await g.reply("hq", [c("m_ok2", "……やっぱり、集めるほうをやります"), c("m_no2", "どちらも、できません")]) === "m_no2") { leave(S, "mon"); return "corner"; } }
    await hq(g, [4, "明日 8番が 1人 連れてくる"]); await g.wait(6); g.shut("hq"); return "tue";
  },
  // 火曜。12番が来る
  tue: async g => {
    const { S } = g, h = H(S); S.flags.twelve = true; g.think("会社の机の下で、渡された電話が鳴った。だれかが、もう連れてこられたらしい。"); await g.sleep(2, "15:02", "15:09", "会社"); await hq(g, "8番が 代わりを 連れてきた", "12番"); await seeList(g, "12番が追加されました");
    await hq(g, "あいさつして"); await ask(g, [q("t_8", "8番の人は、もう来ないんですか", "来ない", "代わりを 出したら 抜けられると 8番は 思ってた", "そんな 決まりは ない"), q("t_know", "12番の人は、何の仕事か知ってるんですか", "知らない", "知ってたら 来ない")], [c("t_go", "あいさつします")]); g.shut("hq");
    await write(g, [c("h1", "はじめまして。拓海さんからご紹介いただいた、キノシタと申します。"), c("h2", "はじめまして。キノシタです。急なお願いを受けてくださって、ありがとうございます。")]); await g.wait(2);
    for (const [ids, lead] of [[["time1", "time2"], "学校の時間を、先にうかがってもいいですか。"], [["sew", "nosy"], "何を学ばれているんですか？"], [["fee", "mother", "vague"], "お仕事は、急ぎで探されていたんですか？"]]) { await write(g, [c("lead:" + ids[0], lead)]); await turn(g, h.hello.find(x => ids.includes(x)) ?? ids[0]); }
    S.flags.weak = [h.hello.includes("fee") ? "学費" : null, h.hello.includes("mother") ? "母親" : null].filter(Boolean); const has = S.flags.weak.length > 0; await hq(g, ...(has ? ["いまの 書いておく"] : ["弱い所 まだ聞けてない"])); if (has) await seeList(g, "12番　弱いところ：" + S.flags.weak.join("、"));
    await ask(g, [q("t_weak", has ? "弱いところって、何に使うんですか" : "弱いところを聞いて、どうするんですか", "やめたいと 言ったとき 使う", "3番のも 書いてある")], [c("t_see", "……わかりました")]); g.shut("hq"); todo(g);
    for (const id of h.ask.slice(0, 3)) await turn(g, id);
    await write(g, [c("photo0", "今日は、駅前の行列の写真を1枚、お願いします。5,000円お支払いします。")]); await g.wait(3); g.shut("haru");
    g.think("12番は、写真を撮りに駅前へ寄るはずだ。わたしは、自分の仕事に戻る。"); await g.sleep(2, "16:38", "16:46", "会社"); g.say("haru", null, "haru", QUEUE); await g.reply("haru", [c("nice", "きれいに撮れていますね。寒いので、あたたかくして帰ってください。"), c("nice2", "受け取りました。今日はこれで終わりです。ありがとうございます。")]); await g.wait(2); g.shut("haru");
    await hq(g, "写真は 捨てていい", "5,000円は 夜に 送る"); await ask(g, [q("why5", "写真、使わないんですか", "払う人だと 思わせる お金", "3番のときも そうした")], [c("ok5", "わかりました")]); S.flags.paid = true; await seeList(g, "12番　経費 5,000円"); g.shut("hq");
    g.think("部屋に帰ってきた。12番は、ていねいに返事をくれる人だった。"); await g.sleep(2, "21:30", "21:38", "自宅"); await hq(g, "12番 信じた？"); await g.reply("hq", [c("b1", "はい。信じたと思います"), c("b2", "ふつうの、いい人です")]); await hq(g, [5, "いい人は 断らない"]); await g.wait(8); g.shut("hq"); return "wed";
  },
  // 水曜。身分証が届く
  wed: async g => {
    const { S } = g, h = H(S); mark(S, "wed"); g.think("昼休み。会社では、だれもこの電話のことを知らない。"); await g.sleep(3, "12:18", "12:30", "会社"); await g.talk("saeki", [[0, "最近、顔色いいね。なんかいいことあった？"]]); const a = await g.reply("saeki", [c("sa1", "そうですか？"), c("sa2", "あんまり、寝てないです")]); await g.talk("saeki", [[4, a === "sa1" ? "うん。前は、ずっと下向いてたから" : "え、逆か。ごめん。無理しないでね"]]); await g.wait(4); g.shut("saeki");
    await hq(g, "12番に 登録させて", "身分証と 実家"); await ask(g, [q("w_why", "運ぶだけなのに、身分証が要るんですか", "やめたいと 言わせないため", "3番も 出したでしょ"), q("w_app", "どうして、消えるアプリを使うんですか", "残ると 困るから")], [c("w_go", "送ってもらいます")]); g.shut("hq");
    await write(g, [c("reg", "明日の前に、ご登録をお願いしています。2分ほどで終わります。")]); for (const id of h.reg.filter(x => x !== "w_suit").slice(0, 3)) await turn(g, id);
    await g.wait(4); await g.hesitate("haru", 5); await g.wait(4); await g.hesitate("haru", 4); g.at("12:44", "12:52"); await g.wait(2); await hq(g, "12番 書いては 消してる", "迷ってるときの ひとこと 送って"); await write(g, [c("easy", "無理しなくて大丈夫ですよ。")]); await g.wait(8); g.say("haru", null, "haru", CARD); S.flags.card = true; await g.until(() => g.viewing("haru"), 14); await g.wait(5); if (h.reg.includes("w_suit")) await turn(g, "w_suit"); g.shut("haru");
    const keep = S.flags.weak.length ? S.flags.weak.join("と ") : "学費"; await hq(g, "12番の 弱い所は"); const w = await g.reply("hq", [c("w_mom", "母親"), c("w_fee", "学費"), c("w_no", "まだわかりません")]); await hq(g, [4, w === "w_no" ? "もう 書いてある" : "書いた"], [3, w === "w_no" ? keep : "3番は 人の話を 聞ける"]); S.flags.weak = [...new Set([...S.flags.weak, ...(w === "w_mom" ? ["母親"] : w === "w_fee" ? ["学費"] : [S.flags.weak.length ? null : keep])])].filter(Boolean); await seeList(g, "12番　学生証、実家の住所"); g.shut("hq");
    g.think("夜。12番は明日、荷物を受け取りに行く。その前に、聞きたいことがあるらしい。"); await g.sleep(3, "22:31", "22:38", "自宅"); for (const id of h.night.slice(0, 2)) await turn(g, id); await write(g, [c("sleepy", "今日は早めに休んでくださいね。"), c("sleepy2", "おやすみなさい。")]); await g.wait(5); g.shut("haru"); return "thu";
  },
  // 木曜。地図の上の点
  thu: async g => {
    const { S } = g, h = H(S); mark(S, "thu"); g.think("午後の仕事中。12番は学校を休んで、もう家を出たころだ。"); await g.sleep(4, "14:08", "14:10", "会社"); await hq(g, "地図に 12番が 出てる", "見てるだけでいい"); await ask(g, [q("th_if", "12番に何かあったら、どうすればいいですか", "どうもしない", "捕まったら 次"), q("th_what", "12番は、何を受け取るんですか", "3番は 知らなくていい")], [c("th_ok", "見ています")]); g.shut("hq");
    await watch(g, "中央駅", WATCH.out, "14:10", "14:36", 7); await hq(g, "行き先 変わった", "つつじ台"); await ask(g, [q("th_turn", "最初から、つつじ台だったんじゃないですか", "先に言うと 来ない")], [c("th_tell", "12番に伝えます")]); g.shut("hq");
    await write(g, [c("turn0", "予定が変わりました。行き先は「つつじ台」になります。")]); const early = ["where", "t_why", "t_take"]; for (const id of h.way.filter(x => early.includes(x)).slice(0, 2)) await turn(g, id); g.shut("haru");
    await watch(g, "つつじ台", WATCH.turn, "14:38", "15:04", 7); g.at("15:05", "15:12"); for (const id of h.way.filter(x => !early.includes(x)).slice(0, 2)) await turn(g, id);
    look(g, "家の前で、止まっている"); await g.wait(5); await g.hesitate("haru", 5); await g.wait(3); await g.hesitate("haru", 5); await g.wait(2);
    await hq(g, "12番 家の前で 止まってる", "書いては 消してる", "何か 送って"); const d = await write(g, [c("door1", "無理しなくて大丈夫ですよ。"), c("door2", "先方がお待ちです。"), c("door3", "帰っていいです。")]); if (d === "door3") await undone(g); g.shut("haru"); await g.wait(4);
    await ponder(g, d === "door3" ? "帰っていいと書いた。でも、読まれる前に消された。12番の点は、家の中に入っていった。" : "12番の点が、家の中に入っていった。止めようと思えば、止められた。", "会社　会議中", "15:33", 9);
    await hq(g, "済んだ"); await g.until(() => g.viewing("hq"), 8); await watch(g, "中央駅", WATCH.hand, "15:40", "15:58", 6); unwatch(g); return "count";
  },
  // 木曜の夕方。320
  count: async g => {
    const { S } = g, h = H(S); g.think("定時まで、あと1時間。12番は、中央駅で封筒を渡したらしい。"); await g.sleep(4, "16:08", "16:16", "会社"); await hq(g, "受け取った", "320");
    await ask(g, [q("t320", "320って、何ですか", [6, "万"]), q("tpay", "12番の3万円は、いつ払いますか", [6, "12番には 払わない"], [4, "次を やらせるとき 払うと言う"]), q("tmine", "わたしの残りは、減りましたか", [7, "1"], [3, "変わってない"]), q("twho", "あのお金は、だれのものだったんですか", [7, "3番が 考えることじゃない"])], [c("tend", "わかりました")]); if (!S.done.tpay) await hq(g, [4, "12番の 3万円は 払わない"]); S.flags.unpaid = true; await seeList(g, "12番　約束の3万円：払わない");
    await hq(g, "どんな家だったか 12番に 聞いて"); g.at("16:22", "16:40"); await write(g, [c("how", "おつかれさまでした。どんな方でしたか？")]); await turn(g, h.trait); for (const id of h.tea.slice(0, 2)) await turn(g, id); if (h.care === "care") await turn(g, "care");
    await g.talk("haru", [[4, "3万円は、いつもらえますか？"]]); const r = await g.reply("haru", [c("lie3", "いま、振り込みの確認中です。明日には届くと思います。"), c("true3", "払われないと思います。わたしも、そうでした。")], 50, [() => hq(g, "待たせるな")]);
    if (r === "true3") { await g.wait(3); S.th.haru.msgs.at(-1).read = true; g.render(); await g.wait(1.5); S.flags.told = true; g.undo("haru"); await hq(g, [2, "消した"], [5, "でも 12番に 読まれた"], [5, "3番"], [4, "覚えておく"]); await g.until(() => g.viewing("hq"), 10); await g.wait(3); } g.shut("haru");
    g.think("帰りの電車で、320万円のことを考えていた。借金の3倍より、多い。"); await g.sleep(4, "19:10", "19:20", "自宅"); S.flags.alone = h.trait === "kind";
    if (S.flags.alone) { await hq(g, "12番の話", "名簿に 写して"); const w = await ask(g, [q("cp_why", "お茶の話なんて、何に使うんですか", "あの家は まだある")], [c("copy", "写しました"), c("nocopy", "ただの世間話です")]); await hq(g, [5, w === "copy" ? "見えてる" : "もう 書いてある"], [3, w === "copy" ? "いい仕事" : "やり取りは 全部 読んでる"]); await seeList(g, "12番　メモが追加されました"); }
    else { await hq(g, "12番 家のこと 話さなかった", "まあいい"); await ask(g, [q("cp_why", "どうして、家のことを聞くんですか", "あの家は まだある")], [c("cp_ok", "……そうですか")]); } await g.wait(5); g.shut("hq"); return "fri";
  },
  // 金曜。確認中と、送れ
  fri: async g => {
    const { S } = g, h = H(S); mark(S, "fri"); g.think("昼休み。12番は、まだ3万円を待っている。"); await g.sleep(5, "12:26", "12:34", "会社"); await turn(g, "pay2"); if (!S.flags.told) await turn(g, "f_what"); g.shut("haru"); await hq(g, [3, "それでいい"]); await ask(g, [q("f_long", "いつまで、確認中と言えばいいんですか", "いらなくなるまで")], [c("f_ok", "わかりました")]); g.shut("hq");
    g.think("午後。会社の人たちが、つつじ台のニュースの話をしていた。"); await g.sleep(5, "15:52", "16:00", "会社"); const n = () => { S.web = { q: "", page: "news1" }; g.notify({ key: "news", app: "web", title: "みどり野新聞", text: "78歳女性、320万円だまし取られる　つつじ台", to: { k: "web" } }); }; n(); S.done["page:news1"] = false; await g.need(() => g.seeing("web") && S.done["page:news1"], 25, [n, n]); await g.wait(10);
    await hq(g, "12番も 読んでる", "話して"); await write(g, [c("talk5", "ハルさん、いまお話しできますか。")]); await turn(g, "news1"); for (const id of h.fri.filter(x => x !== "you" && x !== "news1").slice(0, 2)) await turn(g, id); if (h.fri.includes("you")) await turn(g, "you"); await g.talk("haru", [[5, "やめます。もう行きません"]]); await g.until(() => g.viewing("haru"), 12); await g.wait(5); g.at("16:12", "16:20", .15);
    await hq(g, "12番が 逃げる"); await g.wait(2); g.say("hq", null, "hq", GATE); await g.wait(3); await hq(g, [1, "12番の 実家", ], [3, "送れ"]); await g.until(() => g.viewing("hq"), 12);
    const send = c("gate", "写真を1枚", { img: GATE.img, alt: GATE.alt, label: "玄関の写真を、12番に送る" }), no = [c("no1", "送れません"), c("no2", "どこで撮ったんですか")]; g.offer("haru", [send]); S.th.haru.from = g.now(); g.offer("hq", no); S.th.hq.from = g.now(); todo(g);
    let r = await g.race(["gate", "no1", "no2"], 40, [() => hq(g, "早く"), () => todo(g)]);
    if (r !== "gate") {
      if (r === "no2") await hq(g, [4, "聞かれたことに 答えて"], [3, "送れ"]); g.shut("haru"); await g.wait(8); g.say("hq", null, "hq", MINE); await g.wait(3); await hq(g, [1, "3番の家も 知ってる"]); await g.until(() => g.viewing("hq"), 10); await g.wait(4); S.flags.full = true; await seeList(g, "3番　すべて表示できます"); await g.wait(5);
      g.offer("haru", [send]); g.offer("hq", [c("no3", "それでも、送れません")]); todo(g); r = await g.race(["gate", "no3"], 45, [() => hq(g, "3番"), () => todo(g)]);
      if (r === "no3") { S.flags.refused = true; g.shut("haru"); await g.wait(4); S.th.haru.msgs.push({ me: true, who: "me", img: GATE.img, alt: GATE.alt, day: S.day, min: S.min, read: true }); g.render(); await hq(g, [2, "送っておいた"], [4, "キノシタの 名前で"]); await g.until(() => g.viewing("hq"), 10); }
    }
    g.shut("hq"); g.shut("haru"); await g.wait(3); S.th.haru.msgs.push(...["明日の夜まで", "それで終わり"].map(text => ({ me: true, who: "me", text, day: S.day, min: S.min, read: true }))); g.render(); await hq(g, "つづきは こっちで 書いた"); await g.until(() => g.viewing("hq"), 9); await g.wait(5); return "frinight";
  },
  // 金曜の夜。前のキノシタ
  frinight: async g => {
    const { S } = g; g.think("具合が悪いと言って、早く帰ってきた。12番からは、もう返事が来ない。"); await g.sleep(5, "20:14", "20:24", "自宅"); await headline(g, "「キノシタ」名乗る31歳の会社員を逮捕　人を集めた疑い", ["みどり野市の会社員（31）が、うその仕事に人を集めていた疑いで逮捕された。「自分も応募した側だった。断れなかった」と話しているという。", "この会社員が集めた中には、22歳の男性もいた。男性は2日に逮捕されている。"]);
    await ponder(g, "もう来ない、というのは、こういうことだった。次は、わたしの番だ。ハルさんには、まだ明日の夜がある。", "電話を伏せた", "20:31", 8); if (!S.flags.full) { S.flags.full = true; await seeList(g, "3番　すべて表示できます"); } await g.wait(2);
    S.line = true; await hq(g, "明日の夜 12番を もう一度 使う", "つつじ台"); const r = await confide(g, [c("go6", "わかりました")], "今日、早退したでしょ。大丈夫？"); if (r !== "go6") { leave(S, "fri"); S.flags.by = r; return "turn"; } await hq(g, [4, "今夜は 寝ていい"]); await g.wait(6); g.shut("hq"); return "sat";
  },
  // 土曜。20時50分
  sat: async g => {
    const { S } = g, h = H(S); mark(S, "sat"); S.flags.thirteen = true; g.think("だれにも言えないまま、土曜の夜になった。"); await g.sleep(6, "19:38", "19:48", "自宅"); await hq(g, "21時 駅前に 車", "12番に 伝えて"); await ask(g, [q("s_what2", "3人で、何をするんですか", [8, "3番は 来ないんだから いいでしょ"]), q("s_12", "12番は、終わったらどうなるんですか", "終わり", "13番は もう 見つけた"), q("s_me", "わたしは、いつ終わるんですか", [7, "使えるうちは 終わらない"])], [c("s_go", "伝えます")]); await seeList(g, "13番が追加されました"); g.shut("hq");
    await write(g, [c("car0", "21時に、駅前に車がきます。行き先は、つつじ台の三宅さんの家です。")]); for (const id of h.sat.slice(0, 2)) await turn(g, id); await turn(g, S.flags.alone ? "wrote" : "same"); g.shut("haru"); await g.wait(4);
    await watch(g, "駅前", WATCH.sta, "20:22", "20:50", 8); await ponder(g, "地図の点が、駅前で止まった。10分後に、車がくる。言うなら、いましかない。", "電話を伏せた", "20:51", 6); g.at("20:51", "20:58"); S.line = true; await hq(g, "着いた", "あと 9分");
    g.offer("haru", [c("dont", "乗るな"), c("ontime", "時間どおりにお願いします")]); S.th.haru.from = g.now(); g.offer("hq", [c("mute", "12番には、何も送りません")]); S.th.hq.from = g.now();
    todo(g); const r = await g.race(["dont", "ontime", "mute", ...TEL], 40, [() => todo(g), () => hq(g, "あと 4分")]); g.shut("hq"); g.shut("haru");
    if (r.startsWith("call:")) { await phoned(g, r, "car"); S.flags.called = true; S.line = true; await write(g, [c("dont2", "乗るな")]); return "warned"; }
    if (r === "dont") return "warned"; if (r === "mute") await hq(g, [4, "それでいい"]); return h.end === "oil" ? "empty" : "thirteen";
  },

  // ---- 結末 ----
  // 乗るな、と送ったあと。信じてもらえるかは、ハルの記録と、木曜に払われないと伝えたかで決まる
  warned: async g => {
    const { S } = g, h = H(S), ride = ["thirteen", "unread"].includes(h.end) && !S.flags.told; leave(S, "sat"); S.line = true; await g.talk("haru", [[3, TEST[h.test] ?? TEST.w_why]]);
    await write(g, [c("sorry", "きょうまで、うそをついていました。これは、ほんとうです。乗らないで。"), c("trust", "荷物の仕事じゃないからです。乗らないで。")]); await g.wait(2); g.shut("haru"); await hq(g, "いま 何を送った", "3番 終わり"); await g.until(() => g.viewing("hq"), 6); await g.wait(2);
    if (!S.flags.called) { await ponder(g, "12番が乗らなくても、車は三宅さんの家へ行く。止められるのは、行き先を知っているわたしだけだ。", "電話を伏せた", "20:58", 7); telNote(g, "いま危ないときは 110"); const by = await g.race(TEL, 25, [() => telNote(g, "いま危ないときは 110"), () => telNote(g, "いま危ないときは 110"), () => telNote(g, "いま危ないときは 110")]); await phoned(g, by, "car"); } S.line = false;
    if (ride) { await watch(g, "つつじ台", WATCH.car, "21:02", "21:14", 7); await hq(g, "12番は 車に 乗った"); await g.until(() => g.viewing("hq"), 8); look(g, "途中で、止まっている"); await write(g, [c("getoff", "信じなくていい。降りて。")]); await g.wait(5); g.shut("haru"); return "unread"; }
    await watch(g, "自宅", WATCH.home, "21:04", "21:29", 8); await hq(g, "12番が 乗らなかった"); await g.until(() => g.viewing("hq"), 8); await write(g, [c("name1", "ごめんなさい。キノシタはいません。望月といいます。"), c("name2", "望月といいます。だれかに話してください。ひとりで来なくていいです。")]); await g.talk("haru", [[6, "どうして、教えてくれたんですか？"]]); await g.reply("haru", [S.flags.alone ? c("tea1", "お茶の話を、読んだからです。") : c("tea1", "あの人のことを、書かなかったからです。"), c("tea2", "わたしも、代わりに来た人だからです。")]); await g.wait(6); g.shut("haru"); return "believed";
  },
  believed: async g => { const { S } = g; unwatch(g); await station(g, "22:40", 7, "警察署へ行く", "駅前を離れたハルさんの点が、家に着いた。わたしも、行くところがある。"); await headline(g, "つつじ台の住宅前で車を止める　26歳の会社員が自分から通報", ["6日夜、つつじ台の住宅の前で、警察官が車を止めた。住人の78歳の女性に、けがはなかった。", "通報した会社員は「キノシタ」と名乗って人を集めていたと話しており、警察が事情を聞いている。"]); await late(g); S.end = "believed"; return null; },
  unread: async g => { const { S } = g; unwatch(g); await station(g, "22:40", 7, "警察署へ行く", "「乗るな」は、信じてもらえなかった。わたしが、何度もうそをついたからだ。"); await headline(g, "つつじ台へ向かう車を警察が止める　3人を逮捕　住人の女性は無事", ["6日夜、つつじ台へ向かう車を警察官が止めた。乗っていた3人のうち1人は、19歳の学生だった。", "事前に通報があった。"]); await late(g); S.end = "unread"; return null; },
  // 途中で、だれかに話したとき
  turn: async g => {
    const { S } = g, by = S.flags.by, pal = by === "saeki", first = !S.flags.twelve; S.line = false; if (pal) await withSaeki(g, first ? "mon" : "fri"); else await phoned(g, by, first ? "mon" : "fri");
    await station(g, first ? "23:50" : "22:50", S.day + 1, pal ? "佐伯さんと、警察署へ行く" : "来てくれた人と、警察署へ行く", first ? "だれも集めないうちに、電話を返した。借金の相談先も、教えてもらった。" : "名簿も、やり取りも、ぜんぶ見せた。ハルさんの家には、昨日のうちに人が行ってくれたという。");
    if (first) { await g.talk("saeki", [[0, pal ? "昨日は、眠れた？　今日はゆっくり来て" : "おはよう。今日、遅れるって聞いたよ。ゆっくり来て"]]); await g.reply("saeki", [c("x4", "ありがとうございます。昼から行きます")]); await g.wait(7); S.end = "early"; return null; }
    g.think("土曜の夜。ほんとうなら、ハルさんに駅前へ行くよう伝えていた時間だ。"); await g.sleep(6, "20:50", "20:58", "自宅"); g.say("hq", "3番"); await g.wait(5);
    if (pal) { await g.talk("saeki", [[0, "あの子、どうなった？"]]); await g.reply("saeki", [c("x5", "家に、人が行ってくれたそうです。無事です")]); await g.talk("saeki", [[5, "よかった"], [5, "あなたは？"]]); } else await g.talk("saeki", [[0, "昨日から、連絡なくて心配してた。大丈夫？"]]);
    await g.reply("saeki", [c("x6", pal ? "わたしは、これからです" : "大丈夫じゃなかったです。でも、話せました"), c("x7", "今夜は、眠れそうです")]); await g.wait(8); g.think("日曜の朝。つつじ台で何があったのか、まだ知らない。"); await g.sleep(7, "8:10", "8:16", "自宅"); await headline(g, "つつじ台の住宅、警察が事前に警戒　訪れた2人を逮捕", ["6日夜、つつじ台の住宅を訪れた2人が逮捕された。住人の78歳の女性に、けがはなかった。", "人を集めていたとみられる26歳の会社員から、前日に相談があった。"]); S.end = "turned"; return null;
  },
  // 月曜に断ったあと。自分の身分証が届く
  corner: async g => { const { S } = g; await g.wait(6); g.say("hq", null, "hq", MINE); await g.wait(3); await hq(g, [1, "3番の家は 知ってる"]); S.flags.full = true; await g.until(() => g.viewing("hq"), 10); await ponder(g, "応募したとき、わたしが送った社員証だった。何に使われるのか、考えていなかった。", "電話を伏せた", "22:31", 7); S.line = true; S.flags.by = await confide(g, [], "まだ起きてる？　明日の会議、10時からになったよ"); return "turn"; },
  // 灯油。12番が来なかったとき
  empty: async g => {
    const { S } = g; S.line = false; g.at("21:06", "21:12"); look(g, "電話が切られています"); await hq(g, [3, "12番が 車に いない"], [5, "何か 言った？"]); await g.reply("hq", [c("e1", "何も言っていません")]); await hq(g, [8, "この部屋は もう使わない"]); await g.wait(6); g.shut("hq"); unwatch(g);
    g.think("日曜の朝。本部からは、あれきり何も来ない。"); await g.sleep(7, "8:02", "8:10", "自宅"); await headline(g, "つつじ台の住宅前で車を止める　3人を逮捕　住人の女性は無事", ["6日夜、つつじ台の住宅の前で、警察官が車を止めた。住人の78歳の女性に、けがはなかった。", "この家については、事前に相談が寄せられていた。"]);
    await ponder(g, "12番は、だれかに話したんだ。よかった、と思った。自分がだれにも話していないことは、考えないようにした。", "電話を伏せた", "8:20", 8);
    g.think("3週間がたった。本部は、部屋を替えただけだろう。"); await g.sleep(24, "7:20", "7:24", "自宅"); await g.talk("saeki", [[0, "今日、来る？　おみやげのお菓子、あなたの分とってあるよ"]]); await g.reply("saeki", [c("e3", "行きます。ありがとうございます")]); await g.wait(4); S.flags.nao0 = true; await g.facedown("玄関のチャイムが鳴っている", "7:31", 7); g.bag(true); await g.sleep(24, "12:20", "12:22", "みどり野警察署"); g.say("saeki", "お菓子、机に置いとくね"); await g.wait(8); S.end = "empty"; return null;
  },
  // 13番。黙ったまま、12番を行かせたとき
  thirteen: async g => {
    const { S } = g; S.line = false; await watch(g, "つつじ台", WATCH.car, "21:02", "21:22", 8); look(g, "電話が切られています"); await g.wait(5); await hq(g, "おわり"); S.flags.gone12 = true; await g.wait(3); g.shut("hq"); unwatch(g); await seeList(g, "12番が更新されました");
    g.think("ほとんど眠れないまま、日曜の朝になった。"); await g.sleep(7, "8:10", "8:16", "自宅"); await headline(g, "つつじ台の住宅に3人組　78歳の女性が病院に運ばれる", ["6日夜、つつじ台の住宅に3人が押し入った。住人の78歳の女性が病院に運ばれた。", "3人のうち1人は、19歳の学生だった。"]);
    await ponder(g, "わたしが送った時間に、ハルさんは行った。お茶をすすめてくれた人が、病院にいる。", "電話を伏せた", "8:24", 8); S.flags.met13 = true; await hq(g, "13番が 来た", "あいさつして"); const go = () => todo(g, "next"); S.line = true; g.offer("next", [c("hello13", "はじめまして。キノシタと申します。")]); S.th.next.from = g.now(); g.offer("hq", [c("no13", "もう、できません")]); S.th.hq.from = g.now(); go();
    const r = await g.race(["hello13", "no13", ...TEL], 35, [() => hq(g, "早く"), go, () => telNote(g)]); g.shut("next"); g.shut("hq");
    if (r !== "hello13") { let by = r; if (r === "no13") { await g.wait(3); g.say("hq", null, "hq", MINE); await g.wait(3); await hq(g, [1, "3番"]); by = await confide(g, [], "日曜にごめん。ニュース見て、なんか心配になって。元気？"); } S.line = false; leave(S, "late"); if (by === "saeki") await withSaeki(g, "late"); else await phoned(g, by, "late"); await station(g, "11:40", 8, by === "saeki" ? "佐伯さんと、警察署へ行く" : "来てくれた人と、警察署へ行く", "13番の人には、警察から連絡がいった。ハルさんと、つつじ台の人には、間に合わなかった。"); await late(g); S.end = "late"; return null; }
    await g.talk("next", [[5, "はじめまして。よろしくお願いします"], [4, "あの、荷物を運ぶだけで、どうして3万円なんですか？"]]); await g.until(() => g.viewing("next"), 10); await g.wait(7);
    S.flags.nao0 = true; g.think("3週間がたった。名簿は、17番まで増えた。"); await g.sleep(28, "7:20", "7:24", "自宅"); await g.talk("saeki", [[0, "今日、来る？"]]); await g.wait(4); await g.facedown("玄関のチャイムが鳴っている", "7:31", 6); g.bag(true); await g.sleep(28, "12:20", "12:22", "みどり野警察署"); g.say("saeki", "無理しなくて大丈夫だよ。席、空けとくから"); await g.wait(8);
    await g.stranger(29, "22:10", "本部", ["前のキノシタは もう来ない", "名前は そのまま使って", "引き継ぎを 読んで"]); await g.wait(4); S.end = "thirteen"; return null;
  }
};

// だれかに話すか、続けるか。own がなければ、話すまで待つ。やり過ごす返事をしたあとでも、話せる
async function confide(g, own, word) {
  const { S } = g, tell = c("tellsaeki", "聞いてほしいことがあります"), fine = c("finesaeki", "大丈夫です"); let told = false; if (own.length) { g.offer("hq", own); S.th.hq.from = g.now(); } await g.wait(3); g.say("saeki", word); g.offer("saeki", [fine, tell]); S.th.saeki.from = g.now();
  const ids = [...own.map(x => x.id), "tellsaeki", ...TEL], hit = () => ids.find(x => S.done[x]), idle = [() => telNote(g), () => own.length ? hq(g, "返事") : todo(g, "saeki"), () => telNote(g)];
  for (;;) { await g.race([...ids, ...(told ? [] : ["finesaeki"])], 45, idle.splice(0)); if (hit()) break; told = true; await g.talk("saeki", [[4, "そっか。なんかあったら言ってね"]]); g.offer("saeki", [tell]); if (!own.length) telNote(g); }
  for (const t of ["hq", "saeki"]) g.shut(t); const h = hit(); return h === "tellsaeki" ? "saeki" : h;
}
const DEED = { mon: "借金があって、変な仕事を引き受けました。断ったら、わたしの社員証の写真が届きました", fri: "借金があって、人を集める仕事をしています。集めた人が、明日、ひどいことをさせられます", late: "借金があって、人を集める仕事をしていました。昨日のつつじ台の事件に、わたしが集めた人がいます" };
async function withSaeki(g, at) {
  const k = (...l) => g.talk("saeki", l); await k([3, "うん。なに？"]); await g.reply("saeki", [c("x1", DEED[at])]); await k([9, "ごめん、ちょっと待って"], [6, "いま、家？"]); await g.reply("saeki", [c("x2", "はい"), c("x3", "軽蔑しますよね")]);
  await k([5, g.S.done.x3 ? "それは、あとで考える" : "わかった"], [4, at === "fri" ? "先に、その人を止めよう。いまからそっち行く。警察、いっしょに行くから" : "いまからそっち行く。警察、いっしょに行くから"], [4, "話してくれて、よかった"]); await g.wait(6); g.shut("saeki");
}
async function phoned(g, by, at) {
  const { S } = g, id = by.slice(5), k = (...l) => g.talk(id, l); await k([2, id === "police" ? "警察の相談窓口です。" : "110番です。"], [3, "いま、どこにいますか。けがはありませんか。"]); await g.reply(id, [c("w1", "自分の部屋です。けがはないです")]);
  await k([4, "話せるところからで、大丈夫です。"]); await g.reply(id, [c("w2", { car: "21時に、つつじ台の三宅さんの家へ、3人が車で向かいます。わたしが集めた人がいます", fri: "うその仕事に、人を集めました。明日の夜、その人がひどいことをさせられます", mon: "うその仕事に、人を集めるように言われました。断ったら、社員証の写真が届きました", late: "うその仕事に、人を集めました。昨日の、つつじ台の事件です。次の人も、もう来ています" }[at])]);
  await k([5, at === "car" ? "わかりました。すぐに向かわせます。そのまま、切らないでください。" : "電話してくれて、ありがとうございます。その人の名前と、連絡のつく先はわかりますか。"]); await g.reply(id, [c("w3", at === "mon" ? "まだ、だれも集めていません" : at === "late" ? "次の人は、13番としか聞いていません" : "ハルさん。19歳です。名簿も、やり取りも、全部残してあります")]);
  await k([5, at === "car" ? "ハルさんにも、人を向かわせます。あなたも、家の鍵をかけてください。" : "あなたも、家の鍵をかけて待っていてください。そちらに人が向かいます。"]); if (await g.reply(id, [c("w4", "わたしは、捕まりますか"), c("w5", "わかりました")]) === "w4") await k([6, "いまここで、大丈夫とは言えません。"], [4, "でも、自分から話してくれたことは、ちゃんと伝えます。"]); await g.wait(6); g.shut(id);
}
async function station(g, time, day, label, after) { g.S.line = false; await move(g, "gopolice", label); g.S.place = "警察署"; g.think("月曜に電話を渡されてからのことを、順番に話した。"); await g.facedown("みどり野警察署　相談室", time, 9); g.think(after); await g.sleep(day, "8:10", "8:16", "自宅"); }
async function late(g) { g.S.line = false; g.think("4月。会社は辞めた。話を聞かれる日は、まだ続いている。"); await g.sleep(69, "12:10", "12:18", "自宅"); await g.talk("saeki", [[0, "元気にしてる？　ごはん、食べてる？"]]); await g.reply("saeki", [c("l1", "食べてます。来週、裁判があります")]); await g.talk("saeki", [[6, "そっか。終わったら、お昼いこう"], [4, "借金のほうは？"]]); await g.reply("saeki", [c("l2", "弁護士さんと、返せる額に分けました。最初から、そうすればよかったです")]); await g.wait(9); }

export const CALLS = {
  police: async (g, closed) => {
    const n = g.S.log.length; if (closed) { await g.talk("police", [[2, "ただいまの時間は、相談の受付を終了しています。急ぎのときは、110番にかけてください。"]]); return; }
    await g.talk("police", [[2, "警察の相談窓口です。どうされましたか。"]]); const qs = [c("z1:" + n, "人を紹介しただけでも、罪になりますか"), c("z2:" + n, "やめたら、家族に何かされそうです")];
    for (;;) { const id = await g.reply("police", [...qs, c("z3:" + n, "また、かけます")]), i = qs.findIndex(x => x.id === id); if (i < 0) break; qs.splice(i, 1); await g.talk("police", id[1] === "1" ? [[5, "なることがあります。"], [4, "でも、いま話してもらえれば、次の人が行く前に止められるかもしれません。"]] : [[5, "あなたとご家族を守る手配をします。"], [4, "相手に返事をする前に、ここへ電話してください。"]]); }
    await g.talk("police", [[3, "いつでも、かけてください。"]]); await g.wait(1); g.shut("police");
  },
  emergency: async g => { const n = g.S.log.length; await g.talk("emergency", [[2, "110番です。事件ですか、事故ですか。"]]); await g.reply("emergency", [c("z4:" + n, "すみません。まだ、言えません")]); await g.talk("emergency", [[4, "わかりました。話せるようになったら、すぐにかけてください。"]]); await g.wait(1); g.shut("emergency"); }
};

// ---- 終わったあと ----
export const ENDS = {
  early: { title: "空いたままの席", text: ["ナオは、だれも集めないうちに席を立ちました。おどしは届きました。それでも、電話をかけました。", "その席には、もう次の人が座っているかもしれません。"] },
  turned: { title: "3番", text: ["ナオは、土曜になる前に、自分のしたことを話しました。ハルの家にも、つつじ台の家にも、先に人が着きました。", "人を集めた罪は残ります。それでも、もう1人を集めずに済みました。"] },
  believed: { title: "乗るな", text: ["ナオが送ったほんとうの言葉は、ひとつだけでした。12番は信じて、駅前を離れました。", "ナオは自分から警察へ行き、キノシタの名前を返しました。"] },
  unread: { title: "既読なし", text: ["「乗るな」は、信じてもらえませんでした。優しい言葉でうそを重ねたあとだったからです。", "車は、着く前に止められました。止めたのは言葉ではなく、ナオがかけた電話でした。"] },
  empty: { title: "灯油", text: ["12番は、車に来ませんでした。だれかに話したからです。ナオは黙ったまま、席に残りました。", "3週間後、チャイムが鳴りました。本部は、部屋を替えただけでした。"] },
  thirteen: { title: "13番", text: ["ナオは何も言わず、次の人にあいさつをしました。つつじ台の人は病院に運ばれ、ハルは捕まりました。", "ナオが捕まったあと、電話は次の人にわたされました。借金は、1円も減っていません。"] },
  late: { title: "次の人の前で", text: ["12番には、間に合いませんでした。それでもナオは、13番にあいさつをする前に、電話をかけました。", "遅すぎた電話が、次の人を止めました。"] }
};
const EXITS = [["mon", "月曜", "席に座らない"], ["fri", "金曜", "したことを、だれかに話す"], ["sat", "土曜", "「乗るな」と送り、電話をかける"], ["late", "日曜", "次の人に、あいさつをしない"]];
// 優しい言葉が、どう働いていたか。受け取る側が気づけるように書く
const WORDS = [
  { q: "学業優先で大丈夫です", truth: "先に気づかってもらうと、断るのが悪いことのように感じます。木曜の15時は、授業の時間でした。言葉と約束が合わないときは、約束のほうを見てください。" },
  { q: "お仕事は、急ぎで探されていたんですか？", truth: "心配ではなく、名簿の「弱いところ」を埋めるための質問でした。会ったことのない相手に、お金や家族の困りごとを話す必要はありません。" },
  { q: "最初の5,000円", truth: "写真は捨てられていました。払ってくれる人だと思わせるためのお金です。一度払われたことは、次も払われる理由になりません。" },
  { q: "皆さんにお願いしています", truth: "なぜ要るのか、という質問への答えになっていません。理由を聞いて「皆さん」が返ってきたら、そこで止まれます。" },
  { q: "無理しなくて大丈夫ですよ", truth: "やめていい、とは言っていません。ほんとうに心配している人は、やめたあとの話もしてくれます。" },
  { q: "だれにも言わないのが、いちばんです", truth: "だれかに話されると、終わってしまうからです。この言葉が出たら、だれかに話すときです。" }
];
export const after = S => {
  const f = S.flags;
  return [
    ["h", "名簿の3番"], ["rows", [["番号", "3"], ["呼び名", "ナオ"], ["弱いところ", "借金。人に頼れない"], ["受け取ったもの", "社員証、実家の住所"], ["使い方", "話を聞ける。集める側"], ["ほんとうのことを書いた回数", `${(f.honest ?? 0) + (f.told ? 1 : 0)}回。すべて取り消し`], ["減った借金", "0円。返す先は、本部とつながっていた"], ["残り", "0"]]], ["p", "「残り」は、借金を返す回数ではなく、あと何回使えるかという数でした。集める側も、同じ名簿に載っていました。"],
    ["h", "2台を並べると、わかること"], ["facts", [["「無理しなくて大丈夫ですよ」は、前の担当者のメモにあった言葉でした。その人も、応募した側でした。"], ["ハルの5,000円は、名簿に「経費」と書かれていました。3万円は、木曜の夜には「払わない」と決まっていました。"], ["「ハルにしか頼めない」と書いた先輩は、代わりを見つければ抜けられると言われていました。名簿の残りは、もう0でした。"], [f.alone ? "つつじ台の家がもう一度ねらわれたのは、お茶の話が名簿に写されたからです。写したのがだれでも、本部は全部読んでいました。" : "本部は、2人のやり取りを全部読んでいました。"], ["本部は一度も来ませんでした。だれの名前も呼びませんでした。捕まったのは、番号で呼ばれた人だけです。"]]],
    ["h", "優しい言葉の、ほんとうの働き"], ["qa", WORDS],
    ["h", "出口は、この席にもありました"], ["exits", EXITS],
    ["h", "集める側も、闇バイトです"], ["facts", [
      ["闇バイトを人に紹介しただけでも捕まります。「自分は運んでいないから」は、通りません。", "警察庁", "https://www.npa.go.jp/bureau/safetylife/yamibaito/260605message.pdf"],
      ["友人の借金を肩代わりし、会社に勤めながら人を集める役をしていた人は、懲役2年の実刑になりました。ナオは作り物の人ですが、この席に座った人は実際にいます。", "NEWSポストセブン", "https://www.news-postseven.com/archives/20260308_2096920.html"],
      ["身分証を渡したあとでも、人を紹介したあとでも、引き返せます。警察が応募した人や家族を保護した例は、2025年11月末までに544件あります。", "読売新聞（nippon.com）", "https://www.nippon.com/ja/news/yjj2026010600127/"]]],
    ["help", { title: "もし、いま困っているなら", body: ["危ないと感じているときは、110番に電話してください。", "迷っているときは、警察相談専用電話 #9110 か、近くの警察署へ。運んでしまったあとでも、人を紹介してしまったあとでも、相談できます。", "借金で困っているときは、法テラスや、お住まいの地域の消費生活センターでも相談できます。"] }],
    ["tiny", "登場する人、会社、町、新聞はすべて作り物です。事例と統計は、2027年1月1日に上のページで確かめました。#9110 の受付時間は、都道府県によって違います。"]
  ];
};
