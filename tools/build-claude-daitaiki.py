"""claude.ai で開く「代替機」のファイル一式を組み立てる。使い方: python3 tools/build-claude-daitaiki.py 出力先"""
import shutil, sys
from pathlib import Path
root, out = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
for d in ("phone", "stories/daitaiki"):
    shutil.copytree(root / d, out / d, dirs_exist_ok=True, ignore=shutil.ignore_patterns("STORY.md"))
for f in ("ai.js", "api.js", "logic.js"):
    shutil.copy(root / f, out / f)
page = (root / "daitaiki/index.html").read_text()
page = "\n".join(l for l in page.split("\n") if "noindex" not in l and "リンクせず" not in l)
page = page.replace("../", "").replace("viewport-fit=cover,", "").replace("<title>代替機</title>", """<title>代替機</title>
<meta name="claude:search" content="ブラウザで遊ぶミステリーのテキストアドベンチャー。スマートフォンの画面の中で、メッセージ、電話、写真、地図、さいふなどのアプリを切り替え、自由な言葉で登場人物とやり取りする。修理店で借りた電話に、前の持ち主あてのメッセージが届く。結末は7通り。インタラクティブノベル、推理ゲーム。">""")
(out / "index.html").write_text(page)
