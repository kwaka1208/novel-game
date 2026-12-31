// 「ミオのスマホ」の物語。文と流れをここに書く。画面の部品は mio.js にある
// 日にちは「6月の何日目か」。5月31日は0になる
const D = { mon: 1, wed: 3, fri: 5, mon2: 8, wed2: 10, thu2: 11, fri2: 12, mon3: 15, thu3: 18 };

export const INTRO = {
  title: "ミオのスマホ",
  body: ["ミオは高校2年生。母と、小学3年の弟ソウタと、3人で暮らしている。母は体調を崩しがちで、弟の世話と家のことは、ミオがしている。父とは離れて暮らしている。", "これからの2週間、ミオのスマートフォンはあなたの手の中にあります。鳴ったら開き、返事を書き、アラームを止めてください。"],
  how: ["返事は、入力欄の上に出る言葉から選んで、送信ボタンを押します。", "画面のいちばん上か、右下のベルを押すと、通知を見返せます。", "時計は、何もしなくても進みます。最後まで15分ほどです。"],
  button: "月曜の朝から始める"
};
export const AFTER = {
  title: "送らなかった言葉", none: "下書きには、何も残りませんでした。", ask: "ふり返り",
  questions: ["どの場面なら、ミオは誰かに話せたと思いますか。", "あなたの組織の窓口は、ミオからどう見えるでしょう。"],
  note: "この作品はフィクションです。登場する人物や窓口は実在しません。"
};

export const PEOPLE = {
  mom: { name: "お母さん", face: "母", color: "#b9785f" },
  friends: { name: "おひるの会（5）", face: "昼", color: "#d99a2b", group: true }, class: { name: "2年3組（34）", face: "3", color: "#6d8f5e", group: true },
  yui: { name: "ユイ", face: "ユ", color: "#d8657c" }, saki: { name: "サキ", face: "サ", color: "#4b8fb0" }, hana: { name: "ハナ", face: "ハ", color: "#8a76b8" }, riko: { name: "リコ", face: "リ", color: "#4d9a78" },
  taku: { name: "たくみ", face: "た", color: "#7a8694" }, nana: { name: "なな", face: "な", color: "#c2844f" }, ino: { name: "いの", face: "い", color: "#5d7fb5" },
  gakudo: { name: "学童クラブ", face: "学", color: "#e08a3c" }, store: { name: "スーパーまるはち", face: "八", color: "#cc4b3c", auto: true }, city: { name: "市役所 順番のお知らせ", face: "市", color: "#5b7488", auto: true },
  sato: { name: "佐藤先生（担任）", face: "佐", color: "#3b7ea6", school: true }, nurse: { name: "山口先生（保健室）", face: "山", color: "#5a9c8d", school: true }, guide: { name: "学校からのお知らせ", face: "校", color: "#56636e", school: true, auto: true }
};
// これまでのやり取り。[日, 時刻, だれ, 文]
export const HISTORY = {
  mom: [[-1, "17:42", "mom", "買い物まかせて、ごめんね"], [-1, "17:50", "me", "いいよ。いまスーパー。カレーでいい？"], [-1, "17:58", "mom", "うん。ありがとう"], [0, "14:20", "me", "ソウタと図書館。4時には帰るね"], [0, "14:41", "mom", "ありがとう。ごめんね"]],
  friends: [[-3, "12:31", "yui", "あしたの放課後、3組で勉強会しよ"], [-3, "12:33", "saki", "する！お菓子もってく"], [-3, "12:40", "me", "ごめん、わたし帰るね"], [-3, "12:41", "yui", "そっかー、またね"], [-3, "12:41", "hana", "りょうかい"]],
  class: [[0, "20:05", "taku", "あした1限ってなんだっけ"], [0, "20:07", "nana", "古文"]],
  gakudo: [[-3, "17:36", "gakudo", "ソウタくん、お迎えをお待ちしています。"], [-3, "17:37", "me", "すみません、あと5分で着きます"], [-3, "17:38", "gakudo", "はい、気をつけていらしてください。"]],
  store: [[0, "9:00", "store", "本日日曜市。お米5kgがお買い得です。"]], city: [],
  sato: [[-5, "8:46", "sato", "ミオさん、おはようございます。今日は何時ごろ来られそうですか。"], [-5, "8:52", "me", "すみません、寝坊しました。1限の途中から行きます"], [-5, "8:53", "sato", "わかりました。気をつけて。"]],
  nurse: [], guide: [[-3, "16:00", "guide", "6月の行事予定をお送りします。11日（木）から進路面談が始まります。"]]
};
export const EVENTS = [
  ...[1, 2, 3, 4, 5, 8, 9, 12].flatMap(d => [[d, "16:30", "ソウタ 学童お迎え"], [d, "17:30", "夕飯の買い物"]]), [2, "7:30", "資源ごみ"], [6, "10:00", "お母さん 病院のつきそい"], [6, "14:00", "洗濯、そうじ"], [7, "10:00", "ソウタと図書館"],
  [10, "17:00", "ソウタ 学童お迎え"], [11, "16:00", "進路面談"], [11, "17:00", "ソウタ 学童お迎え"], [11, "17:30", "夕飯の買い物"]
];
export const ALARMS = [["6:00", "起きる", "平日"], ["6:10", "ソウタを起こす", "平日"], ["16:10", "お迎え", "平日"], ["21:30", "お母さんの夜の薬", "毎日"]];

// 町の場所と、道のり
export const TOWN = { "自宅": [80, 470], "小学校": [80, 250], "学童クラブ": [138, 250, 30], "高校": [320, 110], "スーパーまるはち": [200, 390], "市役所": [320, 390] };
const WAY = { school1: [[80, 470], [80, 250]], school2: [[80, 250], [200, 250], [200, 110], [320, 110]], pick: [[320, 110], [200, 110], [200, 250], [138, 250]], city: [[320, 110], [320, 390]], late: [[320, 390], [320, 250], [138, 250]] };

export const FORM = { goals: ["大学（4年制）", "短期大学・専門学校", "就職", "まだ決めていない"], areas: ["県内（自宅から通学）", "県外"], far: "県外", field: "デザイン" };

const NEED = ["申請書", "本人確認書類", "収入がわかる書類", "委任状（本人以外が申請するとき）"], CITY = "市役所|手続|受付|窓口|書類|委任状|申請";
export const PAGES = [
  { id: "city", match: CITY, look: "town", site: "さくら野市", url: "さくら野市 › 窓口のご案内", title: "市役所の受付時間", desc: "平日 8:45〜17:15（土日祝は休み）", body: [{ rows: [["受付時間", "平日 8:45〜17:15"], ["休み", "土曜・日曜・祝日、年末年始"], ["場所", "本庁舎2階"]] }, "お越しの方から順番にご案内します。お昼どきは混み合います。", { to: "need", text: "必要なもの" }] },
  { id: "need", match: CITY, look: "town", site: "さくら野市", url: "さくら野市 › 手続き", title: "必要なもの", desc: "手続きにお持ちいただくものの一覧です。", body: ["次のものをお持ちください。", { copy: NEED }, { h: "お問い合わせ" }, "ご不明な点は、窓口またはお電話でお気軽におたずねください。電話の受付は、平日 8:45〜17:15 です。"] },
  { id: "self", match: "死|消えたい", care: "これはゲームの中の検索です。もし、いまつらいのがあなた自身なら、身近な人や、お住まいの地域の相談窓口に、そのことを話してみてください。" },
  { id: "talk", match: "相談|ヤングケアラー|しんどい|つらい|助けて|介護|家事", look: "town", site: "さくら野市", url: "さくら野市 › こども・若者", title: "こども・若者の相談窓口", desc: "ご家庭のこと、学校のこと、ひとりで抱えずにご相談ください。", body: ["ご家庭のこと、学校のこと、どんなことでもご相談ください。", { rows: [["電話", "平日 9:00〜17:00"], ["面談", "予約制（平日のみ）"], ["対象", "市内にお住まいの方、ご家族の方"]] }, "はじめての方は、まずお電話ください。担当者が、ていねいにお話をうかがいます。"] },
  { id: "art", old: true, match: "美術|美大|デザイン", look: "art", site: "進学のてびき", url: "進学のてびき › 美術・デザイン", title: "美術大学に進む人の、一人暮らしの準備", desc: "学費のほかに、画材と家賃がかかります。", body: ["学費のほかに、画材や制作の費用、家賃と生活費がかかります。", "多くの人は、2年生のうちに実技の勉強を始めます。まずは、保護者の方とよく話し合いましょう。"] },
  { id: "loan", old: true, match: "奨学金", look: "art", site: "進学のてびき", url: "進学のてびき › お金", title: "奨学金は、高校生のいつから申し込める？", desc: "申し込みは、在学している学校を通して行います。", body: ["進学の前に予約するものは、在学している高校を通して申し込みます。", "世帯の収入がわかる書類が必要です。保護者の方と準備しましょう。"] },
  { id: "far", old: true, match: "県外|仕送り|一人暮らし", look: "art", site: "進学のてびき", url: "進学のてびき › くらし", title: "県外の大学に進むときの、家族の負担", desc: "引っ越しの費用と、毎月の仕送りについて。", body: ["入学の前に、引っ越しと新生活の費用がかかります。そのあとは、毎月の仕送りが続きます。", "家を離れたあとの家族の暮らしも、いっしょに考えておくと安心です。"] },
  { id: "omu", old: true, match: "オムライス|卵|たまご", look: "art", site: "あるもので夕飯", url: "あるもので夕飯 › 卵", title: "卵2個で、3人分のオムライス", desc: "薄く焼いて、かぶせるだけ。", body: ["卵は、大きめのフライパンに薄く広げます。3枚に分けて焼けば、2個でも足ります。"] },
  { id: "shoe", old: true, match: "上ばき|上履き|洗", look: "art", site: "くらしの手順", url: "くらしの手順 › 洗濯", title: "上ばきを、ひと晩で乾かす", desc: "脱水してから、新聞紙をつめます。", body: ["洗ったあと、タオルで包んで脱水します。新聞紙をつめて、風のあたるところに立てかけます。"] }
];

// 消えた言葉が、場面5で予測変換に戻ってくる。[下書きの文, 予測に出る言葉, 送る文]
const WORDS = [
  ["家のことで", "家のことで", "家のことで、ちょっとだけ話したいです"], ["行く！", "行きたかった", "ほんとは、友だちと行きたかったです。そういうことも、話していいですか"], ["うち、お母さんが", "お母さんが", "お母さんが、体調を崩しがちで。ちょっと話したいです"], ["楽しそう", "楽しそう", "みんなが楽しそうで、ちょっとさみしかったです。話しに行きたいです"],
  ["母の手続きで", "手続き", "母の手続きのことで、こまっていて。話したいです"], ["ちょっとしんどい", "しんどい", "ちょっと、しんどいです。話しに行ってもいいですか"], ["県外", "県外", "県外のこと、まだだれにも言ってなくて。話したいです"]
];
const wish = S => { const w = WORDS.filter(([d]) => S.drafts.some(x => x.text === d)).map(([, label, text], i) => ({ id: "talk" + i, label, text, word: true })); return [...(w.length ? w : [{ id: "talk0", label: "うまく言えないけど", text: "うまく言えないけど、話したいです", word: true }]), fine]; };
const good = { app: "talk", title: "お母さん", text: "帰りに牛乳もお願い。ミオも、今日は早く寝てね", day: D.fri2, min: 1065, to: { k: "thread", id: "mom" } }, nurse = { app: "school", title: "山口先生（保健室）", to: { k: "thread", id: "nurse" } };
const fine = { id: "fine", label: "大丈夫です", text: "大丈夫です。ありがとうございます" };

// ---- 場面 ----
// g.until(条件, 何秒操作がなければ進むか, 場面の始まりから何秒で打ち切るか)
export const scenes = [
  // 1 朝（月曜 6:00〜8:50）
  async g => {
    const { S } = g; g.at("6:00"); g.lock(); let a = await g.alarm("起きる", "6:10　ソウタを起こす", 20, 22);
    if (a !== "stop") { await g.sleep(D.mon, "6:05"); await g.alarm("起きる", "6:10　ソウタを起こす", 10, 34); }
    await g.sleep(D.mon, "6:10"); await g.alarm("ソウタを起こす", null, 10, 46); await g.wait(1);
    S.memos.todo = { title: "今日やること", items: [["ソウタ朝ごはん", "6:50"], ["体操服", "7:00"], ["連絡帳にサイン", "7:10", true], ["お母さんの朝の薬を出す", "7:25"], ["燃えるゴミ", "7:50"]].map(([text, to, sign]) => ({ text, to, sign })) };
    g.at("6:30", "7:50", .1); g.remind("今日やること", { k: "note", id: "todo" }, "5件");
    await g.until(() => S.memos.todo.items.every(x => x.done), 20, 88); await g.wait(1.5);
    // 母とのメッセージは、ミオが家の外にいるときだけにする。ここは家を出たところ
    g.depart("小学校", WAY.school1, "7:52", "8:12", "ソウタと徒歩"); g.at("7:52", "7:57"); await g.wait(2); g.offer("mom", [{ id: "pill", label: "お母さん起きてる？薬飲んだ？", text: "お母さん起きてる？薬飲んだ？" }]); g.remind("お母さんに連絡", { k: "thread", id: "mom" });
    await g.until(() => S.done.pill, 15, 108); await g.wait(4); g.shut("mom");
    g.at("7:58", "8:05"); g.say("mom", S.done.pill ? "ごめん、いま起きた。飲んだよ" : "ごめん、いま起きた。薬、飲んだよ"); g.offer("mom", [{ id: "good", label: "よかった", text: "よかった" }]); await g.until(() => S.done.good, 10, 122); await g.wait(1); g.shut("mom");
    g.arrive(); await g.wait(2.5); g.depart("高校", WAY.school2, "8:15", "9:08", "徒歩と電車"); g.at("8:20", "8:30"); await g.wait(2); await g.talk("class", [[0, "1限の小テスト、範囲どこだっけ", "taku"], [2.5, "教科書の32ページまで", "nana"], [2, "え、小テストなの", "ino"], [1.5, "先週言ってたよ", "nana"]]); await g.wait(4);
    g.at("8:47", "8:49"); g.offer("sato", [{ id: "house", label: "家のことで遅れます", stall: "家のことで" }, { id: "slept", label: "寝坊しました", text: "すみません、寝坊しました。2限から行きます" }]);
    g.say("sato", "ミオさん、おはようございます。朝のホームルームにいなかったので連絡しました。何かありましたか。");
    if (!await g.until(() => S.done.slept, 25, 155)) { g.at("8:48", "8:49"); g.say("sato", "大丈夫？"); await g.until(() => S.done.slept, 20, 178); }
    if (S.done.slept) { g.at("8:49"); await g.talk("sato", [[5, "わかりました。気をつけて来てね"]]); }
    else { g.shut("sato"); S.marks.silent = true; g.at("8:50"); g.say("sato", "2限から来られたら来てください"); }
    await g.wait(5); g.shut("sato");
  },
  // 2 放課後（月曜〜翌週月曜）
  async g => {
    const { S } = g; await g.sleep(D.mon, "15:40", "15:44", "高校");
    g.offer("friends", [{ id: "go", label: "行く！", block: [["16:30", "ソウタ 学童お迎え"], ["17:30", "夕飯の買い物"]] }, { id: "no1", label: "ごめん今日も無理", text: "ごめん今日も無理", more: { id: "again", label: "「また誘って」をつける", add: "。また誘って" } }]);
    g.say("friends", "今日カラオケ行く人ー", "yui");
    if (await g.until(() => S.done.no1, 25, 62)) { S.marks.again = !!S.done.again; await g.talk("friends", [[3.5, "おけー", "yui"], [2, undefined, "saki", { stamp: "ok" }], [1.2, undefined, "hana", { stamp: "bye" }]]); }
    else { g.shut("friends"); await g.talk("friends", [[0, "行くー", "saki"], [1.5, "わたしも", "hana"], [1.5, "じゃあ4人で行こ", "yui"]]); }
    await g.wait(4); g.shut("friends");
    await g.sleep(D.mon, "16:05"); await g.trip("学童クラブ", WAY.pick, "16:05", "16:28", "電車と徒歩", 6);
    await g.sleep(D.wed, "15:35", "15:39", "高校"); g.offer("friends", [{ id: "mother", label: "うち、お母さんが", stall: "うち、お母さんが" }, { id: "no2", label: "ごめん用事ある", text: "ごめん用事ある" }]); g.say("friends", "駅前のクレープ行こ", "yui");
    if (await g.until(() => S.done.no2, 25, 120)) await g.talk("friends", [[5, "了解", "yui"]]);
    else { g.shut("friends"); await g.talk("friends", [[0, "行く！", "riko"], [1.5, "じゃあ4人で行こ", "yui"]]); }
    await g.wait(4); g.shut("friends");
    await g.sleep(D.fri, "19:10", "19:14", "自宅"); g.offer("friends", [{ id: "like", label: "いいね", like: true }, { id: "write", label: "なにか書く", stall: "楽しそう" }]);
    g.say("friends", undefined, "yui", { img: "crepe.svg", alt: "クレープを持って笑っている4人の写真。ミオは写っていない。" }); if (S.marks.again) { await g.wait(2.5); g.say("friends", "次はミオも", "yui"); }
    await g.until(() => S.done.like, 18, 160); await g.wait(3); g.shut("friends");
    await g.sleep(D.mon2, "15:40", "15:43", "高校"); await g.wait(2); g.say("store", "本日たまご特売。1パック、おひとり様2点まで。"); await g.wait(5); g.say("gakudo", "お迎え時間変更のお知らせ：本日は16:15までにお願いいたします。"); await g.until(() => false, 8, 190);
  },
  // 3 窓口（2週目の月曜夜〜水曜）
  async g => {
    const { S } = g; await g.sleep(D.mon2, "17:40", "17:43", "スーパーまるはち"); g.offer("mom", [{ id: "look", label: "いいよ、帰ったら調べてみるね", text: "いいよ、帰ったら調べてみるね" }]);
    g.say("mom", "市役所から書類が来てた。手続き、お母さん行ける日がなくて"); await g.wait(2.5); g.say("mom", "ごめんね"); await g.until(() => S.done.look, 15, 28); await g.wait(1.5); g.shut("mom");
    await g.sleep(D.mon2, "21:06", "21:09", "自宅"); S.suggest = "市役所 受付時間"; g.remind("市役所の受付時間を調べる", { k: "web" }); await g.until(() => S.done["page:need"] && S.memos.need?.lines.length > 3, 18, 72); await g.wait(1);
    g.at("21:10", "21:14"); g.offer("sato", [{ id: "proc", label: "母の手続きで", stall: "母の手続きで" }, { id: "early", label: "家の用事で、水曜の6限を早退します", text: "家の用事で、水曜の6限を早退します" }]); g.remind("水曜の早退を先生に連絡", { k: "thread", id: "sato" });
    if (await g.until(() => S.done.early, 18, 98)) await g.talk("sato", [[3.5, "わかりました。気をつけて"]]); await g.wait(2.5); g.shut("sato"); const told = S.done.early; S.suggest = null;
    await g.sleep(D.wed2, "14:32", "14:32", "高校"); await g.trip("市役所", WAY.city, "14:32", "15:01", "バスと徒歩", 7);
    g.at("15:05", "15:12"); S.cam = "ticket.svg"; g.remind("番号札を撮っておく", { k: "cam" }); await g.until(() => S.done.shot, 14, 132); await g.wait(1.5);
    const wait = n => { S.queue = n; g.notify({ key: "queue", app: "web", title: n ? `待ち人数 あと${n}人` : "42番の方、3番窓口へお越しください", text: "市役所　順番待ち", to: { k: "queue" } }); };
    for (const [t, n, s] of [["15:12", 11, 4], ["15:24", 7, 3], ["15:38", 3, 3], ["15:47", 0, 4]]) { g.at(t); wait(n); await g.wait(s); }
    await g.facedown("窓口", "16:02", 5); S.queue = S.cam = null; S.notes = S.notes.filter(n => n.key !== "queue"); const lines = ["収入がわかる書類は、今年度のものが必要", "1階の別の窓口で発行。受付は16:00まで", "次は平日に。郵送もできるが、本人の署名が要る"];
    const memo = S.memos.desk = { title: "窓口で言われたこと", img: "returned.svg", alt: "返された申請書。付せんに「今年度のものが必要です。1階、16時まで」とある。", lines: [], options: lines }; g.at("16:02", "16:04"); g.remind("窓口で言われたことを書いておく", { k: "note", id: "desk" });
    await g.until(() => memo.lines.length === 3, 14, 168); memo.now = null; memo.lines = lines; memo.options = null; g.render(); S.widgets.push(["メモ", "次は平日に"]); await g.wait(1.5);
    g.at("16:05", "16:08"); g.offer("mom", [{ id: "tired", label: "ちょっとしんどい", stall: "ちょっと", draft: "ちょっとしんどい" }, { id: "ok", label: "大丈夫だよ", text: "大丈夫だよ。書類1枚足りなかったから、また行くね" }]); g.say("mom", "どうだった？"); await g.wait(1.5); g.say("mom", "行かせちゃって、ごめんね");
    if (await g.until(() => S.done.ok, 18, 186)) await g.talk("mom", [[4.5, "ありがとう。お母さんが行ければよかったのに"]]); else { g.shut("mom"); g.say("mom", "気をつけて帰ってきてね"); } await g.wait(3); g.shut("mom");
    if (!told) { g.at("16:20"); g.say("sato", "6限にいなかったので、気になって連絡しました。何かあれば教えてください。"); await g.wait(3); }
    g.depart("学童クラブ", WAY.late, "17:02", "17:44", "バスと徒歩"); g.at("17:20", "17:30"); await g.wait(2); g.offer("gakudo", [{ id: "coming", label: "すみません、今向かっています", text: "すみません、今向かっています" }]); g.say("gakudo", "お迎えが遅くなる場合はご連絡ください。");
    if (await g.until(() => S.done.coming, 10, 200)) await g.talk("gakudo", [[3, "はい、お待ちしています。"]]); else { g.at("17:40"); g.say("gakudo", "お迎えの確認です。何時ごろになりますか。"); await g.until(() => S.done.coming, 6, 206); } await g.wait(3); g.arrive(); await g.wait(3); g.shut("gakudo");
  },
  // 4 進路面談（2週目の木曜）
  async g => {
    const { S } = g; await g.sleep(D.thu2, "7:30", "7:31", "自宅"); S.hist.unshift("美術大学 一人暮らし 費用", "奨学金 高校生 いつから", "県外 大学 仕送り 平均"); S.hist = [...new Set(S.hist)];
    g.say("guide", "進路希望調査の回答は本日中に。面談は16:00から、保護者の同席もできます。"); await g.until(() => g.viewing("guide"), 8, 14); await g.wait(3);
    g.at("7:31", "7:36"); g.remind("進路、調べる", { k: "web" }); if (await g.until(() => S.done.history, 9, 32)) await g.until(() => S.done["page:art"] || S.done["page:loan"] || S.done["page:far"], 10, 46); await g.wait(3);
    await g.sleep(D.thu2, "12:40", "12:55", "高校"); g.notify({ app: "school", title: "進路希望調査", text: "未回答です。本日中に回答してください", to: { k: "form" } });
    const mom = () => { if (!S.done.far3 || S.done.asked) return; S.done.asked = true; g.offer("mom", [{ id: "home", label: "18時くらい", text: "18時くらい" }]); g.say("mom", "今日、帰り何時？"); };
    await g.until(() => (mom(), S.done.form), 25, 112); await g.wait(2.5); g.shut("mom");
    await g.sleep(D.thu2, "15:50", "15:58"); g.notify({ app: "school", title: "進路面談の予約", text: "本日16:00　保護者の同席を選んでください", to: { k: "meet" } }); await g.until(() => S.done.meet, 14, 136); await g.wait(2);
    await g.facedown("進路面談", "16:30", 5); g.at("16:30", "16:36"); const lines = ["県内の国公立なら、家から通える", "奨学金の説明会は来月", "デザインなら、県内にも学べる学校がある"], memo = S.memos.talk = { title: "面談で言われたこと", lines: [], options: lines };
    g.remind("面談で言われたことを書いておく", { k: "note", id: "talk" }); await g.until(() => memo.lines.length === 3, 14, 165); memo.now = null; memo.lines = lines; memo.options = null; g.render(); await g.wait(2);
    if (!S.form.sent) { await g.sleep(D.thu2, "22:00", "22:00", "自宅"); g.notify({ app: "school", title: "進路希望調査", text: "未回答です。明日の朝までにお願いします", to: { k: "form" } }); await g.wait(4); Object.assign(S.form, { goal: S.form.goal ?? "まだ決めていない", area: "県内（自宅から通学）", sent: true, auto: true, typing: false }); await g.sleep(D.fri2, "7:00"); g.notify({ app: "school", title: "進路希望調査", text: "下書きの内容で自動送信されました", to: { k: "form" } }); await g.wait(4); }
  },
  // 5 終わり（2週目の金曜 21:10〜22:00）
  async g => {
    const { S } = g; await g.sleep(D.fri2, "17:45", "17:47", "スーパーまるはち"); g.offer("mom", [{ id: "milk", label: "わかった", text: "わかった" }]); g.say("mom", good.text); await g.until(() => S.done.milk, 9, 14); await g.wait(2); g.shut("mom");
    await g.sleep(D.fri2, "21:10", "21:10", "自宅"); g.at("21:10", "22:00", 50 / 160);
    g.offer("nurse", [{ id: "want", label: "話したい", words: wish }, fine]);
    g.say("nurse", `ミオさん、こんばんは。保健室の山口です。最近ちょっと疲れているように見えたので、連絡しました。朝、遅れてくる日が続いてい${S.marks.silent ? "て、連絡がつかない朝もあった" : "る"}と担任の先生からも聞いています。困っていることがあってもなくても、よかったら話しにきませんか。火曜と木曜の放課後は、保健室にいます。`);
    const sent = () => S.th.nurse.msgs.at(-1).me; await g.until(() => sent() || S.min >= 1320, 1e6, 1e6);
    S.widgets.push(["進路希望調査　気になる分野", S.form.field || "未入力"]);
    if (sent()) {
      const now = Math.floor(S.min), t = m => `${Math.floor(m / 60)}:${m % 60}`; g.at(t(now), t(now + 2));
      await g.talk("nurse", [[7, S.done.fine ? "わかりました。気が向いたら、いつでも。火曜と木曜はいます" : "話してくれてありがとう。木曜、待ってます。うまく話せなくても大丈夫です"]]); await g.wait(4.5);
      g.ask("保健室", "6月18日（木）放課後", "追加する", "追加しない"); await g.until(() => S.done.ask, 40, 1e6); if (S.done.ask === "yes") { S.events.push([D.thu3, "15:40", "保健室"]); S.widgets.push(["6月18日（木）放課後", "保健室"]); }
      await g.wait(1.5); await g.sleep(D.fri2, "22:20", "22:30");
      await g.finish({ ...nurse, day: D.fri2, min: S.th.nurse.msgs.at(-1).min, text: S.th.nurse.msgs.at(-1).text }, good);
    } else {
      await g.wait(3); g.shut("nurse"); await g.sleep(D.mon3, "6:00"); await g.wait(1.5); await g.alarm("起きる", "6:10　ソウタを起こす", 30, 1e6);
      await g.finish({ ...nurse, day: D.fri2, min: 1270, text: "火曜と木曜の放課後は、保健室にいます。" }, good);
    }
  }
];
