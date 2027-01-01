# ブラウザで遊ぶミステリー「引き継いだMac」「代替機」

ブラウザに再現したMac風のデスクトップで、メールとチャットで人とやりとりしながら謎を解くミステリーです。第1話は「引き継ぎ」。物語はフォルダを足して増やせます。

`stories/` には真相と結末が書かれています。先に遊びたい人は開かないでください。

## 手元で動かす

```
python3 -m http.server 8000
```

ブラウザで http://localhost:8000 を開きます。トップページでゲームを選ぶと、物語の背景、遊び方の選択（claude.ai版、自分のAI、AIなし）の順に進みます。

## 構成と物語の書き方

- `index.html` と `top.css` はゲームを選ぶページ。作品を足すときは、ここに1枚足す。1作目の入口は `hikitsugi/index.html`、2作目の入口は `daitaiki/index.html`。
- `engine.js` 画面、`logic.js` 規則、`ai.js` 会話AIとの接続、`api.js` 自分のAPIキーで使うときの接続。物語の中身は持たない。
- `stories/<id>/story.json` と画像が物語。`stories/index.json` に1行足し、`hikitsugi/index.html` と同じ形の入口を作って `data-story` にidを書く。
- 第1話の物語の全体（背景、真相、結末、年表）は `stories/hikitsugi/STORY.md`。ゲームからは読み込まない。筋を変えるときは、先にここを直してから `story.json` に反映する。
- 話は、人に伝えたことで進む。`insights` の `say` に、その気づきを言い当てたとみなす言葉を書く（`words` は「AかB」の組を並べ、全部に当たると成立。`to` で相手を絞れる）。`any` は、裏づけとして先に目にしているべき事実の組。見ていないと、相手は人物の `why` を返す。
- 本文の印: `{{事実のid|文}}` は、開いたときに「見た」と記録する文（画面には印を出さない）、`[[言葉]]` は検索できる言葉（点検用）、`<<ページid|文>>` はリンク、`# ` は見出し。
- 結末は `endings`。`say` の言葉を伝えると相手が `check` で念を押し、「はい」で決まる。`full` と `part` に、後日届くメール（`mails`）と日時（`at`、何日後と時刻）を書く。`leave` は電源を切ったときの結末。
  - `ready` は、その結末を選べるようになる条件（どれか1組）。まだなら `early` の返事を返す。`part` のない結末は1通りだけになる。
  - `keep` を付けると、相手は続きを待ち、`yes` の言葉（「これで全部です」など）で決まる。送った文のどれかに `fullSay` の言葉があれば `full`、なければ `part`。
  - `deadline`（始まりからの分）を過ぎると、`leave.ending` の結末になる。
- `truth` は、結末のあとに読める「事件の全容」。後日のメールをすべて読むと、メール、ログイン画面、左上のメニューから開ける。`parts` に見出しと文、`clues` に手がかりの本当の意味、`yours` に結末ごとの文を書く。`needs` にまだたどり着いていないときは、開く前に `warn` で確かめる。会話のAIには渡さない。
- 物語を大きく書き直したときは `edition` を1つ上げる。前の記録は使わず、最初から始まる。
- `intro`（`title`、`body`、`button`）は物語の背景。初めて開いたときに、遊び方を選ぶ前に出る（claude.ai の中では、ログイン画面の手前）。ログイン画面から読み返せる。真相や、これから起きることは書かない。
- 操作の説明は画面に出さない。伝えたいことは、作中のメール、付せん、メモに書く。ヒントは、Macの中のAI（下の `aide`）が、聞かれたときだけ出す。
- `aide` はMacの中のAI。`apps` に `"aide"` を足すと出る。
  - `hints` は進む順に並べ、先頭の開いているものを使う。`needs` は全部そろうと開く（中を配列にすると「どれか」）、`until` のどれかで済む。`steps` は聞かれるたびに1つずつ具体的になる。`about` の言葉が質問に入っていれば、そのヒントを先に使う。
  - Claudeを使うときも、渡すのは見た手がかり、伝えた気づき、いまの段階のヒントだけ。
- 書いたら `node tools/check-story.mjs <id>` で、参照切れとたどり着けない気づきがないかを確かめる。
- 事実や気づきのidを後から変えると、途中まで遊んだ記録とずれる。
- ページは `site`（どのサイトか。`sites` に名前、見た目 `look`、上のメニュー、下の表記を書く）と `layout`（home、article、paper 縦書きの新聞、issue 広報誌、book 本、thread 掲示板）で形が決まる。
- 挿し絵は `tools/draw-hikitsugi.py` で書き出している。
- メールとチャットは、Command、Ctrl、Alt のどれかと Enter でも送れる。メールの Enter だけは改行。
- やり取りがすれ違わないように、文は状況で変えられる。
  - 条件は、手がかりか気づきのid、`told:相手:気づき`（伝えた）、`said:相手:言葉|言葉`（遊ぶ人が書いた）、`heard:相手:言葉|言葉`（相手が書いた）、`mail:id`（届いた）。並べると「どれか」になる。
  - メールの `body` の行は `{ "when": [...], "unless": [...], "text": "..." }` と書ける。`from` `subject`、人物の `reactions` と `hunch`（裏づけがまだ足りないときの返事）は、同じ形を並べると最初に当てはまるものを使う。最後に、どれでもないときの文を置く。
  - `skip` に当てはまるメールは届かない。文面は届いたときに決まる。同じ相手への返事を待つあいだは次のメールは届かず、返事から3分以上あける。
- 使うアプリは `apps` で選ぶ（`web` `finder` `book` `term`）。第1話はターミナルを使わないが、機能は残してあり、`"term"` を足すと出る。
- 時計は実時間で進み、ページを閉じていたあいだも進む。次に開いたとき、そのあいだに届いた返事やメールを届いた順に並べる。返事までの秒数は人物の `delay`（`mail` と `chat`、最短と最長）、あとから届くメールは `after` で決める。`told` は「その人にその気づきを伝えたら届く」。

## OGP画像とアイコン

- OGP画像の元データは、トップページが `design/og-top.svg`、「引き継いだMac」が `design/og.svg`、「代替機」が `design/og-daitaiki.svg`、「ミオのスマホ」が `design/og-mio.svg`（`node tools/export-images.cjs mio` で `mio/og.png` だけを書き出せる）、「後任」が `design/og-kounin.svg`（同じく `kounin` で `kounin/og.png`）。ゲームを足したら、そのゲームの画像を作り、トップページの画像にも加える。`og.png` は works.crssrds.jp のカードも使っているので、名前を変えない。アイコンの元データは `favicon.svg`。文言や絵を直すときはSVGを直し、`node tools/export-images.cjs` で `og-top.png`、`og.png`、`daitaiki/og.png`、`favicon.ico`、`apple-touch-icon.png` を書き出し直す（PNGは直接直さない）。書体は Shippori Mincho と Zen Kaku Gothic New を入れておく。
- 公開先のURLが変わったら、`index.html`、`hikitsugi/index.html`、`daitaiki/index.html`、`mio/index.html` の `og:url` と `og:image` を直す。画像の文言を変えたら `og:image:alt` も合わせる。

## 会話のAI

- claude.ai の中で開くと、遊ぶ人のClaudeアカウントで話す。それ以外では、遊ぶ人が自分のAPIキー（Claude、ChatGPT、Gemini、またはさくらのAI Engineのアカウントトークン）を入れる。
- claude.ai版のリンクは `api.js` の `CLAUDE_VERSION`。ほかの人が開けるのは、claude.ai の側で共有してから。
- ブラウザから各社のAPIへ直接送り、中継サーバーは置かない。キーはブラウザの中だけに置く。覚えない設定なら `sessionStorage`、覚える設定なら `localStorage`（どちらも `novel:ai`）。物語の記録とは分けてある。
- ページから送れる先は、`engine.js` の先頭の Content-Security-Policy で絞っている。接続先を増やすときは、`api.js` の `SERVICES` とここの両方に足す。
- 各社のモデルは `api.js` の `models`。先頭がおすすめで、理由は `advice` に書く。モデルと料金は変わるので、ときどき見直す（最後の確認は2026年12月）。
- `localStorage` は同じドメインのページどうしで共有される。`github.io` で公開するなら、同じアカウントのほかのページに、信頼できないスクリプトを置かない。
- つながらないとき、残高がないとき、混み合っているときは、用意された返事に切り替わる。

## スマートフォンの画面で遊ぶ作品「代替機」

- `phone/` が電話の画面。`phone.js` が画面、`rules.js` が規則、`phone.css` が見た目。物語の中身は持たない。会話のAIは、1作目の `ai.js` と `api.js` を使う。
- `daitaiki/index.html` が入口で、`stories/daitaiki/` の物語を読み込む。`story.json` の `intro` が背景、`claude` がclaude.ai版のURL。
- 物語の全体は `stories/daitaiki/STORY.md`（真相と結末を含む）。筋を変えるときは、先にここを直す。
- `story.json` の `rules` は、相手ごとに上から順に見て、最初に当てはまる返事を使う。`if` は「AかB」の組で、全部に当たると成立。`facts` は、送られた画面に写っていた事実（`data-fact`）か、連絡先（`card`）。`when` と `unless` は、`set` で付く印と、`open:相手`（読んだ）、`to:相手`（書いた）。
- `events` は、決まった時刻（`at`）か、条件がそろってからの秒数（`after`）で起きること。`morning` は夜なら次の朝まで、`night` は日中なら夜まで待つ。
- `fallback` は、どの規則にも当たらないときの返事。上から見て、条件の合う最初の段階を順に使う。`pre` は、相手がまだ認めていない段階で言われたことを、印として覚えておくもの。
- 結末は `endings`。どれになるかは `rules.js` の `endingOf` が、付いた印と、だれに返したかで決める。`mails` は後日の便りで、`who` が `null` の日は何も届かない。`needs` の印（連絡先を渡したか）がなければ `alt` を使う。`deadline` を過ぎると、店に返したことになる。
- `returning` は電話を返す場面、`truth` は結末のあとに読める「物語の全容」。
- 最初に遊び方（claude.ai版、自分のAPIキー、AIなし）を選ぶ。途中からは、画面上端の時計を押して「返事の作り方」で変えられる。
- AIを使うとき、話を進める返事（`set` か `once` のある規則）は用意した文のまま。それ以外の話題は、`ai` に書いた人物の設定と、規則の `say` を中身としてAIが返事を書く。渡すのは、その段階で話してよいことだけ。`stage` は印が付くと足す知識、`after` は印が付いたあとの約束。ナギも、いまの段階のヒントだけを渡して答えさせる。つながらないときは用意した返事に戻る。
- claude.ai版は `python3 tools/build-claude.py daitaiki dist/daitaiki` で組み立てる（1作目は `hikitsugi`）。中身は同じで、入口の場所だけがちがう。場所は https://claude.ai/artifact/7Z8gxCmY7hbVzbMvpfhqur 。
- 過去のやり取りは `talk/*.txt`。`@日時` のあとに、`<` が相手、`>` が電話の持ち主の言葉。`fumi-2.txt` は `python3 tools/make-daitaiki-talk.py` で書き出すので、直接は直さない。
- 直したら `node tools/check-daitaiki.mjs` で、日付や件数の食い違いを確かめる。

## 体験ノベル「ミオのスマホ」（試作）

- 高校2年のミオになって、ミオのスマートフォンを2週間使う。`mio/index.html` が入口。試作のあいだは、トップページにも `stories/index.json` にも載せず、URLの直接入力でだけ開く。`noindex` も付けてあり、公開するときに外す。
- `mio/scenes.js` が物語の文と流れ、`mio/mio.js` がこの作品だけの画面（土台は `phone/story.js`）、`mio/mio.css` が見た目（土台は `phone/phone.css`）。元のシナリオは `stories/mio/STORY.md`。筋を変えるときは、先にここを直す。
- 決まった筋を時間どおりに進める作品なので、「代替機」の `story.json` の形は使わず、場面ごとの流れを上から順に書いている。会話のAIは使わない。
- `g.until(条件, 秒, 上限)` は、条件がそろうか、操作のないまま秒数が過ぎるか、場面の始まりから上限の秒数に達するまで待つ。何もしなくても最後まで進むように、どの待ちにも上限を付ける。
- 外での出来事は、`trip`（地図の現在地が動いて着く）、`depart` と `arrive`（ほかのことをしながら移動する）、`facedown`（人と話しているあいだの伏せた画面）で見せる。場所は `TOWN`、いまいる場所は `sleep` の4つ目に書く。母とのメッセージは、ミオが家の外にいるときだけにする。
- 選ぶ言葉は `offer` で出す。`text` は送れる文、`stall` は途中で止まって消える文、`block` は予定が割りこむもの、`words` は言葉の候補に切り替えるもの。
- 直したら、`python3 -m http.server 8123` で開いておき、`node tools/play-mio.cjs talk`、`fine`、`idle` で3つの結末まで通して確かめる（Playwright が要る）。画面の写しは `dist/mio-shots/` に入る。

## 共通の部品（全作品）

- `phone/parts.js` は、4作品で使う画面の部品（要素を作る `el` と `btn`、絵の `I` と `tile`、時刻、記録、隠れていた画面の描き直し `uncover`、通知の振動 `shudder`）。振動は Android の Chrome などで効く。iPhone と Firefox はページからの振動に対応していないので、画面の小さな揺れで知らせる。
- `phone/story.js` は、物語の時間で進む電話の土台。時計、通知、会話、既読と入力中、地図、検索、ロック画面を持ち、「ミオのスマホ」と「後任」が使う。作品ごとの違いは `boot` に渡す設定で決め、作品のフォルダには、その作品にしかない画面と流れだけを置く。
- 「代替機」は現実の時間で進み、自由な言葉で話すので、画面は `phone/phone.js` が持つ。「引き継いだMac」は `engine.js` が持つ。
- 不具合を直すときは、まず共通の部品で直せないかを見る。直したら、使っている作品をすべて通す。

## バージョン（全作品）

- 番号は4作品で共通で、`version.js` に置く。「2027.01.02-1」は、その日の1回目の版のこと。ゲームのファイルを直したら、取り込む前に `python3 tools/version.py` で上げる。上げ忘れは `--check` で確かめられ、claude.ai版の組み立ても止まる。
- 遊ぶ人は、スマートフォンの作品では「設定」、「引き継いだMac」では左上のメニューの「バージョン情報…」で見られる。サーバーの `version.js` と比べて、古ければ「更新する」が出る。claude.ai版は比べず、開き直すように伝える。

## 会話の画面で守ること（全作品）

- 相手が「入力中」になる前に、こちらの言葉に既読をつける。
- 通知や操作の一覧で会話が隠れているあいだも物語は進む。隠すものがなくなったら、会話を描き直す。`node tools/check-notice.cjs <mio|kounin>` で、打っている途中に通知をひらく操作を確かめられる。

## 体験ノベル「後任」（試作）

- 先輩の代わりに単発のバイトを引き受けたハルになって、ハルのスマートフォンを使う。`kounin/index.html` が入口。火曜から土曜までの5日間と、5つの結末まで遊べる。運営側のナオの電話はまだない。試作のあいだは、トップページにも `stories/index.json` にも載せず、`noindex` を付けてある。
- 物語の全体は `stories/kounin/STORY.md`（真相と結末を含む）。筋を変えるときは、先にここを直す。
- `kounin/scenes.js` が物語の文と流れ、`kounin/kounin.js` がこの作品だけの画面（土台は `phone/story.js`）、`kounin/kounin.css` が見た目（土台は `phone/phone.css` と `mio/mio.css`）。場面は名前で分け、次の場面の名前を返す。
- 返事をするまで、物語は先へ進まない。返事をしないことを「はい」とはみなさない。
- 選んだ言葉は `log` に残る。もう1台の電話（運営側のナオ）で遊ぶときの、相手の返事に使うため、言葉の id は後から変えない。送る前の選び直しと長い間は `waver` として数える。
- 遊ぶ人が抱きそうな疑問は、`scenes.js` の `ask` で聞けるようにする。聞いた疑問は、終わりのページの `ANSWERS` で答えと並べて見せる。質問を足したら、id を `ANSWERS` にも足す。
- 日や場所が変わる前には `g.think()` で、ハルの胸のうちを1、2文置く。移動や受け渡しは `move()` で地図のボタンにし、自分から選んでもらう。
- 遊ぶ人が自由に文を書く欄は置かない（検索を除く）。勧誘や脅しにそのまま使える文や手順は、物語にも書かない。
- 直したら、`python3 -m http.server 8123` で開いておき、`node tools/play-kounin.cjs <名前>` を、ファイルの `MODES` にある名前をすべて通す（Playwright が要る。木曜の初めの記録を作るので `believe` を先に）。画面の写しは `dist/kounin-shots/` に入る。
- もう1台の電話（ナオ）は `kounin/nao.js`。ハルの結末のページからひらける。どちらの電話かは `localStorage` の `novel:kounin:side`、記録は `novel:kounin:haru:v1` と `novel:kounin:nao:v1`。12番の言葉は、ハルの記録（`log` の id）から取り出すので、ハルの選択肢の id は変えない。直したら `node tools/play-nao.cjs <名前>` を、`MODES` にある名前で通す。
