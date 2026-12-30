"""claude.ai で開く版のファイル一式を組み立てる。使い方: python3 tools/build-claude.py <hikitsugi|daitaiki> 出力先"""
import shutil, sys
from pathlib import Path
root, id, out = Path(__file__).resolve().parent.parent, sys.argv[1], Path(sys.argv[2])
dirs = {"daitaiki": ["phone"], "hikitsugi": []}[id]
files = ["ai.js", "api.js", "logic.js"] + {"daitaiki": [], "hikitsugi": ["engine.js", "engine.css", "favicon.ico", "favicon.svg", "apple-touch-icon.png", "stories/index.json"]}[id]
for d in [*dirs, f"stories/{id}"]:
    shutil.copytree(root / d, out / d, dirs_exist_ok=True, ignore=shutil.ignore_patterns("STORY.md"))
for f in files:
    (out / f).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(root / f, out / f)
page = (root / id / "index.html").read_text().replace("../", "").replace("viewport-fit=cover,", "")
if id == "daitaiki":
    page = page.replace("<title>代替機</title>", """<title>代替機</title>
<meta name="claude:search" content="ブラウザで遊ぶミステリーのテキストアドベンチャー。スマートフォンの画面の中で、メッセージ、電話、写真、地図、さいふなどのアプリを切り替え、自由な言葉で登場人物とやり取りする。修理店で借りた電話に、前の持ち主あてのメッセージが届く。結末は7通り。インタラクティブノベル、推理ゲーム。">""")
(out / "index.html").write_text(page)
