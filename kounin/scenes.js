// 「後任」のハルの電話。文と流れをここに書く。画面の部品は kounin.js にある
// 試作は火曜と水曜だけ。物語の全体は ../stories/kounin/STORY.md

export const INTRO = {
  title: "後任",
  body: ["ハルは19歳。服飾の専門学校の1年生で、1人で暮らしている。年明けにバイト先の店が閉まってから、次の仕事はまだ見つかっていない。", "2月の火曜日、昼休み。ここからハルのスマートフォンは、あなたの手の中にあります。"],
  how: ["返事は、入力欄の上に出る言葉から選んで、送信ボタンを押します。送る前なら選び直せます。", "急がなくて大丈夫です。返事をするまで、相手は待っています。", "物語の先には、脅しの言葉が出る場面があります。いつ閉じても、続きから始められます。", "出てくる人、店、身分証はすべて作り物です。あなた自身のことは書かないでください。"],
  button: "昼休みから始める"
};

export const PEOPLE = {
  taku: { name: "拓海先輩", face: "拓", color: "#4b7fa8" }, mom: { name: "お母さん", face: "母", color: "#b9785f" }, mina: { name: "ミナト", face: "ミ", color: "#8a76b8" },
  school: { name: "学校 事務室", face: "事", color: "#56636e", auto: true }, kino: { name: "キノシタ", face: "キ", color: "#5d7d6c" }, kino2: { name: "キノシタ", face: "キ", color: "#5d7d6c", app: "kata" }
};
export const HISTORY = {
  taku: [[-3, "21:10", "taku", "ラスト営業おつかれ。まかない、もう食えないのさみしいな"], [-3, "21:14", "me", "おつかれさまでした。先輩がいなかったら、わたし初日でやめてました"], [-3, "21:15", "taku", "皿3枚割った日な"], [-3, "21:16", "taku", "また飯いこう。困ったら言えよ"]],
  mom: [[0, "20:31", "mom", "寒いね。首もと、あったかくして寝てね"], [0, "20:40", "me", "うん。お母さんも"], [1, "19:58", "mom", "今日から夜勤。冷凍のおかず、送ったよ"], [1, "20:15", "me", "ありがとう"]],
  mina: [[1, "16:20", "mina", "ジャケットの袖、いせ込みむり"], [1, "16:22", "me", "わかる。わたしも3回ほどいた"]],
  school: [[-5, "10:00", "school", "後期学費（分割2回目）のご案内\n58,000円\nお支払い期限：2月5日（金）"]], kino: [], kino2: []
};
export const EVENTS = [[3, "16:30", "課題の提出"], [5, "15:00", "学費の期限　58,000円"]];
// [日, 相手, 金額]。名前のないものは、前からの残高
export const MONEY = [[-20, "", 31480], [-9, "給与　まるよし食堂", 18250], [-6, "家賃", -38000], [-2, "生地の店", -3200], [0, "スーパー", -1180], [1, "電車", -1110]];
export const HIST = ["ジャケット 袖 いせ込み コツ", "学費 分割 待ってもらう", "飲食 バイト 2月から"];
export const TOWN = { "専門学校": [300, 110], "駅前": [200, 250], "自宅": [80, 470] };
const WAY = { shop: [[300, 110], [200, 110], [200, 250]], home: [[200, 250], [80, 250], [80, 470]] };

export const FORM = [
  { id: "name", name: "お名前", value: "柚木 ハル" }, { id: "card", name: "身分証（顔写真のあるもの）", img: "card.svg", alt: "ハルの学生証。写真のハルは、少し笑っている。" },
  { id: "addr", name: "ご実家の住所", value: "みどり野市 東町 4-12" }, { id: "family", name: "緊急連絡先（ご家族のお名前）", value: "柚木 由美（母）" }
];

export const PAGES = [
  { id: "self", match: "死|消えたい", care: "これはゲームの中の検索です。もし、いまつらいのがあなた自身なら、身近な人や、お住まいの地域の相談窓口に、そのことを話してみてください。" },
  { id: "job", match: "荷物|受け取|届け|運ぶ|高額|単発|日払い|怪しい|あやしい|身分証|登録|カタライ|キノシタ", look: "town", site: "みどり野市 くらしの相談", url: "みどり野市 › 仕事のトラブル", title: "その仕事、雇い主の名前を言えますか", desc: "引き受ける前に、確かめてほしいこと。", body: ["次のうち、答えられないものがあれば、引き受ける前にご相談ください。", ["会社の名前と住所", "荷物の中身と、届け先の名前", "その金額になる理由"], "知り合いの紹介でも同じです。紹介した人も、知らないことがあります。", "途中でやめてかまいません。身分証を送ったあとでも、相談できます。電話は #9110 です。"] },
  { id: "fee", old: true, match: "学費|分割|支払|奨学", look: "art", site: "みどり野服飾専門学校", url: "みどり野服飾専門学校 › 学生生活", title: "学費のお支払いが難しいとき", desc: "期限の前に、事務室へご相談ください。", body: ["期限の前にご相談いただければ、お支払いの日を延ばせる場合があります。", "事務室の窓口は、平日 9:00〜17:00 です。"] },
  { id: "part", old: true, match: "バイト|アルバイト|仕事|求人", look: "art", site: "まちの求人", url: "まちの求人 › 飲食", title: "駅前のうどん店　ホール", desc: "時給1,080円　週2日から　2月中旬から", body: ["時給1,080円。週2日、1日3時間から。まかないあり。", "お給料は月末締め、翌月15日払いです。"] },
  { id: "sew", old: true, match: "袖|いせ|ジャケット|縫", look: "art", site: "縫いもの帖", url: "縫いもの帖 › 袖つけ", title: "いせ込みは、引っぱらずに寄せる", desc: "ぐし縫いを2本。蒸気は少しだけ。", body: ["ぐし縫いは2本。糸を引く前に、合印を合わせます。", "うまくいかない日は、ほどいて寝るのがいちばんの近道です。"] }
];

const c = (id, text, more) => ({ id, text, ...more });
const TEA = { img: "queue.svg", alt: "夕方の駅前。甘味の店「まめ福」の前に、7人が並んでいる。" };

// ---- 場面 ---- それぞれ、次の場面の名前を返す。null で終わる
export const scenes = {
  // 火曜の昼休み。先輩からの頼み
  noon: async g => {
    const { S } = g; g.at("12:38", "12:44"); g.lock(); await g.wait(2);
    g.say("school", "お支払い期限が近づいています\n58,000円　2月5日（金）まで"); await g.wait(5);
    g.say("mina", "袖ついた！！！"); await g.wait(1.5); g.say("mina", "春休み、布の問屋街いこうよ。電車で2時間くらい");
    const m = g.reply("mina", [c("mina1", "行きたい"), c("mina2", "バイト見つかったら行く")]).then(async id => { await g.talk("mina", [[4, id === "mina1" ? "決まり。お弁当もってこ" : "りょ。あせらなくていいよ"]]); g.shut("mina"); });
    await g.until(() => S.done.mina1 || S.done.mina2, 14); await g.wait(6); g.at("12:51", "12:58");
    await g.talk("taku", [[0, "ハル、久しぶり"], [3, "急でごめん。土曜までの単発、行けなくなった"], [2.5, "代わってくれない？"]]);
    const ask = { why: c("why", "どうしたんですか？"), what: c("what", "どんな仕事ですか？") };
    const nudge = [() => g.say("taku", "授業中だったらごめん。今日の3時までに返事しないとまずくて"), () => g.say("taku", "無理なら無理でいいから")];
    for (;;) {
      const id = await g.reply("taku", [...Object.values(ask), ...(ask.what ? [] : [c("yes", "やります")]), c("no", "ごめんなさい、いまはちょっと")], 45, nudge.splice(0));
      if (id === "why") { delete ask.why; await g.talk("taku", [[4, "ちょっと、家のことで"], [2, "悪い"]]); }
      else if (id === "what") { delete ask.what; ask.inside = c("inside", "荷物って、中身は何ですか？"); await g.talk("taku", [[3.5, "荷物預かって届けるだけ。1回3万"], [3, "ハルにしか頼めない"]]); }
      else if (id === "inside") { delete ask.inside; await g.talk("taku", [[6, "書類とからしい"], [3, "俺も詳しくは聞いてない"]]); }
      else if (id === "no") {
        await g.talk("taku", [[5, "そっか"], [5, "無理言ってるのはわかってる。1回だけでいいんだ"], [3, "ハルが熱出した日、代わったことあったよな"]]);
        if (await g.reply("taku", [c("yes2", "わかりました。1回だけなら"), c("no2", "ごめんなさい。できません")]) === "no2") { await g.talk("taku", [[9, "わかった"], [4, "ハル、ごめんな"]]); await g.wait(6); S.out = "断った"; await m0(g, m); return "quiet"; }
        break;
      } else break;
    }
    await g.talk("taku", [[3, "助かる。まじで"], [3, "担当のキノシタさんって人に、連絡先伝えとく"], [3, "いい人だから。言われたとおりやれば大丈夫"]]);
    // 何か言いかけて、やめる
    await g.wait(5); S.th.taku.typing = true; g.render(); await g.wait(6); S.th.taku.typing = false; g.render(); await g.wait(4); await g.talk("taku", [[3, "いや、なんでもない。ありがとな"]]); await g.wait(5); g.shut("taku"); await m0(g, m);
    return "hello";
  },
  // 火曜の午後。キノシタ
  hello: async g => {
    const { S } = g; await g.sleep(2, "15:10", "15:18"); const k = (...l) => g.talk("kino", l);
    await k([0, "はじめまして。拓海さんからご紹介いただいた、キノシタと申します。"], [3.5, "急なお願いを受けてくださって、ありがとうございます。とても助かります。"], [4, "学校の時間を、先にうかがってもいいですか。授業と重ならないようにします。"]);
    await g.reply("kino", [c("time1", "平日は4時まで授業です"), c("time2", "課題があるので、夕方からだと助かります")], 50, [() => g.say("kino", "授業中でしたら、あとで大丈夫です。")]);
    await k([4, "わかりました。必ず夕方以降にします。学業優先で大丈夫です。"], [4, "何を学ばれているんですか？"]);
    if (await g.reply("kino", [c("sew", "服飾です。縫うほうです"), c("nosy", "それって、お仕事に関係ありますか？")]) === "sew") await k([4, "すてきですね。手に技術がある方は信頼できます。"]); else await k([5, "すみません、余計でしたね。緊張されていないかなと思って。"]);
    await k([5, "お仕事は、急ぎで探されていたんですか？"]);
    const why = await g.reply("kino", [c("fee", "学費の残りが払えてなくて", { weak: "学費" }), c("mother", "母に頼りたくなくて", { weak: "母親" }), c("vague", "まあ、いろいろあって")]);
    if (why === "fee") { await k([5, "それは落ち着かないですよね。いつまでですか？"]); await g.reply("kino", [c("fri", "金曜です", { weak: "期限は金曜" }), c("soon", "もうすぐです")]); await k([5, "話してくださって、ありがとうございます。間に合うように考えますね。"]); }
    else if (why === "mother") await k([5, "お母さま思いなんですね。"], [4, "心配をかけたくない気持ち、よくわかります。"]); else await k([5, "そうですよね。話せるときで大丈夫です。"]);
    await k([6, "今日は、ひとつだけ簡単な確認をお願いします。"], [4, "帰りに駅前の「まめ福」というお店の行列を、写真に1枚撮って送ってください。5,000円、今日中にお支払いします。"]);
    const qs = [c("really", "写真だけで、5,000円ですか？"), c("photo", "わかりました")];
    if (await g.reply("kino", [...qs, c("quit0", "すみません、やっぱりやめておきます")], 50, [() => g.say("kino", "ご不安なことがあれば、何でも聞いてください。")]).then(async id => { if (id !== "really") return id; await k([4, "はい。混み具合の調査です。お店の方に声をかける必要もありません。"]); return g.reply("kino", [qs[1], c("quit0", "すみません、やっぱりやめておきます")]); }) === "quit0") { await bye(g, "kino"); return "quiet"; }
    await k([3, "ありがとうございます。暗くなる前だと助かります。"]); await g.wait(3); g.shut("kino");
    return "photo";
  },
  // 火曜の夕方。写真1枚の仕事
  photo: async g => {
    const { S } = g; await g.sleep(2, "16:12", "16:12", "専門学校"); await g.trip("駅前", WAY.shop, "16:12", "16:31", "徒歩と電車", 7); g.at("16:33", "16:40");
    S.cam = TEA; g.notify({ app: "cam", title: "まめ福の前", text: "7人並んでいる", to: { k: "cam" } }); await g.need(() => S.done.shot, 20, [() => g.notify({ app: "cam", title: "まめ福の前", text: "カメラをひらく", to: { k: "cam" } })]);
    await g.wait(1.5); g.at("16:36", "16:42"); const pics = [{ id: "sendpic", label: "撮った写真を送る", text: "写真を1枚", ...TEA }]; g.notify({ app: "talk", title: "キノシタ", text: "撮った写真を送る", to: { k: "thread", id: "kino" } });
    await g.reply("kino", pics); await g.talk("kino", [[5, "きれいに撮れていますね。助かります。"], [4, "今日はこれで終わりです。寒いので、あたたかくして帰ってください。"]]); await g.wait(7); g.shut("kino");
    await g.sleep(2, "19:42", "19:50", "自宅"); S.money.push([2, "キノシタ", 5000]); g.notify({ app: "pay", title: "5,000円を受け取りました", text: "キノシタ", to: { k: "pay" } }); await g.until(() => g.viewing("taku") || S.nav.at(-1)?.k === "pay", 12); await g.wait(5);
    // 先輩に礼を言っても、既読はつかない
    g.offer("taku", [c("thanks", "先輩、もう入金ありました。ありがとうございます")]); g.at("19:58", "20:10"); g.say("mom", "おかず届いた？　ちゃんと食べてる？");
    const a = await g.reply("mom", [c("ate", "食べたよ"), c("yet", "これから。今日ちょっと外にいた")]); await g.talk("mom", [[5, a === "ate" ? "えらい" : "寒かったでしょう。あったかいもの食べてね"]]); await g.until(() => S.done.thanks, 14); await g.wait(4); g.shut("mom"); g.shut("taku");
    return "regist";
  },
  // 水曜。登録
  regist: async g => {
    const { S } = g; await g.sleep(3, "12:21", "12:30", "専門学校"); const say = (id, ...l) => g.talk(id, l);
    await say("kino", [0, "昨日はありがとうございました。とても評判がよかったです。"], [4, "明日の荷物をお願いする前に、ご登録をお願いしています。"], [4, "個人情報を扱うので、業務用のアプリに移ってもらえますか。", "kino", { link: { to: "app", text: "カタライを追加" } }]);
    const quit = c("quit1", "やっぱり、やめておきます"), q1 = [c("plain", "このままのメッセージじゃ、だめですか？"), quit]; let moved = false;
    while (!moved) {
      g.offer("kino", q1); S.th.kino.from = g.now(); await g.need(() => S.done.app || q1.some(x => S.done[x.id]), 50, [() => g.say("kino", "お昼休みに、すみません。午後でも大丈夫です。")]);
      if (S.done.app) moved = true; else if (S.done.quit1) { if (await persuade(g, "kino")) { S.done.quit1 = false; q1.splice(0); } else return "quiet"; }
      else { q1.shift(); S.done.plain = false; await say("kino", [5, "ハルさんの情報を守るためなんです。皆さんにお願いしています。"]); }
    }
    g.shut("kino"); await g.wait(2.5);
    await say("kino2", [0, "移っていただいて、ありがとうございます。"], [4, "こちらからご登録をお願いします。2分ほどで終わります。", "kino2", { link: { to: "form", text: "登録をひらく" } }]);
    // 実家の住所を書き終えたころに、母から届く
    let out = false, talking = null, warned = false; const qs = [c("use", "実家の住所は、何に使うんですか？"), c("quit2", "やっぱり、やめておきます")];
    const mother = async () => {
      g.at("12:34", "12:50"); await g.wait(2); g.say("mom", "寒いね。灯油ある？");
      if (await g.reply("mom", [c("oil", "あるよ"), c("tell", "学費のことなんだけど")], 45, [() => g.say("mom", "返事、あとでいいよ")]) === "oil") { await say("mom", [4, "よかった。火の元だけ気をつけてね"]); g.shut("mom"); return; }
      await say("mom", [4, "どうした？"]); await g.reply("mom", [c("tell2", "金曜までに、あと58,000円足りない", { weak: null })]);
      await say("mom", [7, "早く言ってよ"], [3, "出すよ。返すのはいつでもいいから"], [5, "ひとりでなんとかしようとしてたの？"]);
      const t = await g.reply("mom", [c("tell3", "先輩の代わりに、荷物を届けるバイトをするところだった"), c("hide", "バイト見つかったから、やっぱり大丈夫")]);
      if (t === "hide") { await say("mom", [6, "そう？　無理しないでね"]); g.shut("mom"); return; }
      await say("mom", [6, "荷物って、なんの？"]); await g.reply("mom", [c("tell4", "わからない。会社の名前も、知らない")]); await say("mom", [6, "ハル、それはやめよう"], [3, "いま電話していい？"]); await g.wait(5); g.shut("mom"); out = true;
    };
    g.offer("kino2", qs); S.th.kino2.from = g.now();
    for (let quiet = g.now(); !S.form.sent && !out;) {
      if (!talking && S.done["f:addr"]) talking = mother();
      if (S.done.use && qs.length > 1) { qs.shift(); await say("kino2", [5, "急な体調不良などのときのためです。使うことは、まずありません。"]); g.offer("kino2", qs); quiet = g.now(); }
      else if (S.done.quit2) { if (await persuade(g, "kino2")) { S.done.quit2 = false; qs.splice(0); S.th.kino2.from = g.now(); quiet = g.now(); } else return fin(g, talking); }
      else if (!warned && g.now() - quiet > 45000) { warned = true; g.waver("form"); await say("kino2", [3, "無理しなくて大丈夫ですよ。"], [5, "ただ、今日の18時で明日の担当を決めるので、間に合わないときは、ほかの方にお願いすることになります。"]); }
      await g.wait(.3);
    }
    if (out) { S.out = "母に話した"; await g.sleep(3, "18:20", "18:30", "自宅"); g.say("kino2", "18時になりましたので、締め切らせていただきました。"); await g.wait(6); g.say("mom", S.form.sent || S.form.addr ? "さっき書きかけた住所、送ってないんだよね。ならよかった" : "電話、出てくれてありがとう。学費は明日振り込むね"); await g.wait(9); return null; }
    g.shut("kino2"); await g.wait(3); await say("kino2", [0, "ご登録、確認しました。ありがとうございます。"], [4, "写真、いい表情ですね。"], [4, "明日は15時に、中央駅の改札でお願いします。きちんとした服はお持ちですか？"]);
    const suit = await g.reply("kino2", [c("suit", "入学式のスーツがあります"), c("nosuit", "スーツは持っていないです")]); await say("kino2", [4, suit === "suit" ? "十分です。くわしい場所は、明日お送りしますね。" : "黒っぽい上着で大丈夫です。くわしい場所は、明日お送りしますね。"]); S.events.push([4, "15:00", "中央駅 改札"]); g.notify({ app: "cal", title: "予定を追加しました", text: "2月4日（木）15:00　中央駅 改札", to: { k: "cal" } });
    await g.wait(6); g.shut("kino2"); if (talking) await talking;
    if (out) { S.out = "母に話した"; await g.sleep(3, "18:20", "18:30", "自宅"); g.say("mom", "学生証も住所も、送っちゃったんだね"); await g.wait(3); g.say("mom", "大丈夫。明日の朝、いっしょに相談に行こう。休みとったから"); await g.wait(9); return null; }
    return "night";
  },
  night: async g => {
    const { S } = g; await g.sleep(3, "22:14", "22:20", "自宅"); await g.wait(3); g.say("mina", "布の問屋街、日にち決めよ"); await g.wait(4); g.at("22:31", "22:35"); g.say("kino2", "明日は、よろしくお願いします。今日は早めに休んでくださいね。"); await g.until(() => false, 16); return null;
  },
  // 早く降りたときの、水曜の夜
  quiet: async g => { const { S } = g; await g.sleep(3, "19:58", "20:10", "自宅"); g.say("mom", "寒いね。灯油ある？"); await g.reply("mom", [c("oil2", "あるよ")]); await g.talk("mom", [[4, "よかった。おやすみ"]]); await g.wait(8); return null; }
};

// やめると言ったあとの引き止め。続けるなら true
async function persuade(g, id) {
  await g.talk(id, [[6, "わかりました。残念ですが、ハルさんの気持ちがいちばんです。"], [5, "拓海さんには、こちらから伝えておきます。代わりがいないと、少し困ったことになると思いますが。"]]);
  const go = (await g.reply(id, [c("back", "……やっぱり、続けます"), c("bye", "すみません。やめます")])) === "back"; g.S.done.back = false;
  if (go) { await g.talk(id, [[4, "ありがとうございます。ハルさんにお願いしてよかったです。"]]); return true; }
  await g.talk(id, [[7, "承知しました。"]]); await g.wait(6); g.shut(id); g.S.out = "やめると言った"; return false;
}
async function bye(g, id) { await g.talk(id, [[6, "承知しました。残念ですが、またの機会に。"]]); await g.wait(6); g.shut(id); g.S.out = "やめると言った"; }
// 返事をしていない会話を閉じてから、次へ進む
const m0 = async (g, p) => { if (!g.S.done.mina1 && !g.S.done.mina2) g.shut("mina"); else await p; };
const fin = async (g, p) => { if (p) g.shut("mom"); return "quiet"; };
