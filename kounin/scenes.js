// 「後任」のハルの電話。文と流れをここに書く。画面の部品は kounin.js にある
// 火曜から土曜までの5日間と、5つの結末。物語の全体は ../stories/kounin/STORY.md

export const INTRO = {
  title: "後任",
  body: ["ハルは19歳。服飾の専門学校の1年生で、1人で暮らしている。年明けにバイト先の店が閉まってから、次の仕事はまだ見つかっていない。", "2月の火曜日、昼休み。ここからハルのスマートフォンは、あなたの手の中にあります。"],
  how: ["返事は、入力欄の上に出る言葉から選んで、送信ボタンを押します。送る前なら選び直せます。", "急がなくて大丈夫です。返事をするまで、相手は待っています。", "物語の先には、脅しの言葉が出る場面があります。いつ閉じても、続きから始められます。", "出てくる人、店、身分証はすべて作り物です。あなた自身のことは書かないでください。"],
  button: "昼休みから始める"
};

export const PEOPLE = {
  taku: { name: "拓海先輩", face: "拓", color: "#4b7fa8" }, mom: { name: "お母さん", face: "母", color: "#b9785f" }, mina: { name: "ミナト", face: "ミ", color: "#8a76b8" },
  school: { name: "学校 事務室", face: "事", color: "#56636e", auto: true }, kino: { name: "キノシタ", face: "キ", color: "#5d7d6c" }, kino2: { name: "キノシタ", face: "キ", color: "#5d7d6c", app: "kata" },
  momtel: { name: "お母さん", face: "母", color: "#b9785f", app: "phone" }, office: { name: "学校 事務室", face: "事", color: "#56636e", app: "phone" }, police: { name: "警察の相談 #9110", face: "警", color: "#3c5f86", app: "phone" }, emergency: { name: "110番", face: "110", color: "#3c5f86", app: "phone" }
};
export const HISTORY = {
  taku: [[-3, "21:10", "taku", "ラスト営業おつかれ。まかない、もう食えないのさみしいな"], [-3, "21:14", "me", "おつかれさまでした。先輩がいなかったら、わたし初日でやめてました"], [-3, "21:15", "taku", "皿3枚割った日な"], [-3, "21:16", "taku", "また飯いこう。困ったら言えよ"]],
  mom: [[0, "20:31", "mom", "寒いね。首もと、あったかくして寝てね"], [0, "20:40", "me", "うん。お母さんも"], [1, "19:58", "mom", "今日から夜勤。冷凍のおかず、送ったよ"], [1, "20:15", "me", "ありがとう"]],
  mina: [[1, "16:20", "mina", "ジャケットの袖、いせ込みむり"], [1, "16:22", "me", "わかる。わたしも3回ほどいた"]],
  school: [[-5, "10:00", "school", "後期学費（分割2回目）のご案内\n58,000円\nお支払い期限：2月5日（金）"]], kino: [], kino2: [], momtel: [], office: [], police: [], emergency: []
};
export const EVENTS = [[3, "16:30", "課題の提出"], [5, "15:00", "学費の期限　58,000円"]];
// [日, 相手, 金額]。名前のないものは、前からの残高
export const MONEY = [[-20, "", 31480], [-9, "給与　まるよし食堂", 18250], [-6, "家賃", -38000], [-2, "生地の店", -3200], [0, "スーパー", -1180], [1, "電車", -1110]];
export const HIST = ["ジャケット 袖 いせ込み コツ", "学費 分割 待ってもらう", "飲食 バイト 2月から"];
export const TOWN = { "専門学校": [300, 110], "駅前": [200, 250], "自宅": [80, 470], "中央駅": [200, 390], "つつじ台": [320, 390, 30], "警察署": [320, 250] };
const WAY = { shop: [[300, 110], [200, 110], [200, 250]], home: [[200, 250], [80, 250], [80, 470]], out: [[80, 470], [200, 470], [200, 390]], turn: [[200, 470], [320, 470], [320, 390]], hand: [[320, 390], [200, 390]], back: [[200, 390], [200, 470], [80, 470]], flee: [[320, 390], [320, 470], [80, 470]], sta: [[80, 470], [80, 250], [200, 250]] };

export const FORM = [
  { id: "name", name: "お名前", value: "柚木 ハル" }, { id: "card", name: "身分証（顔写真のあるもの）", img: "card.svg", alt: "ハルの学生証。写真のハルは、少し笑っている。" },
  { id: "addr", name: "ご実家の住所", value: "みどり野市 東町 4-12" }, { id: "family", name: "緊急連絡先（ご家族のお名前）", value: "柚木 由美（母）" }
];

// from は、その日になるまで検索に出ない、という印
export const PAGES = [
  { id: "news", from: 5, match: "ニュース|つつじ台|だまし|詐欺|320|三宅", look: "town", site: "みどり野新聞", url: "みどり野新聞 › 地域", title: "78歳女性、320万円だまし取られる　つつじ台", desc: "4日午後、自宅を訪れた若い人に現金を手渡した。", body: ["みどり野市つつじ台に住む78歳の女性が4日午後、自宅を訪れた若い人に、現金320万円入りの封筒を渡した。女性は「息子の会社のお金がなくなった」という電話を受けていた。", "5日朝、息子と電話で話して、うその話だったとわかった。", "女性は「寒い中を来てくれて、ていねいな人だった。お茶をすすめたけれど、飲まずに帰ってしまった」と話している。", "警察は、訪れた人の行方を調べている。思い当たることのある人は、#9110 へ電話してほしいと話している。"] },
  { id: "help", match: "警察|9110|相談|やめたい|やめられ|脅|おど|逃げ|こわい|怖い|闇バイト|犯罪|詐欺|捕ま|逮捕", look: "town", site: "みどり野市 くらしの相談", url: "みどり野市 › 仕事のトラブル › やめられないとき", title: "身分証を送ったあとでも、引き返せます", desc: "あなたと家族を守る相談先。", body: ["おかしいと思った仕事は、途中でやめてかまいません。家や家族のことでおどされたときは、ひとりで相手に返事をせず、先に警察へ話してください。", ["いま危ないときは 110", "迷っているときは #9110", "話す順番は、ばらばらで大丈夫"], "もう荷物を運んでしまった人の相談も、受けています。", { call: "police", text: "#9110 に電話する" }] },
  { id: "self", match: "死|消えたい", care: "これはゲームの中の検索です。もし、いまつらいのがあなた自身なら、身近な人や、お住まいの地域の相談窓口に、そのことを話してみてください。" },
  { id: "job", match: "荷物|受け取|届け|運ぶ|3万|高すぎ|なぜ高|なんで高|会社の名前|契約書|消える|高額|単発|日払い|怪しい|あやしい|身分証|登録|カタライ|キノシタ", look: "town", site: "みどり野市 くらしの相談", url: "みどり野市 › 仕事のトラブル", title: "その仕事、雇い主の名前を言えますか", desc: "引き受ける前に、確かめてほしいこと。", body: ["次のうち、答えられないものがあれば、引き受ける前にご相談ください。", ["会社の名前と住所", "荷物の中身と、届け先の名前", "その金額になる理由"], "知り合いの紹介でも同じです。紹介した人も、知らないことがあります。", "途中でやめてかまいません。身分証を送ったあとでも、相談できます。電話は #9110 です。"] },
  { id: "rate", match: "荷物|届け|運ぶ|配達|3万|高すぎ|高い|なんで高|相場|時給|日給", look: "art", site: "まちの求人", url: "まちの求人 › 配達・軽作業", title: "配達のアルバイト　お給料のめやす", desc: "みどり野市の求人から。時給1,100円〜1,400円。", body: ["市内の配達の求人は、時給1,100円から1,400円が中心です。半日働いて、5,000円ほどになります。", "「荷物を1つ運ぶだけで数万円」という求人は、掲載をお断りしています。その金額になる理由を、会社に確かめられないためです。"] },
  { id: "fee", old: true, match: "学費|分割|支払|奨学", look: "art", site: "みどり野服飾専門学校", url: "みどり野服飾専門学校 › 学生生活", title: "学費のお支払いが難しいとき", desc: "期限の前に、事務室へご相談ください。", body: ["期限の前にご相談いただければ、お支払いの日を延ばせる場合があります。", "事務室の窓口は、平日 9:00〜17:00 です。"] },
  { id: "part", old: true, match: "バイト|アルバイト|仕事|求人", look: "art", site: "まちの求人", url: "まちの求人 › 飲食", title: "駅前のうどん店　ホール", desc: "時給1,080円　週2日から　2月中旬から", body: ["時給1,080円。週2日、1日3時間から。まかないあり。", "お給料は月末締め、翌月15日払いです。"] },
  { id: "sew", old: true, match: "袖|いせ|ジャケット|縫", look: "art", site: "縫いもの帖", url: "縫いもの帖 › 袖つけ", title: "いせ込みは、引っぱらずに寄せる", desc: "ぐし縫いを2本。蒸気は少しだけ。", body: ["ぐし縫いは2本。糸を引く前に、合印を合わせます。", "うまくいかない日は、ほどいて寝るのがいちばんの近道です。"] }
];

// はじめの様子と、電話帳
export const BEGIN = { scene: "noon", day: 2, min: 758, cap: 758, place: "専門学校" };
export const CONTACTS = [["mom", "お母さん", "携帯"], ["office", "学校 事務室", "平日 9:00〜17:00"], ["police", "警察の相談", "#9110"], ["emergency", "緊急の通報", "110"]];

const seen = (S, id) => { S.flags["seen:" + id] = true; }, leave = (S, id) => { S.exits = [id]; };
const c = (id, text, more) => ({ id, text, ...more });
// 聞いてみること。a は返ってくる言葉、next は、その答えを読んで続けて聞けること
const q = (id, text, a, next, more) => ({ c: c(id, text, more), a: a.map((t, i) => Array.isArray(t) ? t : [i ? 4 : 5, t]), next });
// 聞きたいだけ聞いてから、ends のどれかで先へ進む。一度に並べる質問は3つまで
async function ask(g, id, qs, ends, idle = 50, nudges = []) {
  const left = [...qs];
  for (;;) { const got = await g.reply(id, [...left.slice(0, 3).map(x => x.c), ...ends], idle, nudges.splice(0)), x = left.find(y => y.c.id === got); if (!x) return got; left.splice(left.indexOf(x), 1); await g.talk(id, x.a); if (x.next) left.unshift(x.next); }
}
const TEA = { img: "queue.svg", alt: "夕方の駅前。甘味の店「まめ福」の前に、7人が並んでいる。" };

// ---- 場面 ---- それぞれ、次の場面の名前を返す。null で終わる
export const scenes = {
  // 火曜の昼休み。先輩からの頼み
  noon: async g => {
    const { S } = g; seen(S, "refuse"); g.at("12:38", "12:44"); g.lock(); await g.wait(2);
    g.say("school", "お支払い期限が近づいています\n58,000円　2月5日（金）まで"); await g.wait(5);
    g.say("mina", "袖ついた！！！"); await g.wait(1.5); g.say("mina", "春休み、布の問屋街いこうよ。電車で2時間くらい");
    const m = g.reply("mina", [c("mina1", "行きたい"), c("mina2", "バイト見つかったら行く")]).then(async id => { await g.talk("mina", [[4, id === "mina1" ? "決まり。お弁当もってこ" : "りょ。あせらなくていいよ"]]); g.shut("mina"); });
    await g.until(() => S.done.mina1 || S.done.mina2, 14); await g.wait(6); g.at("12:51", "12:58");
    await g.talk("taku", [[0, "ハル、久しぶり"], [3, "急でごめん。土曜までの単発、行けなくなった"], [2.5, "代わってくれない？"]]);
    const qs = [q("why", "どうしたんですか？", [[4, "ちょっと、家のことで"], [2, "悪い"]], q("selfwhy", "どうして、わたしなんですか？", [[5, "ハル、ちゃんとしてるから"], [3, "ほかに頼めるやつ、いないんだ"]])), q("what", "どんな仕事ですか？", [[3.5, "荷物預かって届けるだけ。1回3万"], [3, "ハルにしか頼めない"]])];
    const more = [q("high", "運ぶだけで3万円って、高すぎませんか？", [[5, "急ぎだから高いんだって"], [3, "俺も最初、同じこと聞いた"]], q("high2", "先輩は、ちゃんともらえたんですか？", [[8, "最初のは、もらえた"], [5, "次のは、まだ"]])), q("inside", "荷物って、中身は何ですか？", [[6, "書類とからしい"], [3, "俺も詳しくは聞いてない"]]), q("firm", "なんていう会社ですか？", [[6, "会社っていうか、紹介"], [3, "担当の人が知ってるから、聞いてみて"]]), q("safe", "それって、大丈夫な仕事ですか？", [[9, "俺は、何もなかった"]])];
    const nudge = [() => g.say("taku", "授業中だったらごめん。今日の3時までに返事しないとまずくて"), () => g.say("taku", "無理なら無理でいいから")];
    for (;;) {
      const id = await g.reply("taku", [...qs.slice(0, 3).map(x => x.c), ...(S.done.what ? [c("yes", "やります")] : []), c("no", "ごめんなさい、いまはちょっと")], 45, nudge.splice(0)), x = qs.find(y => y.c.id === id);
      if (x) { qs.splice(qs.indexOf(x), 1); await g.talk("taku", x.a); if (id === "what") qs.unshift(...more); if (x.next) qs.splice(Math.min(qs.length, id === "high" ? 0 : 2), 0, x.next); }
      else if (id === "no") {
        await g.talk("taku", [[5, "そっか"], [5, "無理言ってるのはわかってる。1回だけでいいんだ"], [3, "ハルが熱出した日、代わったことあったよな"]]);
        if (await g.reply("taku", [c("yes2", "わかりました。1回だけなら"), c("no2", "ごめんなさい。できません")]) === "no2") { await g.talk("taku", [[9, "わかった"], [4, "ハル、ごめんな"]]); await g.wait(6); leave(S, "refuse"); await m0(g, m); return "quiet"; }
        break;
      } else break;
    }
    await g.talk("taku", [[3, "助かる。まじで"], [3, "担当のキノシタさんって人に、連絡先伝えとく"], [3, "いい人だから。言われたとおりやれば大丈夫"]]);
    // 何か送って、すぐに取り消す。跡が残るので、その瞬間を見ていなくてもわかり、聞くこともできる
    await g.wait(5); await g.retract("taku", 6); await g.wait(3); await g.talk("taku", [[3, "ごめん、いまの消した"]]);
    if (await g.reply("taku", [c("cut_q", "何を消したんですか？"), c("cut_ok", "はい。大丈夫です")]) === "cut_q") await g.talk("taku", [[9, "いや、なんでもない"], [4, "ありがとな"]]); else await g.talk("taku", [[5, "ありがとな"]]); await g.wait(5); g.shut("taku"); await m0(g, m);
    return "hello";
  },
  // 火曜の午後。キノシタ
  hello: async g => {
    const { S } = g; seen(S, "start"); g.think("午後の授業のあと、知らない人から連絡がきた。先輩が言っていた、担当の人らしい。"); await g.sleep(2, "15:10", "15:18"); const k = (...l) => g.talk("kino", l);
    await k([0, "はじめまして。拓海さんからご紹介いただいた、キノシタと申します。"], [3.5, "急なお願いを受けてくださって、ありがとうございます。とても助かります。"], [4, "学校の時間を、先にうかがってもいいですか。授業と重ならないようにします。"]);
    await g.reply("kino", [c("time1", "平日は4時まで授業です"), c("time2", "課題があるので、夕方からだと助かります")], 50, [() => g.say("kino", "授業中でしたら、あとで大丈夫です。")]);
    await k([4, "わかりました。必ず夕方以降にします。学業優先で大丈夫です。"], [4, "何を学ばれているんですか？"]);
    if (await g.reply("kino", [c("sew", "服飾です。縫うほうです"), c("nosy", "それって、お仕事に関係ありますか？")]) === "sew") await k([4, "すてきですね。手に技術がある方は信頼できます。"]); else await k([5, "すみません、余計でしたね。緊張されていないかなと思って。"]);
    await k([5, "お仕事は、急ぎで探されていたんですか？"]);
    const why = await g.reply("kino", [c("fee", "学費の残りが払えてなくて", { weak: "学費" }), c("mother", "母に頼りたくなくて", { weak: "母親" }), c("vague", "まあ、いろいろあって")]);
    if (why === "fee") { await k([5, "それは落ち着かないですよね。いつまでですか？"]); await g.reply("kino", [c("fri", S.flags.fee ? "来月の5日です" : "金曜です", { weak: S.flags.fee ? "期限は来月" : "期限は金曜" }), c("soon", "もうすぐです")]); await k([5, "話してくださって、ありがとうございます。間に合うように考えますね。"]); }
    else if (why === "mother") await k([5, "お母さま思いなんですね。"], [4, "心配をかけたくない気持ち、よくわかります。"]); else await k([5, "そうですよね。話せるときで大丈夫です。"]);
    await k([6, "明日からのお仕事のことも、気になることがあれば聞いてくださいね。"]);
    const k1 = [q("k_high", "荷物を運ぶだけで、どうして3万円なんですか？", ["急ぎで、時間の決まったお荷物なんです。", "人が足りない日は、その分を上乗せしています。"], q("k_post", "宅配便じゃ、だめなんですか？", ["直接お渡しすることを、先方が大切にされているんです。"])), q("k_firm", "なんていう会社ですか？", ["いくつかの会社から、ご依頼を受けています。", "くわしくは、ご登録のあとにお話しできます。"]), q("k_in", "荷物の中身は、何ですか？", ["お客さまの大切な書類です。", "中は、ご覧にならないようにお願いします。"]), q("k_taku", "拓海先輩は、どうして来られなくなったんですか？", ["ご家庭のご事情と、うかがっています。", "落ち着いたら、また来ていただく予定です。"]), q("k_meet", "一度、会ってお話しできますか？", ["すみません。やり取りは、文字でお願いしています。", "記録が残るほうが、ハルさんも安心かと思います。"])];
    if (await ask(g, "kino", k1, [c("k_go", "わかりました。大丈夫です"), c("quit0", "すみません、やっぱりやめておきます")], 50, [() => g.say("kino", "お仕事が初めての方は、みなさん心配されます。")]) === "quit0") { await bye(g, "kino"); return "quiet"; }
    await k([4, k1.filter(x => S.done[x.c.id]).length > 2 ? "きちんと確かめる方で、安心しました。ハルさんになら、おまかせできます。" : "ありがとうございます。話が早くて、助かります。"]);
    await k([6, "今日は、ひとつだけ簡単な確認をお願いします。"], [4, "帰りに駅前の「まめ福」というお店の行列を、写真に1枚撮って送ってください。5,000円、今日中にお支払いします。"]);
    if (await ask(g, "kino", [q("really", "写真だけで、5,000円ですか？", ["はい。初めての方には、同じ金額をお支払いしています。"]), q("p_use", "行列の写真を、何に使うんですか？", ["お店の混み具合の調査です。", "お店の方に声をかける必要はありません。"])], [c("photo", "わかりました"), c("quit0", "すみません、やっぱりやめておきます")], 50, [() => g.say("kino", "ご不安なことがあれば、何でも聞いてください。")]) === "quit0") { await bye(g, "kino"); return "quiet"; }
    await k([3, "ありがとうございます。暗くなる前だと助かります。"]); await g.wait(3); g.shut("kino");
    return "photo";
  },
  // 火曜の夕方。写真1枚の仕事
  photo: async g => {
    const { S } = g; g.think("授業が終わった。帰り道に駅前へ寄れば、まめ福の写真を撮れる。"); await g.sleep(2, "16:12", "16:20", "専門学校"); await move(g, [c("gotea", "", { label: "駅前へ寄る" })]); await g.trip("駅前", WAY.shop, "16:12", "16:31", "徒歩と電車", 7); g.at("16:33", "16:40");
    S.cam = TEA; g.notify({ app: "cam", title: "まめ福の前", text: "7人並んでいる", to: { k: "cam" } }); await g.need(() => S.done.shot, 20, [() => g.notify({ app: "cam", title: "まめ福の前", text: "カメラをひらく", to: { k: "cam" } })]);
    await g.wait(1.5); g.at("16:36", "16:42"); const pics = [{ id: "sendpic", label: "撮った写真を送る", text: "写真を1枚", ...TEA }]; g.notify({ app: "talk", title: "キノシタ", text: "撮った写真を送る", to: { k: "thread", id: "kino" } });
    await g.reply("kino", pics); await g.talk("kino", [[5, "きれいに撮れていますね。助かります。"], [4, "お支払いは「さいふ」にお送りします。受け取り用の番号を、教えていただけますか。"]]); await g.reply("kino", [c("payid", "受け取り番号は 4471-0920 です")]); await g.talk("kino", [[4, "ありがとうございます。今日はこれで終わりです。寒いので、あたたかくして帰ってください。"]]); await g.wait(7); g.shut("kino");
    g.think("部屋に帰ってきた。今日のお礼は、いつ届くのだろう。"); await g.sleep(2, "19:42", "19:50", "自宅"); S.money.push([2, "キノシタ", 5000]); g.notify({ app: "pay", title: "5,000円を受け取りました", text: "キノシタ", to: { k: "pay" } }); await g.until(() => g.viewing("taku") || S.nav.at(-1)?.k === "pay", 12); await g.wait(5);
    // 先輩に礼を言っても、既読はつかない
    g.offer("taku", [c("thanks", "先輩、もう入金ありました。ありがとうございます")]); g.at("19:58", "20:10"); g.say("mom", "おかず届いた？　ちゃんと食べてる？");
    const a = await g.reply("mom", [c("ate", "食べたよ"), c("yet", "これから。今日ちょっと外にいた")]); await g.talk("mom", [[5, a === "ate" ? "えらい" : "寒かったでしょう。あったかいもの食べてね"]]); await g.until(() => S.done.thanks, 14); await g.wait(4); g.shut("mom"); g.shut("taku");
    return "regist";
  },
  // 水曜。登録
  regist: async g => {
    const { S } = g; seen(S, "card"); g.think("昼休み。昨日は写真1枚で、ほんとうに5,000円が入った。"); await g.sleep(3, "12:21", "12:30", "専門学校"); const say = (id, ...l) => g.talk(id, l);
    await say("kino", [0, "昨日はありがとうございました。写真、とても助かりました。"], [4, "明日の荷物をお願いする前に、ご登録をお願いしています。"], [4, "個人情報を扱うので、業務用のアプリに移ってもらえますか。", "kino", { link: { to: "app", text: "カタライを追加" } }]);
    const quit = c("quit1", "やっぱり、やめておきます"), q1 = [q("plain", "このままのメッセージじゃ、だめですか？", ["ハルさんの情報を守るためなんです。皆さんにお願いしています。"]), q("a_gone", "どうして、メッセージが24時間で消えるんですか？", ["お客さまの情報を、残さないためです。", "ハルさんのことも残らないので、安心してください。"], q("a_rec", "昨日は、記録が残るほうが安心って言ってましたよね？", [[9, "言葉が足りませんでした。個人情報のある方だけ、移っていただいています。"]]))]; let moved = false, held = false;
    while (!moved) {
      if (!S.log.some(l => l.id === "k_meet")) for (const x of q1) delete x.next;
      const cs = [...q1.slice(0, 3).map(x => x.c), ...(held ? [] : [quit])]; g.offer("kino", cs); S.th.kino.from = g.now(); await g.need(() => S.done.app || cs.some(x => S.done[x.id]), 50, [() => g.say("kino", "お昼休みに、すみません。午後でも大丈夫です。")]);
      const x = q1.find(y => S.done[y.c.id]);
      if (S.done.app) moved = true; else if (S.done.quit1) { if (await persuade(g, "kino")) { S.done.quit1 = false; held = true; } else return "quiet"; }
      else { q1.splice(q1.indexOf(x), 1); if (x.next) q1.unshift(x.next); await say("kino", ...x.a); }
    }
    g.shut("kino"); await g.wait(2.5);
    await say("kino2", [0, "移っていただいて、ありがとうございます。"], [4, "こちらからご登録をお願いします。2分ほどで終わります。", "kino2", { link: { to: "form", text: "登録をひらく" } }]);
    // 実家の住所を書き終えたころに、母から届く
    let out = false, talking = null, warned = false; let stop = [c("quit2", "やっぱり、やめておきます")];
    const qs = [q("f_id", "運ぶだけなのに、身分証が要るんですか？", ["大切なお荷物をお預けするので、皆さんにお願いしています。"]), q("use", "実家の住所は、何に使うんですか？", ["急な体調不良などのときのためです。使うことは、まずありません。"]), q("f_deal", "契約書みたいなものは、ないんですか？", ["1回ごとのお仕事なので、ご登録が契約の代わりになります。"]), q("f_del", "送った身分証は、あとで消してもらえますか？", ["お仕事が終わりましたら、こちらで消します。"]), q("f_firm", "登録したら、会社の名前を教えてもらえますか？", ["はい。明日、現地でご説明しますね。"])], show = () => g.offer("kino2", [...qs.slice(0, 3).map(x => x.c), ...stop]);
    const mother = async () => { seen(S, "mom");
      g.at("12:34", "12:50"); await g.wait(2); g.say("mom", "寒いね。灯油ある？");
      if (await g.reply("mom", [c("oil", "あるよ"), c("tell", "学費のことなんだけど")], 45, [() => g.say("mom", "返事、あとでいいよ")]) === "oil") { await say("mom", [4, "よかった。火の元だけ気をつけてね"]); g.shut("mom"); return; }
      await say("mom", [4, "どうした？"]); await g.reply("mom", [c("tell2", S.flags.fee ? "あと58,000円足りなくて、学校に待ってもらってる" : "金曜までに、あと58,000円足りない", { weak: null })]);
      await say("mom", [7, "早く言ってよ"], [3, "出すよ。返すのはいつでもいいから"], [5, "ひとりでなんとかしようとしてたの？"]);
      const t = await g.reply("mom", [c("tell3", "先輩の代わりに、荷物を届けるバイトをするところだった"), c("hide", "バイト見つかったから、やっぱり大丈夫")]);
      if (t === "hide") { await say("mom", [6, "そう？　無理しないでね"]); g.shut("mom"); return; }
      await say("mom", [6, "荷物って、なんの？"]); await g.reply("mom", [c("tell4", "わからない。会社の名前も、知らない")]); await say("mom", [6, "ハル、それはやめよう"], [3, "いま電話していい？"]); await g.wait(5); g.shut("mom"); out = true;
    };
    show(); S.th.kino2.from = g.now();
    for (let quiet = g.now(); !S.form.sent && !out;) {
      if (!talking && S.done["f:addr"]) talking = mother();
      const x = qs.find(y => S.done[y.c.id]); if (x) { qs.splice(qs.indexOf(x), 1); await say("kino2", ...x.a); show(); quiet = g.now(); }
      else if (S.done.quit2) { if (await persuade(g, "kino2")) { S.done.quit2 = false; stop = []; show(); S.th.kino2.from = g.now(); quiet = g.now(); } else return fin(g, talking); }
      else if (!warned && g.now() - quiet > 45000) { warned = true; g.waver("form"); await say("kino2", [3, "無理しなくて大丈夫ですよ。"], [5, "ただ、今日の18時で明日の担当を決めるので、間に合わないときは、ほかの方にお願いすることになります。"]); }
      await g.wait(.3);
    }
    if (out) { leave(S, "mom"); S.flags.paid = true; g.think("お母さんと電話で話した。学費は出してもらうことにして、仕事は断ることにした。"); await g.sleep(3, "18:20", "18:30", "自宅"); g.say("kino2", "18時になりましたので、締め切らせていただきました。"); await g.wait(6); g.say("mom", S.form.sent || S.form.addr ? "さっき書きかけた住所、送ってないんだよね。ならよかった" : "電話、出てくれてありがとう。学費は明日振り込むね"); await g.wait(9); return "calm"; }
    g.shut("kino2"); await g.wait(3); await say("kino2", [0, "ご登録、確認しました。ありがとうございます。"], [4, "写真、いい表情ですね。"], [4, "明日は15時に、中央駅の改札でお願いします。きちんとした服はお持ちですか？"]);
    const suit = await ask(g, "kino2", [q("w_suit", "荷物を運ぶのに、スーツなんですか？", ["お客さまにお会いするので、身だしなみとしてお願いしています。"])], [c("suit", "入学式のスーツがあります"), c("nosuit", "スーツは持っていないです")]); await say("kino2", [4, suit === "suit" ? "十分です。くわしい場所は、明日お送りしますね。" : "黒っぽい上着で大丈夫です。くわしい場所は、明日お送りしますね。"]); S.events.push([4, "15:00", "中央駅 改札"]); g.notify({ app: "cal", title: "予定を追加しました", text: "2月4日（木）15:00　中央駅 改札", to: { k: "cal" } });
    await g.wait(6); g.shut("kino2"); if (talking) await talking;
    if (out) { leave(S, "mom"); S.flags.mom = S.flags.paid = true; g.think("お母さんと電話で、ぜんぶ話した。明日の仕事には、行かないことにした。"); await g.sleep(3, "18:20", "18:30", "自宅"); g.say("mom", "学生証も住所も、送っちゃったんだね"); await g.wait(3); g.say("mom", "大丈夫。明日の朝、いっしょに相談に行こう。休みとったから"); await g.wait(9); return "station"; }
    return "night";
  },
  // 水曜の夜。明日の前に
  night: async g => {
    const { S } = g; seen(S, "night"); g.think("夜。明日は、はじめての荷物の仕事。"); await g.sleep(3, "21:48", "21:58", "自宅"); await g.wait(3); await g.talk("mina", [[0, "バイト見つかった？"]]);
    await g.reply("mina", [c("m_3", "見つかった。荷物を届けるだけで、1回3万円"), c("m_one", "先輩の代わりに、1回だけやる。3万円だって")]);
    await g.talk("mina", [[5, "え、高くない？"], [4, "わたしのコンビニ、8時間で8,640円だよ"], [4, "なんでそんなにくれるの"]]);
    if (await g.reply("mina", [c("m_rush", "急ぎだから、高いんだって"), c("m_odd", "わたしも、そこがわからない")]) === "m_rush") await g.talk("mina", [[5, "急ぎだと、3日ぶんになるの？"], [4, "なんていう会社？"]]); else await g.talk("mina", [[5, "だよね"], [4, "なんていう会社？"]]);
    const e = await g.reply("mina", [c("m_ask", "まだ聞けてない。いま聞いてみる"), c("m_fine", "先輩の紹介だから、大丈夫")]); await g.talk("mina", [[4, e === "m_ask" ? "うん。答えてくれなかったら、行かなくていいと思う" : "そっか。なんかあったら、すぐ言って"]]); await g.wait(5); g.shut("mina");
    g.at("22:31", "22:40"); await g.talk("kino2", [[0, "明日は、よろしくお願いします。今日は早めに休んでくださいね。"]]);
    const r = await ask(g, "kino2", [q("n_firm", "会社の名前を、教えてもらえますか？", ["ご不安にさせてしまいましたね。", "明日、現地でお話しします。"], q("n_firm2", "行く前に、知りたいんです", [[9, "今夜は担当の者が帰ってしまって、正確にお答えできないんです。"]])), q("n_high", "友だちが、3万円は高すぎるって言っています", ["お友だちは、このお仕事をご存じないので。", "あまり、ほかの方には話さないでくださいね。お客さまの情報もありますから。"]), q("n_tax", "給料明細は、もらえますか？", ["はい。お支払いのあとに、お送りします。"])], [c("n_ok", "わかりました。おやすみなさい"), c("n_quit", "やっぱり、行くのをやめます")], 50, [() => g.say("kino2", "お返事は、明日でも大丈夫です。")]);
    if (r === "n_quit") { await g.talk("kino2", [[8, "もう、ハルさんのお名前で先方にお伝えしています。"], [5, "明日の15時、お待ちしていますね。"]]); if (await g.reply("kino2", [c("n_back", "……行きます"), c("n_quit2", "行きません")]) === "n_quit2") { leave(S, "night"); S.flags.early = true; await g.wait(7); g.shut("kino2"); return "station"; } }
    await g.talk("kino2", [[4, "おやすみなさい。"]]); await g.wait(6); g.shut("kino2"); return "thu";
  },
  // 早く降りたときの、水曜の夜
  quiet: async g => { g.think(g.S.th.kino.msgs.length ? "断ってから、キノシタさんの連絡は来ていない。" : "火曜に断ってから、先輩の連絡は来ていない。"); await g.sleep(3, "19:58", "20:10", "自宅"); const { S } = g, did = id => S.log.some(l => l.id === id);
    // 昼に母と話したことの続きにする。同じことは聞かない
    if (did("tell") && !did("hide")) {
      if (!did("tell2")) { g.say("mom", "お昼の、学費のこと。いくら足りないの？"); await g.reply("mom", [c("tell2", S.flags.fee ? "あと58,000円。学校には、待ってもらってる" : "金曜までに、あと58,000円", { weak: null })]); await g.talk("mom", [[6, "早く言ってよ"], [4, "明日、振り込むね。返すのは、いつでもいいから"]]); }
      else g.say("mom", "学費、明日振り込むね。返すのは、いつでもいいから");
      S.flags.paid = true; await g.reply("mom", [c("paythx", "ありがとう。バイト見つけて、返すね")]); await g.talk("mom", [[4, "ゆっくりでいいよ。おやすみ"]]);
    } else if (did("oil") || did("hide")) { g.say("mom", "今日も寒かったね。夕飯、食べた？"); await g.reply("mom", [c("oil2", "食べたよ")]); await g.talk("mom", [[4, "よかった。おやすみ"]]); }
    else { g.say("mom", "寒いね。灯油ある？"); await g.reply("mom", [c("oil2", "あるよ")]); await g.talk("mom", [[4, "よかった。おやすみ"]]); }
    await g.wait(8); return "calm"; },
  // 何も起きない、そのあとの日々
  calm: async g => {
    const { S } = g; g.think("金曜の昼休み。学校は、いつもどおり。"); await g.sleep(5, "12:16", "12:24", "専門学校"); g.say("school", S.flags.paid ? "後期学費（分割2回目）のお支払いを確認しました\nありがとうございました" : "お支払い日の変更を承りました\n新しい期限　3月5日（金）"); await g.wait(6);
    await g.talk("mina", [[0, "駅前のうどん屋、ホール募集してる"], [3, "まかないつき。まるよし食堂のうどん好きだったでしょ"]]); await g.reply("mina", [c("udon", "電話してみる"), c("udon2", "気になってた。見てみる")]); await g.talk("mina", [[4, "受かったら食べにいく"]]); await g.wait(6);
    g.think("土曜の夜。部屋で、課題の続きをしている。"); await g.sleep(6, "20:50", "20:58", "自宅"); await g.wait(2); g.say("mom", "いま休憩。寒いね。灯油ある？"); await g.reply("mom", [c("oil9", "灯油、まだあるよ")]); await g.talk("mom", [[5, "よかった。おやすみ"]]); await g.wait(9); S.end = "quiet"; return null;
  },

  // 木曜。行き先の変わる仕事
  thu: async g => {
    const { S } = g, k = (...l) => g.talk("kino2", l); seen(S, "door"); g.think("午後の授業は休むことにした。15時に中央駅で、キノシタさんの荷物を受け取る。"); await g.sleep(4, "13:31", "13:38", "自宅");
    await k([0, "こんにちは。今日はよろしくお願いします。"], [4, "授業の時間に重なってしまって、申し訳ありません。先方のご都合で、どうしても15時になりました。"]);
    await g.reply("kino2", [c("ready", "準備できました"), c("skip", "午後の授業、休みました")]); await k([4, "ありがとうございます。ハルさんにお願いしてよかったです。"]);
    await g.wait(3); g.shut("kino2"); g.say("mina", "午後いないの？　3万円のやつ、今日だっけ"); if (await g.reply("mina", [c("errand", "うん。プリントお願い"), c("job", "うん。会社の名前は、まだわからない")]) === "errand") await g.talk("mina", [[4, "りょ。とっとく"], [3, "会社の名前、わかった？"]]); else await g.talk("mina", [[5, "まだなんだ"]]); await g.talk("mina", [[5, "へんだと思ったら、帰ってきなよ。お金はまた考えよ"], [5, "うちの店の裏に貼ってあった。あやしいバイトの相談は、警察の #9110 だって"]]); await g.wait(5); g.shut("mina");
    if (await move(g, [c("gocity", "", { label: "中央駅へ向かう" }), c("leave0", "", { label: "行くのをやめる" })]) === "leave0") { leave(S, "door"); S.flags.stay = true; return "station"; }
    g.depart("中央駅", WAY.out, "14:10", "14:55", "電車"); await g.until(() => g.seeing("map"), 5); g.at("14:10", "14:36", 4); await g.wait(7);
    await k([0, "予定が変わりました。行き先は「つつじ台」になります。"], [3.5, "駅からは歩いて10分ほどです。"]);
    if (await ask(g, "kino2", [q("where", "会社じゃないんですか？", ["お客さまのご自宅です。足の悪い方なので、こちらからうかがっています。"]), q("t_why", "どうして、急に変わったんですか？", ["先方のご都合です。よくあることなので、ご安心ください。"]), q("t_take", "届けるんじゃなくて、受け取るんですか？", ["はい。先に受け取って、それを届けていただきます。"])], [c("ok1", "わかりました"), c("t_back", "聞いていた話と違うので、帰ります")]) === "t_back") { await k([8, "先方が、お待ちなのですが。"]); leave(S, "door"); S.flags.turned = true; await g.wait(4); g.shut("kino2"); return "station"; } await g.wait(4); g.shut("kino2");
    await g.trip("つつじ台", WAY.turn, "14:36", "15:04", "電車と徒歩", 7); g.at("15:05", "15:14");
    await k([0, "着きましたね。「三宅」という表札のお宅です。"], [4, "書類を受け取るだけです。「会社の者です」と言ってください。"]);
    await ask(g, "kino2", [q("which", "会社の名前は、なんて言えばいいですか？", ["「会社の者です」だけで、伝わります。"]), q("d_lie", "わたし、会社の人じゃないですけど、いいんですか？", ["お仕事をお願いしているので、同じことです。"]), q("d_high", "書類を受け取るだけで、3万円なんですか？", ["それだけ、大切な書類ということです。"]), q("d_call", "この家の人に、先に電話で確かめてもいいですか？", [[7, "お電話はしないでください。"], [3, "こちらから、連絡してありますので。"]])], [c("ok2", "……はい")]);
    await g.reply("kino2", [c("noname", "わたし、会社の名前を聞いてないです")]); await k([7, "あとでご説明しますね。"], [4, "先方がお待ちです。"]); await g.wait(3); S.line = true;
    g.act([c("ring", "", { label: "インターホンを押す" }), c("leave", "", { label: "帰る" }), DIAL]);
    const d = await g.race(["ring", "leave", ...TEL], 40, [() => { g.waver("door"); g.say("kino2", "無理しなくて大丈夫ですよ。"); }, () => g.say("kino2", "ただ、もうハルさんの名前で、お約束しています。"), () => remindAct(g)]);
    g.act([]); g.shut("kino2"); S.line = false;
    if (d !== "ring") { leave(S, "door"); S.flags.called = d === "leave" ? null : d; if (d !== "leave") { await phoned(g, d, "door"); } return "station"; }
    g.think("「会社の者です」と言った。三宅さんは、お茶をすすめてくれた。断って、封筒だけを受け取った。"); await g.facedown("三宅さんの家　玄関", "15:31", 9); S.flags.went = true;
    S.shots.push({ img: "pouch.svg", alt: "電車の席で撮った、小さなぽち袋。「お茶代」とある。添えられた便せんには「寒い中、ご苦労さまです。お茶代にしてください。息子をよろしくお願いします。三宅」。" });
    return "tea";
  },
  // 木曜の帰り。お茶代
  tea: async g => {
    const { S } = g, k = (...l) => g.talk("kino2", l); await g.wait(1); g.at("15:33", "15:38"); await k([0, "ありがとうございました。封筒は開けずに、中央駅で待っている者に渡してください。"]); await ask(g, "kino2", [q("h_who", "渡す人の、お名前は？", ["行けば、わかります。"]), q("h_open", "中身を、確かめなくていいんですか？", ["開けないでください。"]), q("h_self", "どうして、その人が自分で取りに来ないんですか？", [[8, "役割を、分けているんです。"]])], [c("h_ok", "わかりました")]); await g.wait(3); g.shut("kino2");
    
    // 封筒は、まだ手もとにある。渡しに行く前と、渡す前に、止まれる
    S.line = true; let d = await move(g, [c("gohand", "", { label: "中央駅へ、渡しに行く" }), DIAL]); if (TEL.includes(d)) { S.flags.by = d; return "told"; } S.line = false;
    await g.trip("中央駅", WAY.hand, "15:40", "15:58", "徒歩と電車", 6); S.line = true; d = await move(g, [c("hand", "", { label: "待っている人に、封筒を渡す" }), DIAL]); if (TEL.includes(d)) { S.flags.by = d; return "told"; } S.line = false;
    g.think("その人は名前も言わず、封筒を持って改札に入っていった。"); await g.facedown("中央駅　改札の前", "16:04", 7);
    g.depart("自宅", WAY.back, "16:10", "16:55", "電車"); await g.wait(4); g.notify({ app: "pics", title: "写真", text: "今日の写真が1枚あります", to: { k: "pics" } }); await g.need(() => g.seeing("pics"), 25, [() => g.notify({ key: "pouch", app: "pics", title: "写真", text: "封筒といっしょに、もらったもの", to: { k: "pics" } })]); await g.wait(9); g.at("16:22", "16:55", .25);
    await k([0, "おつかれさまでした。無事に受け取ったと、連絡がありました。"], [4, "どんな方でしたか？"]);
    const kind = c("kind", "優しい人でした。1人で暮らしてるみたいで、お茶まですすめてくれて");
    if (await g.reply("kino2", [kind, c("plain2", "ふつうの人でした")]) === "plain2") { await k([5, "緊張しましたよね。お家には、ほかにどなたかいらっしゃいましたか？"]); if (await g.reply("kino2", [kind, c("nosay", "そういうことは、言いたくないです")]) === "kind") S.flags.alone = true; else await k([6, "すみません。今のは、忘れてください。"]); } else S.flags.alone = true;
    if (S.flags.alone) await k([7, "そうでしたか。"], [4, "教えてくださって、ありがとうございます。"]);
    await ask(g, "kino2", [q("t_son", "「息子をよろしく」と手紙にありました。だれのことですか？", [[9, "ごあいさつのようなものだと思います。"], [4, "お手紙は、捨ててしまって大丈夫です。"]]), q("t_tea", "お茶代の千円、もらってよかったんですか？", ["お気持ちですから、受け取ってください。"]), q("t_firm", "会社の名前、教えてくれるはずでしたよね？", [[6, "そうでしたね。あらためて、書面でお送りします。"]])], [c("t_ok", "はい")]);
    if (await g.reply("kino2", [c("pay1", "3万円は、いつもらえますか？"), c("care", "キノシタさんも、寒いので気をつけてください")]) === "care") { await g.hesitate("kino2", 6); await k([5, "ありがとうございます。"], [3, "そんなこと、久しぶりに言われました。"], [6, "お支払いは、明日の予定です。"]); } else await k([5, "いま、振り込みの確認中です。明日には届くと思います。"]);
    await ask(g, "kino2", [q("pay_late", "写真のときは、その日に届きましたよね？", ["金額が大きいので、少しお時間をいただいています。"])], [c("pay_ok", "わかりました")]);
    await g.wait(5); g.shut("kino2"); g.arrive(); await g.wait(4); return "thunight";
  },
  // 木曜の夜。ミナトに話して、封筒の中身に思い当たる。ここから先は、だれかに話せる
  thunight: async g => {
    const { S } = g, m = (...l) => g.talk("mina", l); g.think("課題を広げても、手が進まない。あの家のことばかり考えている。"); await g.sleep(4, "21:38", "21:50", "自宅"); g.offer("taku", [c("ask8", "先輩、今日の仕事って、何だったんですか？")]); await g.wait(2);
    await m([0, "今日、どうだった？"], [3, "会社の名前、わかった？"]); await g.reply("mina", [c("n_env1", "教えてもらえなかった。知らないおばあさんの家で、封筒を受け取った"), c("n_env2", "すぐ終わったよ。おばあさんの家で、封筒を受け取っただけ")]);
    await m([7, "封筒？"], [4, "うちのばあちゃんのとこに、前、へんな電話がきたの"], [5, "会社の人が取りに行くから、お金を渡して、って"]);
    if (await g.reply("mina", [c("n_son", "もらった手紙に「息子をよろしく」って書いてあった"), c("n_open", "中は見てない。開けるなって言われた")]) === "n_son") await m([8, "その人、息子さんのためのお金だと思って、渡したんじゃない？"]); else await m([8, "開けるなって、へんだよ"]);
    await m([6, "ハル、それ、まずいかも"], [5, "まだ止められるかもしれない。だれかに話そう。わたしもいるから"]); S.line = true;
    const wait = c("n_wait", "明日、3万円をもらってから考える"), help = c("help:thu", "いっしょに、警察に電話してほしい"), first = ["help:thu", "n_mom", "n_tel", "n_wait"];
    g.offer("mina", [help, c("n_mom", "お母さんに話してみる"), c("n_tel", "自分で、警察に電話する"), wait]); S.th.mina.from = g.now();
    let r = await g.race([...first, ...TEL], 50, [() => g.say("mina", "ゆっくりでいいよ。起きてるから")]);
    if (r === "n_tel") { await m([5, "うん。#9110 は、夜は終わってるみたい。110でいいと思う"]); g.offer("mina", [help, wait]); S.th.mina.from = g.now(); const tel = () => g.notify({ key: "tel", app: "phone", title: "電話", text: "夜の相談は 110", to: { k: "phone" } }); tel(); r = await g.race(["help:thu", "n_wait", ...TEL], 30, [tel, tel]); }
    if (r === "n_wait") await m([8, "……わかった"], [4, "夜中でも、起こしていいからね"]); g.shut("mina"); if (r !== "n_wait" && r !== "n_mom") { S.flags.by = r === "help:thu" ? "mina" : r; return "told"; }
    await g.wait(3); g.say("mom", "いま休憩。今日は冷えたね。夕飯、食べた？"); const tell = c("tellthu", "食べてない。話したいことがある"); g.offer("mom", r === "n_mom" ? [tell] : [c("warm", "うん、食べたよ"), tell]); S.th.mom.from = g.now();
    r = await g.race(["warm", "tellthu", ...TEL], 50, [() => g.say("mom", "もう寝たかな。おやすみ")]); if (r !== "warm") { S.flags.by = r === "tellthu" ? "mom" : r; return "told"; }
    await g.talk("mom", [[5, "えらい"], [3, "あったかくして寝てね。おやすみ"]]); await g.wait(6); g.shut("mom"); g.shut("taku"); return "fri";
  },

  // 金曜。届かない3万円と、ニュース
  fri: async g => {
    const { S } = g, k = (...l) => g.talk("kino2", l); g.think("昼休み。約束の3万円は、まだ届いていない。"); await g.sleep(5, "12:14", "12:22", "専門学校"); await g.wait(2); g.say("school", S.flags.fee ? "お支払い日の変更を承りました\n新しい期限　3月5日（金）" : "本日がお支払い期限です\n58,000円　2月5日（金）"); await g.wait(4);
    g.say("mina", (knows(S) ? "昨日のこと、あとでちゃんと聞くからね。あと、" : "") + "衿つけ、今日中に見てほしい。ハルのが一番きれいだから"); const m = g.reply("mina", [c("collar", "いいよ。あとで見るね")]).then(() => g.talk("mina", [[4, "神"]]));
    await g.until(() => S.done.collar, 14); g.at("12:26", "12:36"); g.offer("kino2", [c("pay2", "3万円、今日ですよね？"), ...(S.flags.fee ? [] : [c("pay3", "学費の期限が、今日なんです")])]); S.th.kino2.from = g.now(); await k([0, "こんにちは。体は休まりましたか。"]);
    await g.race(["pay2", "pay3"], 45, [() => g.say("kino2", "お疲れが出ていませんか。")]); await k([6, "振り込み、確認中です。"], [4, "もう少しだけ、お待ちください。"]); await ask(g, "kino2", [q("f_when", "何時ごろに、なりますか？", ["今日中には、と聞いています。"]), q("f_what", "確認って、だれが何を確認してるんですか？", [[7, "わたしも、くわしくは聞いていないんです。"]])], [c("f_ok", "待ってます")]); await g.wait(5); g.shut("kino2");
    g.at("12:41", "12:50"); S.web = { q: "", page: "news" }; const n = () => { S.web = { q: "", page: "news" }; g.notify({ key: "news", app: "web", title: "みどり野新聞", text: "78歳女性、320万円だまし取られる　つつじ台", to: { k: "web" } }); }; n(); S.done["page:news"] = false; await g.need(() => g.seeing("web") && S.done["page:news"], 25, [n, n]); await g.wait(12); if (!S.done.collar) g.shut("mina"); else await m;
    if (knows(S)) {
      S.line = true; await g.talk("mina", [[1, "ニュース、見た？　つつじ台の"], [5, "昨日の家って、ここ？"]]); g.offer("mina", [c("help:news", "……うん。ここだった"), c("n_deny", "ちがうと思う")]); S.th.mina.from = g.now();
      const r = await g.race(["help:news", "n_deny", ...TEL], 45, [() => g.say("mina", "責めてないよ。心配なだけ")]); if (r !== "n_deny") { g.shut("mina"); S.flags.by = r === "help:news" ? "mina" : r; return "told"; }
      await g.talk("mina", [[6, "そっか。ならいいんだけど"]]); await g.wait(5); g.shut("mina");
    }
    return "threat";
  },
  // 金曜の夕方。玄関の写真
  threat: async g => {
    const { S } = g, k = (...l) => g.talk("kino2", l); seen(S, "tell"); g.think("部屋に帰ってきた。昼に見たニュースが、頭から離れない。"); await g.sleep(5, "16:02", "16:10", "自宅"); await k([0, "ハルさん、いまお話しできますか。"]);
    const cs = [c("news1", "昨日の家が、ニュースに出ています"), c("quit3", "やめます。もう行きません")];
    const ns = [q("n_env", "あの封筒、お金だったんですか？", [[8, "ハルさんは、受け取っただけです。"]]), q("n_son", "「息子」って、だれのことだったんですか？", [[9, "知らないほうがいいと思います。"]]), q("n_cop", "警察に話したほうが、いいですか？", [[8, "話せば、ハルさんが捕まります。"], [4, "だれにも言わないのが、いちばんです。"]])];
    for (;;) {
      const id = await g.reply("kino2", [...cs.slice(0, -1), ...(S.done.news1 ? ns.slice(0, 3 - cs.length + 1).map(x => x.c) : []), cs.at(-1)], 50, [() => g.say("kino2", "既読がついたので、少し心配しています。")]), x = ns.find(y => y.c.id === id);
      if (x) { ns.splice(ns.indexOf(x), 1); await k(...x.a); }
      else if (id === "news1") { cs.shift(); cs.unshift(c("you", "キノシタさんも、言わされてるんですか？")); await k([8, "つつじ台は、広いですから。"], [5, "別のお宅のことだと思います。"]); }
      else if (id === "you") { cs.shift(); await g.hesitate("kino2", 7); await g.wait(3); await k([3, "どうして、そう思うんですか。"], [8, "明日の夜、もう一度だけお願いします。"]); }
      else break;
    }
    g.shut("kino2"); await g.wait(9); g.at("16:19", "16:34", .15); g.say("kino2", null, "kino2", GATE); await g.wait(5); g.say("kino2", "明日の夜まで"); await g.wait(3); g.say("kino2", "それで終わり"); S.flags.threat = true; await g.until(() => g.viewing("kino2"), 12); await g.wait(5);
    S.line = true; const r = await confide(g, [c("go", "わかりました。明日、行きます")], "tellfri"); if (r === "go") { g.say("kino2", "20時50分に 駅前"); await g.wait(8); g.shut("kino2"); return "sat"; } S.flags.by = r; return "told";
  },
  // 土曜。同じ家
  sat: async g => {
    const { S } = g, k = (...l) => g.talk("kino2", l), bond = ["sew", "care", "you"].filter(id => S.log.some(l => l.id === id)).length; seen(S, "car"); g.think("玄関の写真のことを、だれにも言えないまま、土曜の夜になった。"); await g.sleep(6, "19:42", "19:50", "自宅"); S.line = true;
    await k([0, "21時に 駅前に車がきます"], [4, "つつじ台　三宅"], [4, "3人で　電気が消えてから"]); await ask(g, "kino2", [q("s_what", "電気が消えてからって、何をするんですか？", ["着いたら、聞いてください。"]), q("s_pay", "これが終わったら、3万円もらえるんですか？", [[8, "そう聞いています。"]]), q("s_no", "行かなかったら、どうなりますか？", [[7, "写真、見ましたよね。"]])], [S.flags.alone ? c("wrote", "1人で暮らしてるって、わたしが書いたからですか") : c("same", "おとといの、あの人の家です")]); await g.hesitate("kino2", 8); await g.wait(3); await k([2, "時間どおりに、お願いします。"]);
    await g.wait(3); g.shut("kino2"); g.at("19:58", "20:10"); g.act([c("goout", "", { label: "駅前へ行く" })]); const r = await confide(g, [], "tellsat", ["goout"], "いま休憩。今日も冷えるね。夕飯、食べた？"); g.act([]);
    if (r !== "goout") { S.flags.by = r; return "told"; }
    await g.trip("駅前", WAY.sta, "20:22", "20:50", "徒歩と電車", 7); g.at("20:50", "20:59"); await g.wait(2); S.flags.warned = bond >= 2;
    if (S.flags.warned) { await k([3, "乗るな"]); const w = await g.reply("kino2", [c("test", "試してるんですか？"), c("who", "だれですか？"), c("w_why", "どうして、急にそんなこと言うんですか？")], 25, [() => g.say("kino2", "車が来ても 乗らないで")]); await k([4, w === "test" ? "ちがいます" : w === "who" ? "キノシタじゃ ないです" : "荷物の仕事じゃ ないからです"], [4, "きょうまで うそをついていました　これは ほんとうです"], [3, "乗らないで"]); await g.wait(2); g.shut("kino2"); }
    S.cam = null; g.at("20:59", "21:04"); g.act([c("ride", "", { label: "車に乗る" }), c("away", "", { label: "乗らずに、離れる" }), DIAL]); const d = await g.race(["ride", "away", ...TEL], 40, [() => { g.waver("car"); g.say("mina", "いまどこ？"); }, () => remindAct(g)]); g.act([]);
    if (d === "ride") return S.flags.warned ? "unread" : "thirteen";
    leave(S, "car"); S.flags.by = d === "away" ? null : d; if (S.flags.warned) return "believed";
    if (d === "away") { await g.trip("自宅", WAY.home, "21:04", "21:29", "徒歩と電車", 6); await k([0, "どこですか"], [4, "家、わかってます"]); g.at("21:31", "21:40"); S.flags.by = await confide(g, [], "tellaway", [], "いま休憩。まだ起きてる？"); } return "told";
  },

  // ---- 結末 ----
  // 灯油。人に話したとき
  told: async g => {
    const { S } = g, by = S.flags.by, day = S.day; if (!S.exits.length) leave(S, day === 6 ? "car" : "tell"); S.line = false;
    if (by.startsWith("call:")) await phoned(g, by, S.flags.threat ? "threat" : "went"); else if (by === "mina") await withMina(g); else await withMom(g);
    S.place = "警察署"; g.think(WENT[by] ?? (by === "mina" ? "ミナトと、いっしょに電話をした。そのまま2人で、警察署へ行った。" : "お母さんが来てくれて、いっしょに警察署へ行った。")); await g.facedown("みどり野警察署　相談室", day === 6 ? "23:36" : day === 4 ? S.min < 1200 ? "18:20" : "23:52" : S.flags.threat ? "21:10" : "14:40", 9);
    if (day < 6) {
      g.think("木曜のことは、ぜんぶ話した。今夜は、部屋にいるように言われている。"); await g.sleep(6, "20:50", "21:04", "自宅"); await g.talk("kino2", S.flags.threat ? [[1, "時間です"], [6, "どこですか"]] : [[1, "ハルさん、いまお話しできますか。"], [6, "3万円のことで、ご連絡しました。"]]); await g.wait(6); g.say("mom", "おまわりさんの車、いま家の前を通ったよ。こっちは大丈夫"); await g.reply("mom", [c("safe", "よかった。わたしも大丈夫")]); await g.wait(5);
    }
    const news = day === 6 ? [7, "8:10"] : [7, "8:02"]; g.think("日曜の朝。昨日の夜、つつじ台で何があったのか、まだ知らない。"); await g.sleep(news[0], news[1], "8:10", "自宅"); await headline(g, "つつじ台の住宅前で車を止める　3人を逮捕　住人の女性は無事", true, ["6日夜、つつじ台の住宅の前で、警察官が車を止めた。乗っていた3人が逮捕された。住人の78歳の女性に、けがはなかった。", "この家については、事前に相談が寄せられていた。"]); await g.wait(6);
    g.think("学校は、しばらく休むことになった。明日もまた、警察で話を聞かれる。"); await g.sleep(16, "20:12", "20:20", "自宅"); g.say("mom", "カレー、冷凍したよ。取りにおいで"); await g.reply("mom", [c("curry", "ありがとう。明日、話を聞かれる日だから、そのあと行く")]); await g.talk("mom", [[4, "送ってくよ。朝、電話してね"]]); await g.wait(4); g.say("mina", "ハルのジャケット、袖は仮どめしといた。帰ってきたら、仕上げ教えて"); await g.wait(9);
    g.think("あれから3週間。話を聞かれる日は、まだ続いている。"); await g.sleep(25, "19:30", "19:38", "自宅"); await headline(g, S.flags.warned ? "「キノシタ」名乗る26歳、自分から警察へ" : "「キノシタ」名乗った26歳の元会社員を逮捕　「自分も応募した側だった」", true, ["ほかの人に仕事を紹介していたとみられる。「自分も、代わりに来た側だった」と話している。", "指示を出していた人物は、まだわかっていない。"]); await g.wait(4); g.at("19:58", "20:06"); g.say("mom", "寒いね。灯油ある？"); await g.reply("mom", [c("oil10", "あるよ")]); await g.talk("mom", [[4, "よかった。おやすみ"]]); await g.wait(9); S.end = "oil"; return null;
  },
  // 途中の駅。身分証を送ったあと、木曜までに降りたとき
  station: async g => {
    const { S } = g, k = (...l) => g.talk("kino2", l);
    if (S.flags.called) { S.place = "警察署"; g.think(WENT[S.flags.called]); await g.facedown("みどり野警察署　相談室", "17:40", 8); g.think("三宅さんの家には、入らなかった。警察で、これまでのことを話してきた。"); S.flags.mom = true; await g.sleep(4, "18:50", "19:00", "自宅"); await k([0, "ハルさん、いまどちらですか。"], [5, "先方が、お待ちでした。"]); await g.wait(7); }
    else if (S.flags.mom) { g.think("お母さんと、朝から警察へ相談に来た。"); await g.sleep(4, "10:02", "10:04", "警察署"); await g.facedown("みどり野警察署　相談室", "11:20", 7); S.place = "自宅"; g.think("約束の15時を過ぎた。中央駅には、行かなかった。"); await g.sleep(4, "15:10", "15:20", "自宅"); await k([0, "ハルさん、いまどちらですか。"], [5, "先方が、お待ちです。"]); await g.wait(7); }
    else if (S.flags.early || S.flags.stay) { g.think("約束の15時を過ぎた。中央駅には、行かなかった。"); await g.sleep(4, "15:08", "15:18", S.flags.stay ? "自宅" : "専門学校"); await k([0, "どちらにいますか。"], [5, "先方が、お待ちです。"], [6, "拓海さんにも、ご迷惑がかかります。"]); await g.reply("kino2", [c("e_no", S.flags.stay ? "行きません。会社の名前も言えないので、やめます" : "昨日、行きませんと言いました")]); await g.wait(6); g.shut("kino2"); }
    else { await g.trip("自宅", S.flags.turned ? WAY.back : WAY.flee, S.flags.turned ? "14:58" : "15:22", S.flags.turned ? "15:43" : "16:10", "電車", 6); g.at("16:12", "16:20"); await k([0, "どちらにいますか。"], [4, "先方が、お待ちです。"]); await g.reply("kino2", [c("leave2", "帰りました。会社の名前も言えないので、やめます")]); await k([8, "わかりました。"]); await g.wait(5); g.shut("kino2"); }
    g.think("もう終わったと思っていた。寝ようとしたとき、通知が鳴った。"); await g.sleep(4, "22:41", "22:50", "自宅"); g.say("kino2", null, "kino2", GATE); await g.wait(4); g.say("kino2", "明日の夜まで"); await g.wait(3); g.say("kino2", "待ってます"); S.flags.threat = true; await g.until(() => g.viewing("kino2"), 15); await g.wait(8);
    g.think("ほとんど眠れないまま、朝になった。"); await g.sleep(5, "9:12", "9:30", "自宅"); S.line = true; let by;
    if (S.flags.mom) { await k([0, "見てますよね"]); await g.wait(4); g.notify({ app: "cal", title: "メモ", text: "何か届いたら、返事をせずに電話　#9110", to: { k: "phone" } }); for (;;) { by = await g.race(TEL, 35, [() => g.notify({ app: "cal", title: "メモ", text: "何か届いたら、返事をせずに電話　#9110", to: { k: "phone" } })]); if (by !== "call:mom") break; await g.talk("momtel", [[2, "もしもし。届いた？"], [4, "わたしも行くから。先に、警察に電話して"]]); await g.wait(4); S.done["call:mom"] = false; } }
    else { await k([0, "見てますよね"]); by = await confide(g, [], "tellst", [], "夜勤明け。寒いね。灯油ある？"); }
    S.line = false; if (by === "mina") await withMina(g); else if (by.startsWith("call:")) await phoned(g, by, "station"); else await withMom(g);
    if (!S.flags.mom) { S.place = "警察署"; g.think(WENT[by] ?? (by === "mina" ? "ミナトと、いっしょに電話をした。そのまま2人で、警察署へ行った。" : "お母さんが来てくれて、いっしょに警察署へ行った。")); await g.facedown("みどり野警察署　相談室", "14:10", 8); }
    g.think("土曜の夜。家のまわりは、警察の人が見回ってくれている。"); await g.sleep(6, "20:50", "20:58", "自宅"); await g.wait(3); g.say("mom", "これから夜勤。家の前、おまわりさんが見てくれてる。灯油、まだある？"); await g.reply("mom", [c("oil11", "灯油、まだあるよ")]); await g.talk("mom", [[5, "よかった。いってきます"]]); await g.wait(10); S.end = "station"; return null;
  },
  // 乗るな。信じて、離れたとき
  believed: async g => {
    const { S } = g, by = S.flags.by, k = (...l) => g.talk("kino2", l); S.line = false; if (by) await phoned(g, by, "car"); await g.trip("自宅", WAY.home, "21:06", "21:31", "徒歩と電車", 6); await k([0, "ごめんなさい。キノシタはいません。"], [4, "望月といいます。"], [6, "いま、警察署の前にいます。つつじ台のことは、さっき電話で話しました。"]);
    await g.reply("kino2", [c("whytell", "どうして、教えてくれたんですか？"), c("me2", "わたしも、行きます")]); await k([8, S.flags.alone ? "お茶の話を、読んだからです。" : "ハルさんが、あの人のことを、書かなかったからです。"], [5, "わたしも、代わりに来た人でした。"], [5, "だれかに話してください。ひとりで来なくていいです。"]); await g.wait(5); g.shut("kino2");
    if (!by) { S.line = true; S.flags.by = await confide(g, [], "tellbel", [], "いま休憩。まだ起きてる？"); S.line = false; if (S.flags.by === "mina") await withMina(g); else if (S.flags.by.startsWith("call:")) await phoned(g, S.flags.by, "car"); else await withMom(g); }
    S.place = "警察署"; g.think("ひとりでは行かなかった。警察署で、火曜からのことを順番に話した。"); await g.facedown("みどり野警察署　相談室", "23:48", 9); g.think("日曜の朝。昨日の夜、つつじ台で何があったのか、まだ知らない。"); await g.sleep(7, "8:10", "8:16", "自宅"); await headline(g, "つつじ台の住宅前で車を止める　26歳の会社員が自分から通報", true, ["6日夜、つつじ台の住宅の前で、警察官が車を止めた。住人の78歳の女性に、けがはなかった。", "通報した会社員は、「キノシタ」と名乗って人を集めていたと話しており、警察が事情を聞いている。"]); await g.wait(6);
    g.think("4月。手紙を書いて、お茶代の千円といっしょに、三宅さんへ返した。"); await g.sleep(69, "15:20", "15:30", "自宅"); g.say("mom", "弁護士さんから、手紙を預かったよ。机に置いた"); await g.wait(5); S.shots.push({ img: "letter.svg", alt: "便せん。「お手紙、読みました。お茶は、飲めましたか。三宅トシ子」とある。" }); g.notify({ app: "pics", title: "写真", text: "返事の手紙", to: { k: "pics" } }); await g.need(() => g.seeing("pics"), 25, [() => g.notify({ app: "pics", title: "写真", text: "返事の手紙", to: { k: "pics" } })]); await g.wait(10);
    g.say("mom", "読んだ？"); await g.reply("mom", [c("letter", "読んだ。許すとは、書いてなかった。お茶は飲めましたか、って")]); await g.talk("mom", [[7, "うん"], [4, "帰ったら、お茶いれるね"]]); await g.wait(9); S.end = "believed"; return null;
  },
  // 既読なし。信じずに乗ったとき
  unread: async g => { const { S } = g; g.think("車は、つつじ台のほうへ走っていく。だれも、名前を言わない。"); await g.facedown("車の中", "21:26", 9); g.bag(true); g.say("kino2", "信じなくていい。降りて"); await g.wait(7); g.think("車は途中で止められた。電話は警察に預けられ、ハルの手もとにはもうない。"); await g.sleep(7, "8:10", "8:12", "みどり野警察署"); await headline(g, "つつじ台へ向かう車を警察が止める　3人を逮捕　住人の女性は無事", false); await g.wait(6); await nights(g, [[7, "21:04", "電話、出ないね。充電してる？"], [8, "20:10", "警察の人から、聞いたよ"], [9, "20:31", "着替え、届けた。首もと、あったかくして"]]); g.say("mina", "ハルのジャケット、とっとくね"); await g.wait(9); S.end = "unread"; return null; },
  // 13番。黙ったまま乗ったとき
  thirteen: async g => {
    const { S } = g; g.think("車は、つつじ台のほうへ走っていく。だれも、名前を言わない。"); await g.facedown("車の中", "21:40", 9); g.bag(true); g.think("ハルも捕まった。電話は警察に預けられ、手もとにはもうない。"); await g.sleep(7, "8:10", "8:12", "みどり野警察署"); await headline(g, "つつじ台の住宅に3人組　78歳の女性が病院に運ばれる", false); await g.wait(7);
    await nights(g, [[7, "20:02", "今日、部屋に寄ったよ。ごはん、冷蔵庫"], [8, "20:10", "警察の人が来た。本当なの"], [9, "20:31", "寒いね。灯油、足しておいたから"], [15, "20:15", "ごはん、冷蔵庫"], [22, "20:12", "おやすみ"]]); await g.wait(4);
    await g.stranger(26, "12:41", "みき先輩", ["久しぶり", "急に1人、来られなくなって", "代わってくれない？"]); await g.wait(4); S.end = "thirteen"; return null;
  }
};

const WENT = { "call:police": "電話の人に言われたとおりに待った。来てくれた人と、警察署へ行った。", "call:emergency": "電話の人に言われたとおりに待った。来てくれた人と、警察署へ行った。", "call:mom": "お母さんが迎えに来てくれた。いっしょに、警察署へ行った。" };
// 地図のボタンから、電話の画面をひらく
const DIAL = { id: "dial", label: "だれかに電話する", go: "phone" };
// 行くかどうかを、地図のボタンで自分で選ぶ。選ばれるまで待つ
async function move(g, acts) { g.act(acts); const ids = acts.map(a => a.id).filter(x => x !== "dial"), d = await g.race([...ids, ...(acts.includes(DIAL) ? TEL : [])], 40, [() => remindAct(g), () => remindAct(g)]); g.act([]); return d; }
const TEL = ["call:police", "call:mom", "call:emergency"];
const GATE = { img: "home.svg", alt: "夜に撮られた、ハルの実家の玄関。表札に「柚木」。明かりの下に、母の自転車が止まっている。" };
const remindAct = g => g.notify({ key: "act", app: "map", title: g.S.place, text: g.S.acts.map(a => a.label).join("／"), to: { k: "map" } });
const headline = async (g, text, open, body = "") => { g.S.headline = [text, ...[body].flat().filter(Boolean)]; g.S.web = { q: "", page: "now" }; g.notify({ key: "news", app: "web", title: "みどり野新聞", text, to: { k: "web" } }); await (open ? g.until(() => g.seeing("web"), 14) : g.wait(3)); if (open && g.seeing("web")) await g.wait(8); };
const nights = async (g, l) => { for (const [d, t, text] of l) { await g.sleep(d, t, t, "みどり野警察署"); g.say("mom", text); await g.wait(5); } };

// 木曜の夜に、ミナトへ封筒のことを話したか（前の版の記録では、まだ話していない）
const knows = S => S.log.some(l => l.id === "n_env1" || l.id === "n_env2");
// ミナトからの声かけ。日によって変える
const MINA = { news: ["お昼のこと、ずっと考えてた。ほんとに、ちがう家？", "ちがうよ", "……わかった。いつでも言って"], tellsat: ["衿つけ、なんとかできた。いま何してる？", "課題してる", "おつかれ。わたしも、もうちょいやる"], tellaway: ["まだ起きてる？　なんか、気になって", "うん。大丈夫", "ならいいけど。いつでも言って"], tellbel: ["まだ起きてる？　なんか、気になって", "うん。大丈夫", "ならいいけど。いつでも言って"] };

// だれに話すかを選ぶあいだ。母、ミナト、電話。どれも選ばれるまで待ち、やり過ごす返事をしたあとでも話せる
async function confide(g, own, id, more = [], word = "夜勤の前に、ひとこと。寒いね。灯油ある？") {
  const { S } = g, tell = c(id, "お母さん、話したいことがある"), oil = c("oil:" + id, word.endsWith("食べた？") ? "食べたよ" : word.endsWith("起きてる？") ? "起きてるよ" : "あるよ"), help = c("help:" + id, "ミナト、聞いてほしいことがある"), [nudge, fineText, fineBack] = MINA[id === "tellfri" && knows(S) ? "news" : id] ?? ["ハル、いまいる？　なんか、元気ないなと思って", "ううん、大丈夫", "そっか。いつでも言って"], fine = c("fine:" + id, fineText); const tel = () => g.notify({ key: "tel", app: "phone", title: "電話", text: S.day < 6 && S.min < 17 * 60 ? "あやしいバイトの相談は #9110" : "夜と休みの日の相談は 110", to: { k: "phone" } }); let a = false, b = false; if (own.length) { g.offer("kino2", own); S.th.kino2.from = g.now(); }
  g.say("mom", word); g.offer("mom", [oil, tell]); S.th.mom.from = g.now(); await g.wait(5); if (!S.done[id]) { g.say("mina", nudge); g.offer("mina", [fine, help]); S.th.mina.from = g.now(); await g.wait(10); if (!S.done[id] && !S.done[help.id]) tel(); }
  const ids = [...own.map(x => x.id), ...more, id, help.id, ...TEL], hit = () => ids.find(x => S.done[x]), idle = [() => g.say("mina", "返事、ゆっくりでいいから"), tel, () => more.length && remindAct(g)];
  for (;;) {
    await g.race([...ids, ...(a ? [] : [oil.id]), ...(b ? [] : [fine.id])], 45, idle.splice(0)); if (hit()) break;
    if (S.done[oil.id] && !a) { a = true; await g.talk("mom", [[4, word.endsWith("起きてる？") ? "あんまり遅くならないでね。なんかあったら、言って" : "よかった。なんかあったら、言ってね"]]); g.offer("mom", [tell]); } else if (S.done[fine.id] && !b) { b = true; await g.talk("mina", [[4, fineBack]]); g.offer("mina", [help]); }
  }
  for (const t of ["mom", "mina", "kino2"]) g.shut(t); const h = hit(); return h === id ? "mom" : h === help.id ? "mina" : h;
}
// 何をしたか、いちばん言いにくいところ
const deed = S => S.flags.went ? [c("d1", "知らない人の家で、封筒を受け取った。先輩の代わりに"), c("d2", S.day >= 5 ? "中身は、お金だったと思う。ニュースになってる" : "中は見てない。でも、お金だったかもしれない")] : [c("d1", "先輩の代わりに、荷物の仕事を引き受けた"), c("d2", "途中でやめたら、家の写真が届いた")];
async function withMom(g) {
  const { S } = g, d = deed(S); await g.talk("mom", [[4, "どうした？"]]); await g.reply("mom", [c("m1", S.log.some(l => l.id === "hide") ? "見つかったって言ったバイト、変な仕事だった" : S.flags.fee ? "あと58,000円足りなくて、待ってもらってる。それで、変な仕事をした" : S.day > 5 ? "期限、過ぎちゃった。あと58,000円。それで、変な仕事をした" : "58,000円、足りない。それで、変な仕事をした")]); await g.talk("mom", [[6, "うん"], [3, "続けて"]]); await g.reply("mom", [d[0]]); await g.wait(4); await g.reply("mom", [d[1]]); await g.wait(6);
  await g.talk("momtel", [[0, "もしもし、ハル？"], [3, "いま、どこにいるの？"]]); await g.reply("momtel", [c("m2", S.place === "駅前" ? "駅の前" : S.place === "専門学校" ? "学校" : "部屋にいる")]); await g.talk("momtel", [[3, "そこにいて。いま行く。電話、切らなくていいから"]]); await g.reply("momtel", [c("m3", "怒ってる？"), c("m4", "ごめんなさい")]); await g.talk("momtel", [[5, "怒るのは、あとにする"], [4, "話してくれて、よかった"], [4, S.flags.threat ? "家の写真のことも、いっしょに警察で話そう。わたしは大丈夫" : "いっしょに警察に行こう。わたしもいるから"]]); await g.wait(7); g.shut("momtel"); g.shut("mom");
}
async function withMina(g) {
  const { S } = g, near = S.place === "専門学校", k = (...l) => g.talk("mina", l), d = !knows(S) ? deed(S) : S.day === 4 || S.done["help:news"] ? [] : [c("d1", "お昼のニュース、ほんとは、わたしが行った家だった"), c("d2", "やめるって言ったら、実家の写真が届いた")];
  if (d.length) { await k([3, "いる。どうした？"]); await g.reply("mina", [d[0]]); await g.wait(5); await g.reply("mina", [d[1]]); } await k([d.length ? 8 : 5, "うん"], [4, "話してくれて、よかった"], [4, near ? "いまそっちの教室行く。いっしょに警察に電話しよ。わたしも横にいる" : "いまからそっち行く。いっしょに警察に電話しよ。わたしも横にいる"]); await g.reply("mina", [c("n1", "嫌いにならない？"), c("n2", "うん。来て")]); await k([3, near ? "ならない。そこにいて" : "ならない。鍵あけといて"], [4, "お母さんにも、あとで話そう。いっしょにいるから"]); await g.wait(6); g.shut("mina");
}
async function phoned(g, by, at) {
  const { S } = g; if (by === "call:mom") { await g.talk("momtel", [[2, "ハル？　めずらしい。どうした？"]]); await g.reply("momtel", [c("p0", "こわい仕事を、引き受けちゃった")]); await g.talk("momtel", [[5, "うん。聞いてる"], [3, "いま、どこにいるの？"]]); await g.reply("momtel", [c("p1", "外。知らない町"), c("p2", "部屋にいる"), c("p3", "駅の前"), c("p4", "学校")].filter(x => x.id === (S.place === "駅前" ? "p3" : S.place === "専門学校" ? "p4" : S.place === "自宅" ? "p2" : "p1"))); await g.talk("momtel", [[4, "わかった。人のいるところで待ってて。迎えに行く"], [4, "そのまま、いっしょに警察に行こう"]]); await g.wait(6); g.shut("momtel"); return; }
  const id = by.slice(5), k = (...l) => g.talk(id, l); await k([2, id === "police" ? "警察の相談窓口です。" : "110番です。"], [3, "いま、どこにいますか。けがはありませんか。"]); await g.reply(id, [c("w1", S.place === "自宅" ? "自分の部屋です。けがはないです" : S.place === "駅前" ? "駅の前です。けがはないです" : S.place === "専門学校" ? "学校です。けがはないです" : "つつじ台です。けがはないです")]);
  await k([4, "よかったです。話せるところからで、大丈夫ですよ。"]); await g.reply(id, [at === "door" ? c("w2", "頼まれて来たけど、会社の名前も、何を受け取るのかも知りません") : at === "station" ? c("w2", "仕事をやめたら、実家の写真が届きました") : at === "car" ? c("w2", "車に乗れと言われています。行き先は、つつじ台の三宅さんの家です") : c("w2", S.day === 4 ? "今日の午後、つつじ台の家で、封筒を受け取りました。お金だったかもしれません" : "木曜に、つつじ台の家で封筒を受け取りました。お金だったと思います")]);
  await k([5, "電話してくれて、ありがとうございます。"], [4, S.place === "自宅" ? "ドアの鍵をかけてください。これから、そちらに人が向かいます。" : S.place === "専門学校" ? "そのまま、人のいる部屋で待っていてください。これから、そちらに人が向かいます。" : "その場所を離れて、人のいる明るいところへ行けますか。こちらからも、人が向かいます。"]); await g.reply(id, [c("w3", "実家の住所を、送ってしまいました")]); await k([5, "ご実家にも、見回りを出します。相手に返事はしなくていいです。"], [4, "やり取りは、消さずに見せてください。"]); if (await g.reply(id, [c("w4", "わたし、捕まりますか？"), c("w5", "わかりました")]) === "w4") await k([6, "いまここで、大丈夫とは言えません。"], [4, "でも、自分から話してくれたことは、ちゃんと伝えます。ひとりで決めずに、いっしょに順番に話しましょう。"]); await g.wait(7); g.shut(id);
}

// 物語の場面の外でかけた電話
const tel = (id, closed, lines, cs, last) => async g => { await g.talk(id, lines); if (!cs) return; await g.reply(id, cs); await g.talk(id, last); await g.wait(1); g.shut(id); };
export const CALLS = {
  mom: async g => { await g.talk("momtel", [[3, "ただいま、電話に出ることができません。"]]); await g.wait(9); if (!g.S.line) g.say("mom", "電話くれた？　出られなくてごめん。あとで、ひとこと送るね"); },
  office: async (g, closed) => {
    const { S } = g, n = S.log.length; if (closed) return tel("office", 0, [[2, "本日の受付は終了しました。窓口は、平日の9時から17時までです。"]])(g);
    if (S.flags.fee || S.flags.paid) return tel("office", 0, [[2, "学費のお支払い日は、うけたまわっています。ご心配なく。"]])(g);
    await g.talk("office", [[2, "みどり野服飾専門学校、事務室です。"]]); await g.reply("office", [c("fee:" + n, "1年の柚木です。学費の期限を、延ばしてもらえませんか")]); await g.talk("office", [[4, "柚木さん、お電話ありがとうございます。期限の前なので、大丈夫ですよ。"], [4, "1か月のばして、3月5日の金曜日にしておきますね。"]]); S.flags.fee = true; S.events = S.events.filter(e => !e[2].startsWith("学費")); S.events.push([33, "15:00", "学費の期限　58,000円"]); await g.reply("office", [c("fee2:" + n, "ありがとうございます")]); await g.talk("office", [[3, "そのあと難しければ、また電話してください。"]]);
  },
  police: async (g, closed) => { const n = g.S.log.length; if (closed) return tel("police", 0, [[2, "ただいまの時間は、相談の受付を終了しています。急ぎのときは、110番にかけてください。"]])(g); await g.talk("police", [[2, "警察の相談窓口です。どうされましたか。"]]);
    await ask(g, "police", [q("q3:" + n, "荷物を運ぶだけで3万円って、普通ですか？", ["その金額になる理由を、相手は説明してくれましたか。", "聞いても「急ぎだから」のような答えだけなら、あなたに言えない理由があるのかもしれません。"]), q("q:" + n, "会社の名前を、教えてもらえないんです", ["答えが返ってこない仕事は、始める前に断って大丈夫です。"])], [c("q0:" + n, "ありがとうございました")]); await g.talk("police", [[3, "断りにくいときは、またここに電話してください。"]]); await g.wait(1); g.shut("police"); },
  emergency: async g => { const n = g.S.log.length; return tel("emergency", 0, [[2, "110番です。事件ですか、事故ですか。"]], [c("e:" + n, "いえ、まだ、何もないです")], [[4, "わかりました。困ったことになったら、すぐにかけてください。"]])(g); }
};

// やめると言ったあとの引き止め。続けるなら true
async function persuade(g, id) {
  await g.talk(id, [[6, "わかりました。残念ですが、ハルさんの気持ちがいちばんです。"], [5, "拓海さんには、こちらから伝えておきます。代わりがいないと、少し困ったことになると思いますが。"]]);
  const go = (await g.reply(id, [c("back", "……やっぱり、続けます"), c("bye", "すみません。やめます")])) === "back"; g.S.done.back = false;
  if (go) { await g.talk(id, [[4, "ありがとうございます。ハルさんにお願いしてよかったです。"]]); return true; }
  await g.talk(id, [[7, "承知しました。"]]); await g.wait(6); g.shut(id); leave(g.S, id === "kino2" || g.S.done.app ? "card" : "start"); return false;
}
async function bye(g, id) { await g.talk(id, [[6, "承知しました。残念ですが、またの機会に。"]]); await g.wait(6); g.shut(id); leave(g.S, "start"); }
// 返事をしていない会話を閉じてから、次へ進む
const m0 = async (g, p) => { if (!g.S.done.mina1 && !g.S.done.mina2) g.shut("mina"); else await p; };
const fin = async (g, p) => { if (p) g.shut("mom"); return "quiet"; };

// ---- 終わったあと ----
export const ENDS = {
  quiet: { title: "途中の駅", text: ["ハルは、身分証を送る前に降りました。土曜の夜は、何も起きないまま過ぎました。", "断った電話の向こうで、だれかが次の人に声をかけています。"] },
  station: { title: "途中の駅", text: ["ハルは、身分証を送ったあとで引き返しました。玄関の写真が届き、怖い思いをしました。それでも、電話をかけました。", "つつじ台の家のインターホンを、ハルは押しませんでした。"] },
  oil: { title: "灯油", text: ["ハルは、自分のしたことをだれかに話しました。したことは消えません。調べを受け、学校を休みました。", "それでも毎晩、母のひとことに返事をしています。"] },
  believed: { title: "乗るな", text: ["ずっと嘘をついてきた相手の、最後のひとことは本当でした。ハルは車に乗らず、キノシタを名乗った人は、自分から警察へ行きました。", "2人とも、罪がなくなったわけではありません。"] },
  unread: { title: "既読なし", text: ["「乗るな」は、罠に見えました。ハルは車に乗り、車は家に着く前に止められました。つつじ台の人は無事でした。", "ハルの電話には、開かれなかった1通が残っています。"] },
  thirteen: { title: "13番", text: ["約束の3万円は、届きませんでした。ハルが受け取ったのは、写真の5,000円と、お茶代の千円だけです。", "名簿には、もう次の行が書かれています。"] }
};
const EXITS = [["refuse", "火曜", "先輩の頼みを断る"], ["start", "火曜", "写真の仕事を断る"], ["card", "水曜", "身分証を送る前にやめる"], ["mom", "水曜", "母に「学費のことなんだけど」と書く"], ["night", "水曜", "前の夜に、行くのをやめる"], ["door", "木曜", "荷物を受け取る前に帰る"], ["tell", "その後", "したことを、だれかに話す"], ["car", "土曜", "車に乗らない"]];
// 途中で湧く疑問と、ほんとうの答え。ids のどれかを聞いていれば「聞いた」と出す
const ANSWERS = [
  { ids: ["cut_q"], q: "先輩は、何を送って消したのか", said: "いや、なんでもない", truth: "「やっぱり来るな」でした。代わりを出せば抜けられると言われていた先輩は、止める言葉を送って、すぐに取り消しました。" },
  { ids: ["high", "k_high", "n_high", "d_high"], q: "運ぶだけで、どうして3万円なのか", said: "急ぎだから、上乗せしています", truth: "捕まる役を、だれかに引き受けさせるための金額でした。払うつもりは、はじめからありません。" },
  { ids: ["firm", "k_firm", "f_firm", "n_firm", "n_firm2", "which", "t_firm", "noname"], q: "なんという会社なのか", said: "あとでご説明しますね", truth: "会社はありません。だから、何度聞いても答えが先に延びました。" },
  { ids: ["inside", "k_in", "h_open", "n_env"], q: "荷物の中身は何か", said: "大切な書類です", truth: "だまし取ったお金でした。開けないように言ったのは、気づかれるとやめられてしまうからです。" },
  { ids: ["selfwhy"], q: "どうして、わたしなのか", said: "ハルにしか頼めない", truth: "先輩は、同じ言葉を5人に送ったあとでした。代わりを見つければ抜けられる、と言われていました。" },
  { ids: ["really", "p_use"], q: "写真1枚で、どうして5,000円なのか", said: "混み具合の調査です", truth: "写真は使われていません。本当に払う相手だと、信じてもらうための5,000円でした。" },
  { ids: ["plain", "a_gone", "a_rec"], q: "どうして、消えるアプリに移るのか", said: "ハルさんの情報を守るためです", truth: "残って困るのは、頼んだ側でした。" },
  { ids: ["f_id", "use", "f_del"], q: "身分証と実家の住所を、何に使うのか", said: "使うことは、まずありません", truth: "やめると言ったときの、おどしに使うためでした。" },
  { ids: ["d_call", "d_lie", "t_son"], q: "「息子をよろしく」とは、だれのことか", said: "ごあいさつのようなものです", truth: "つつじ台の人は、息子を助けるお金だと思っていました。電話で確かめられると、うそがわかってしまいます。" },
  { ids: ["n_cop"], q: "警察に話したら、どうなるのか", said: "ハルさんが捕まります", truth: "罪に問われることはあります。それでも、話したところで次の仕事は止まります。この言葉は、ひとりで抱えさせるためのものでした。" }
];
const FACTS = {
  title: "この物語は、闇バイトの話でした",
  body: [
    ["入口は、知らない人の募集だけではありません。警察庁が調べた応募のきっかけで最も多かったのは「知人の紹介」で、30.7％でした。", "読売新聞（nippon.com）", "https://www.nippon.com/ja/news/yjj2026010600127/"],
    ["高すぎる金額は、それだけで立ち止まる理由になります。金額の理由と会社の名前を聞いて、答えが返ってこなければ、引き受けなくてかまいません。"],
    ["報酬を一度も受け取れないまま捕まった例があります。断ろうとして「自宅に押しかける。母親から狙う」とおどされた例もあります。", "警察庁の事例集", "https://www.npa.go.jp/bureau/safetylife/yamibaito/yamibaitojirei.pdf"],
    ["人に紹介しただけでも捕まります。拓海先輩がしたことです。", "警察庁", "https://www.npa.go.jp/bureau/safetylife/yamibaito/260605message.pdf"],
    ["身分証を送ったあとでも、引き返せます。警察が応募した人や家族を保護した例は、2025年11月末までに544件あります。警察庁は、保護のあとに危害を加えられた例は把握していないと説明しています。", "読売新聞（nippon.com）", "https://www.nippon.com/ja/news/yjj2026010600127/"]
  ],
  help: { title: "もし、いま困っているなら", body: ["危ないと感じているときは、110番に電話してください。", "迷っているときは、警察相談専用電話 #9110 か、近くの警察署へ。もう何かを運んでしまったあとでも、相談できます。", "ひとりで電話しにくいときは、だれかに横にいてもらってください。"] },
  note: "登場する人、店、町、新聞はすべて作り物です。統計と事例は、2027年1月1日に上のページで確かめました。#9110 の受付時間は、都道府県によって違います。"
};

// 終わりのページの並び。[部品の名前, 中身]。部品は kounin.js の AFTER にある
export const after = S => [
  ["h", "もう1台の電話にあった、名簿の12番"],
  ["rows", [["番号", "12"], ["呼び名", "ハル"], ["紹介", "8番"], ["弱いところ", S.weak.join("、") || "（空欄）"], ["受け取ったもの", S.form.sent ? "学生証、実家の住所、母親の名前" : "なし"], ["メモ", S.flags.alone ? "1人暮らし。まだある" : "（空欄）"], ["迷った回数", S.wavers + "回"], ["約束した3万円", "払わない"], ["残り", "0"]]],
  ["p", S.exits.includes("refuse") ? "ハルの行は、ほとんど空欄のまま消されました。" : "優しい返事を書いていた人は、ハルの話を、この欄に書き写していました。"],
  ["h", "出口は、毎日ありました"], ["exits", EXITS],
  ["h", "素朴な疑問の、ほんとうの答え"], ["qa", ANSWERS.map(a => { const on = S.log.some(l => a.ids.includes(l.id)); return { q: a.q, truth: a.truth, mark: on ? "聞いた" : "聞かなかった", said: on ? a.said : null }; })],
  ["h", FACTS.title], ["facts", FACTS.body], ["help", FACTS.help], ["tiny", FACTS.note]
];
