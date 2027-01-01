"""4作品で共通のバージョンを上げる。使い方: python3 tools/version.py（中身が変わっていれば上げる）、--check（上げ忘れを確かめるだけ）"""
import hashlib, re, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
root = Path(__file__).resolve().parent.parent
file = root / "version.js"

def mark():
    """遊ぶ人に届くファイルの中身から作る印。version.js 自身と、文書は含めない"""
    files = [root / f for f in ("ai.js", "api.js", "logic.js", "engine.js", "engine.css")]
    for d in ("phone", "hikitsugi", "daitaiki", "mio", "kounin", "stories"):
        files += [p for p in (root / d).rglob("*") if p.is_file() and p.suffix in (".js", ".css", ".html", ".json", ".txt", ".svg")]
    h = hashlib.sha256()
    for p in sorted(files):
        h.update(str(p.relative_to(root)).encode() + b"\0" + p.read_bytes())
    return h.hexdigest()[:12]

def read():
    s = file.read_text()
    return s, re.search(r'VERSION = "(.*?)"', s)[1], re.search(r"中身の印: ?(.*)", s)[1]

if __name__ == "__main__":
    s, old, was = read()
    now = mark()
    if now == was:
        print("今のバージョン", old)
    elif "--check" in sys.argv:
        sys.exit("中身が変わっています。python3 tools/version.py でバージョンを上げてください")
    else:
        day = datetime.now(timezone(timedelta(hours=9))).strftime("%Y.%m.%d")
        n = int(old.split("-")[1]) + 1 if old.startswith(day) else 1
        file.write_text(re.sub(r"中身の印:.*", "中身の印: " + now, s.replace(f'VERSION = "{old}"', f'VERSION = "{day}-{n}"')))
        print(old or "なし", "から", f"{day}-{n}", "に上げました")
