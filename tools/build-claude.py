"""claude.ai で開く版のファイル一式を組み立てる。使い方: python3 tools/build-claude.py <hikitsugi|daitaiki|mio|kounin> 出力先"""
import re, shutil, sys
from pathlib import Path
from version import mark, read
if mark() != read()[2]:
    sys.exit("先に python3 tools/version.py でバージョンを上げてください")
root, id, out = Path(__file__).resolve().parent.parent, sys.argv[1], Path(sys.argv[2])
dirs = {"daitaiki": ["phone"], "hikitsugi": [], "mio": ["phone", "mio"], "kounin": ["kounin"]}[id]
files = ["version.js"] + ([] if id in ("mio", "kounin") else ["ai.js", "api.js", "logic.js"]) + {"daitaiki": [], "mio": [], "kounin": ["phone/phone.css", "phone/parts.js", "phone/story.js", "mio/mio.css"], "hikitsugi": ["engine.js", "phone/parts.js", "engine.css", "favicon.ico", "favicon.svg", "apple-touch-icon.png", "stories/index.json"]}[id]
for d in [*dirs, f"stories/{id}"]:
    shutil.copytree(root / d, out / d, dirs_exist_ok=True, ignore=shutil.ignore_patterns("STORY.md"))
for f in files:
    (out / f).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(root / f, out / f)
page = (root / id / "index.html").read_text().replace("../", "").replace("viewport-fit=cover,", "")
if id == "daitaiki":
    page = page.replace("<title>代替機</title>", """<title>代替機</title>
<meta name="claude:search" content="ブラウザで遊ぶミステリーのテキストアドベンチャー。スマートフォンの画面の中で、メッセージ、電話、写真、地図、さいふなどのアプリを切り替え、自由な言葉で登場人物とやり取りする。修理店で借りた電話に、前の持ち主あてのメッセージが届く。結末は7通り。インタラクティブノベル、推理ゲーム。">""")
if id == "mio":
    page = re.sub(r"<meta http-equiv=\"Content-Security-Policy\"[^>]*>\n|<!--.*?-->\n", "", page)  # claude.ai の側で絞られている
    page = page.replace('src="mio.js"', 'src="mio/mio.js"').replace('href="mio.css"', 'href="mio/mio.css"').replace("<title>ミオのスマホ</title>", """<title>ミオのスマホ</title>
<meta name="claude:search" content="スマートフォンの画面の中で進む、15分ほどの体験ノベル。高校2年のミオになって、アラームを止め、通知を開き、返事を選んで送る。インタラクティブノベル。">""")
if id == "kounin":
    page = re.sub(r"<meta http-equiv=\"Content-Security-Policy\"[^>]*>\n|<!--.*?-->\n", "", page)
    page = page.replace('src="kounin.js"', 'src="kounin/kounin.js"').replace('href="kounin.css"', 'href="kounin/kounin.css"').replace("<title>後任</title>", """<title>後任</title>
<meta name="claude:search" content="スマートフォンの画面の中で進む体験ノベルの試作。専門学校生のハルになって、通知を開き、返事を選んで送る。先輩に代わりを頼まれた単発のバイトが始まる。インタラクティブノベル。">""")
(out / "index.html").write_text(page)
