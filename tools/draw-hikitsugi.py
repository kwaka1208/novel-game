# 第1話の挿し絵（式典の写真と地図以外）を書き出す。使い方: python3 tools/draw-hikitsugi.py
import math, os, random
out = os.path.join(os.path.dirname(__file__), "../stories/hikitsugi/")
random.seed(7)
OLD = '<defs><radialGradient id="v" cx=".5" cy=".48" r=".75"><stop offset=".6" stop-color="#2a2118" stop-opacity="0"/><stop offset="1" stop-color="#2a2118" stop-opacity=".5"/></radialGradient><filter id="g"><feTurbulence baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .2 0 0 0 0 .17 0 0 0 0 .13 0 0 0 .5 -.12"/></filter></defs>'
AGE = '<rect width="800" height="520" fill="url(#v)"/><rect width="800" height="520" filter="url(#g)" opacity=".5"/>'
def save(name, w, h, body): open(out + name, "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{body}</svg>')
def fig(x, y, s, coat, hat=None, arm="", hair="#2b2925", leg="#3b3833", skirt=False):
    b = f'<g transform="translate({x} {y}) scale({s})">'
    b += (f'<path d="M-17 -48L-22 -10H22L17 -48z" fill="{leg}"/><path d="M-9 -10V0M9 -10V0" stroke="#cfc5b4" stroke-width="7"/>' if skirt else f'<path d="M-9 -46V0M9 -46V0" stroke="{leg}" stroke-width="13"/>')
    b += f'<path d="M-20 -88Q0 -100 20 -88L22 -44H-22z" fill="{coat}"/>{arm}<circle cy="-112" r="16" fill="#cfc5b4"/>'
    b += (f'<path d="M-18 -112Q-16 -134 0 -133Q16 -134 18 -112L14 -118H-14z" fill="{hat}"/><path d="M-14 -101L0 -93L14 -101" stroke="{hat}" stroke-width="5" fill="none"/>' if hat else f'<path d="M-17 -110Q-18 -131 0 -130Q18 -131 17 -110Q8 -120 -17 -110z" fill="{hair}"/>')
    return b + '<circle cx="-5" cy="-110" r="1.8" fill="#2b2925"/><circle cx="6" cy="-110" r="1.8" fill="#2b2925"/><path d="M-5 -103q5 5 10 0" stroke="#6d6456" stroke-width="2" fill="none"/></g>'
def fish(x, y, r, c="#8c8373", s=1): return f'<g transform="translate({x} {y}) rotate({r}) scale({s})"><path d="M-24 0Q-6 -13 16 -2L28 -9V9L16 2Q-6 13 -24 0z" fill="{c}"/><circle cx="-15" cy="-2" r="2" fill="#efe8da"/></g>'

# 資料館の外観（サイトの表紙）
gull = lambda x, y, s: f'<path d="M{x} {y}q{10*s} {-9*s} {18*s} 0q{8*s} {-9*s} {18*s} 0" stroke="#fff" stroke-width="{3*s}" fill="none"/>'
tiles = "".join(f'<path d="M{x} {150+abs(x-640)*0.0}L{640+(x-640)*1.28} 236" stroke="#2d4654" stroke-width="3"/>' for x in range(450, 850, 26))
win = "".join(f'<rect x="{x}" y="278" width="54" height="74" fill="#355b6b"/><path d="M{x+27} 278v74M{x} 315h54" stroke="#f7f3e9" stroke-width="4"/><path d="M{x+6} 306l18 -22" stroke="#9cc3cf" stroke-width="4"/>' for x in (430, 505, 720, 795))
save("museum.svg", 1200, 520, '<defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#7fbcd6"/><stop offset="1" stop-color="#dff0f2"/></linearGradient></defs><rect width="1200" height="520" fill="url(#s)"/>'
 '<g fill="#fff" opacity=".85"><ellipse cx="190" cy="105" rx="90" ry="22"/><ellipse cx="240" cy="88" rx="60" ry="26"/><ellipse cx="1010" cy="72" rx="100" ry="20"/><ellipse cx="960" cy="58" rx="46" ry="22"/></g>'
 '<path d="M0 300Q120 250 260 290T520 300V360H0z" fill="#6d9f94"/><rect y="318" width="1200" height="110" fill="#3f8ba6"/><path d="M40 345h120M230 372h160M980 344h130M900 380h90M60 400h90" stroke="#a9d3dd" stroke-width="4"/>'
 '<path d="M1040 318L1048 206h28l8 112z" fill="#fff"/><path d="M1045 250h34l2 24h-38z" fill="#d1543f"/><rect x="1046" y="184" width="32" height="22" fill="#ffe9b0"/><path d="M1040 184l22-18 22 18z" fill="#d1543f"/><path d="M980 330q70-26 220-20v30H980z" fill="#5f8f79"/>'
 '<path d="M150 372h64l-12 20h-42zM182 372v-58l34 46z" fill="#fff"/>' + gull(300,150,1)+gull(356,176,.7)+gull(880,130,.9) +
 '<path d="M0 430Q300 392 640 398T1200 420V520H0z" fill="#8fb27a"/><path d="M560 520L606 398h68L740 520z" fill="#e9dfc8"/>'
 '<rect x="400" y="236" width="480" height="166" fill="#f7f3e9"/><path d="M400 376h480v26H400z" fill="#b9b2a1"/><path d="M450 150H830L900 240H380z" fill="#3f5f70"/>' + tiles + '<path d="M440 150h400" stroke="#2d4654" stroke-width="12" stroke-linecap="round"/><path d="M374 240h532" stroke="#2d4654" stroke-width="10"/>'
 + win + '<path d="M570 268L640 222L710 268z" fill="#3f5f70"/><rect x="584" y="268" width="112" height="134" fill="#e6decb"/><rect x="604" y="304" width="72" height="98" fill="#7a5638"/><path d="M640 304v98" stroke="#5a3d26" stroke-width="4"/><rect x="592" y="274" width="96" height="24" rx="3" fill="#5a3d26"/><text x="640" y="292" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="17" fill="#fff">郷土資料館</text>'
 '<path d="M300 420Q306 340 286 270" stroke="#6b4e34" stroke-width="15" fill="none"/><g fill="#44715a"><ellipse cx="270" cy="262" rx="72" ry="24"/><ellipse cx="322" cy="300" rx="56" ry="19"/><ellipse cx="294" cy="226" rx="48" ry="19"/></g>'
 '<g fill="#d98a9c"><circle cx="930" cy="410" r="17"/><circle cx="955" cy="402" r="20"/><circle cx="982" cy="412" r="16"/></g><path d="M914 420h86v14h-86z" fill="#5f8f5a"/>'
 '<g transform="translate(770 440)"><path d="M0 0q-2-26 16-26q12 0 14 14q4 12 0 18z" fill="#fff"/><circle cx="6" cy="-28" r="11" fill="#fff"/><path d="M-3 -34l1-10 7 6zM8 -38l7-5 1 10z" fill="#fff"/><path d="M29 4q18 0 12-16" stroke="#fff" stroke-width="5" fill="none"/></g>')

# 港の朝市
b = OLD + '<rect width="800" height="520" fill="#d8cfbe"/><path d="M0 200h800v60H0z" fill="#a89f8e"/><path d="M60 200V90M60 96l54 78H60M640 200V70M640 78l-60 90h60" stroke="#6d6456" stroke-width="5" fill="#bdb3a1"/><path d="M20 196h130l-20 26H40zM560 196h170l-24 28H584z" fill="#5b554b"/><rect y="250" width="800" height="270" fill="#bfb4a1"/>'
for i, x in enumerate((40, 420)):
    b += f'<path d="M{x+14} 160V400M{x+326} 160V400" stroke="#5b5146" stroke-width="8"/>' + "".join(f'<path d="M{x+k*34} 130h34l{3} 50q-17 18-34 0z" fill="{"#efe8da" if (k+i)%2 else "#6d6255"}"/>' for k in range(10))
b += fig(150, 385, 1.25, "#7b7467", "#efe8da") + fig(290, 385, 1.2, "#4c4841", "#8c8373") + fig(520, 385, 1.25, "#5b554b", "#efe8da") + fig(660, 385, 1.3, "#6a645a")
b += '<rect x="30" y="335" width="350" height="92" fill="#857868"/><rect x="410" y="335" width="360" height="92" fill="#857868"/><path d="M30 365h350M30 396h350M410 365h360M410 396h360" stroke="#6b5f51" stroke-width="3"/>'
for x in (95, 205, 315, 480, 595, 705):
    b += f'<path d="M{x-48} 318h96l-10 34h-76z" fill="#5b5146"/>' + "".join(fish(x+random.randint(-24, 24), 312-k*5, random.randint(-25, 25), random.choice(["#8c8373", "#a89f8e", "#6d6456"])) for k in range(5)) + f'<ellipse cx="{x}" cy="319" rx="48" ry="6" fill="none" stroke="#4a4137" stroke-width="4"/>'
b += fig(250, 505, 1.35, "#37342f", hair="#8f8676", skirt=True) + fig(585, 505, 1.35, "#8c8373", skirt=True) + '<path d="M612 420h34v36h-34z" fill="#6b5f51"/>' + AGE
save("asaichi.svg", 800, 520, b)

# 灯台の点灯
b = OLD + '<defs><linearGradient id="k" x2="0" y2="1"><stop stop-color="#5b554b"/><stop offset="1" stop-color="#d8cfbe"/></linearGradient></defs><rect width="800" height="520" fill="url(#k)"/><path d="M470 128L-20 20V210z" fill="#fff8e8" opacity=".55"/><path d="M470 128L820 60V200z" fill="#fff8e8" opacity=".35"/><rect y="350" width="800" height="170" fill="#7b7467"/><path d="M40 380h130M210 410h190M70 450h150M640 392h120" stroke="#b8ad9b" stroke-width="4"/><path d="M300 520Q330 400 430 380T800 350V520z" fill="#37342f"/><path d="M428 386L446 160h48l18 226z" fill="#efe8da"/><path d="M470 160h24l18 226h-42z" fill="#c9bfae"/><rect x="438" y="148" width="64" height="12" fill="#37342f"/><rect x="448" y="108" width="44" height="40" fill="#fffaf0"/><path d="M448 108v40M463 108v40M477 108v40M492 108v40" stroke="#37342f" stroke-width="3"/><path d="M440 108q30-42 60 0z" fill="#37342f"/><rect x="460" y="330" width="20" height="50" rx="10" fill="#4c4841"/><circle cx="470" cy="128" r="34" fill="#fff8e8" opacity=".5"/>'
b += fig(590, 425, .62, "#6a645a", arm='<path d="M18 -80L36 -112" stroke="#6a645a" stroke-width="10"/>') + fig(630, 422, .6, "#8c8373", skirt=True) + fig(662, 424, .42, "#b8ad9b") + '<path d="M130 350h78l-14 22h-50zM168 350v-52l28 42z" fill="#2b2925"/>' + AGE
save("todai.svg", 800, 520, b)

# 小学校の運動会
b = OLD + '<rect width="800" height="520" fill="#ddd4c3"/><rect x="90" y="110" width="620" height="150" fill="#b8ad9b"/><path d="M78 110h644v-14H78z" fill="#6d6255"/><path d="M370 96V62h60v34z" fill="#b8ad9b" stroke="#6d6255" stroke-width="5"/><circle cx="400" cy="80" r="11" fill="#efe8da" stroke="#6d6255" stroke-width="3"/>' + "".join(f'<rect x="{x}" y="{y}" width="38" height="34" fill="#7b7467"/><path d="M{x+19} {y}v34" stroke="#cfc5b4" stroke-width="3"/>' for x in range(112, 690, 62) for y in (128, 192))
b += '<rect y="258" width="800" height="262" fill="#c8bda9"/><path d="M0 40Q200 120 400 40T800 40" stroke="#6d6456" stroke-width="3" fill="none"/>' + "".join(f'<path d="M{x} {40+40*math.sin(math.pi*((x%400)/400))*(1 if x<400 else 1):.0f}h32v24h-32z" fill="{random.choice(["#efe8da","#8c8373","#5b554b"])}" stroke="#6d6456"/>' for x in range(20, 780, 58))
b += fig(655, 320, 1.15, "#4c4841", hair="#8f8676") + '<g fill="none" stroke="#2b2925" stroke-width="2"><circle cx="649" cy="194" r="7"/><circle cx="664" cy="194" r="7"/></g><path d="M20 400Q400 408 780 400" stroke="#8a7a60" stroke-width="11"/><path d="M400 380v44" stroke="#efe8da" stroke-width="9"/>'
for k in range(5):
    for side in (-1, 1):
        x = 400 + side*(85+k*68); b += f'<g transform="translate({x} 466) rotate({side*16})">' + fig(0, 0, .92, "#f3ecdf", hair="#2b2925", leg="#4c4841", arm=f'<path d="M{-side*6} -78L{-side*34} -62" stroke="#cfc5b4" stroke-width="10"/>') + f'<path d="M-15 -109Q0 -116 15 -109" stroke="{"#fff" if side<0 else "#5b554b"}" stroke-width="6" fill="none"/></g>'
save("undokai.svg", 800, 520, b + AGE)

# 猫
cat = lambda c, e, i: f'<path d="M-92 70Q-104 -10 -84 -40L-92 -108L-38 -74Q0 -86 38 -74L92 -108L84 -40Q104 -10 92 70z" fill="{c}"/><path d="M-82 -88L-80 -56L-54 -72zM82 -88L80 -56L54 -72z" fill="{i}"/><g fill="{e}"><ellipse cx="-36" cy="-14" rx="16" ry="18"/><ellipse cx="36" cy="-14" rx="16" ry="18"/></g><g fill="#1d1b18"><ellipse cx="-36" cy="-14" rx="6" ry="15"/><ellipse cx="36" cy="-14" rx="6" ry="15"/></g><path d="M-8 14h16l-8 9z" fill="{i}"/><path d="M0 23q-2 14-18 12M0 23q2 14 18 12" stroke="#6b5a52" stroke-width="3" fill="none"/><path d="M-50 16l-56-8M-50 26l-54 10M50 16l56-8M50 26l54 10" stroke="#b7aca2" stroke-width="2.5"/>'
save("shiro.svg", 800, 520, '<rect width="800" height="520" fill="#d9c7a8"/><rect y="350" width="800" height="170" fill="#b08d62"/><path d="M0 392h800M0 446h800" stroke="#9a784f" stroke-width="4"/><rect x="520" y="40" width="200" height="190" fill="#e8f1f3" stroke="#f8f4ea" stroke-width="14"/><path d="M620 40v190M520 135h200" stroke="#f8f4ea" stroke-width="8"/><path d="M190 250h330l34-46H232z" fill="#9b7446"/><g transform="translate(355 218) scale(1.15)">'+cat("#fbfaf6","#8cb6c9","#eab4ae")+'</g><path d="M190 250h330v190H190z" fill="#c79a63"/><path d="M190 250l-62 40 22 24 40-24M520 250l66 34-20 28-46-24" fill="#b5874f"/><path d="M335 250h40v190h-40z" fill="#dcb983"/><path d="M230 372h70M230 390h48" stroke="#8b673b" stroke-width="5"/><g fill="#fbfaf6"><ellipse cx="300" cy="254" rx="25" ry="15"/><ellipse cx="412" cy="254" rx="25" ry="15"/></g>')
save("kuro.svg", 800, 520, '<rect width="800" height="520" fill="#26231f"/><path d="M0 0h250v520H0z" fill="#302c27"/><rect y="400" width="800" height="120" fill="#1f1c19"/><path d="M560 0h170v400H560z" fill="#39342e"/><path d="M290 420Q280 260 400 250Q520 260 510 420z" fill="#121110"/><g transform="translate(400 236)">'+cat("#121110","#d9c26a","#3a2f2c")+'</g><path d="M505 410q90 6 84-70" stroke="#121110" stroke-width="22" fill="none" stroke-linecap="round"/>')
