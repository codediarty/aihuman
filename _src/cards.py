# 공유 이미지(OG)와 아임웹 상품 이미지 만들기: python3 _src/cards.py  (Playwright 필요)
import os, sys, http.server, threading
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); DOCS = os.path.join(os.path.dirname(HERE), 'docs')
from core import PACKS, HOURS, won
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=DOCS, **k)
    def translate_path(s, p): return os.environ.get('WS_TTF', '/home/claude/work/npm/ws/package/fonts/variable/WantedSansVariable.ttf') if p.startswith('/__ws.ttf') else super().translate_path(p)   # 카드에는 글자를 줄이지 않은 원본 글꼴을 쓴다
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8300), Q); threading.Thread(target=srv.serve_forever, daemon=True).start()
B, P = PACKS['basic'], PACKS['premium']
CSS = '''@font-face{font-family:WS;src:url(/__ws.ttf);font-weight:400 1000}*{box-sizing:border-box;margin:0;padding:0}body{font-family:WS,"Noto Sans KR",sans-serif;color:#0A1330;letter-spacing:-.035em;word-break:keep-all;background:#fff}
.og{position:relative;width:1200px;height:630px;overflow:hidden;background:#F4F7FB}.og .t{position:absolute;left:64px;top:0;bottom:0;width:560px;display:flex;flex-direction:column;justify-content:center}.og .lg{height:44px;width:auto;align-self:flex-start;margin-bottom:34px}.og h1{font-size:66px;line-height:1.2;font-weight:800;white-space:pre-line}.og p{font-size:29px;line-height:1.5;color:#38435E;margin-top:24px;letter-spacing:-.02em}
.ph{position:absolute;object-fit:cover;background:#ddd}.pr{border:10px solid #fff;box-shadow:0 24px 50px -22px rgba(16,30,66,.5)}.rd{border-radius:14px}
.tg{position:absolute;padding:9px 18px;border-radius:10px;font-size:23px;font-weight:700;letter-spacing:-.02em}.k{background:rgba(10,19,48,.85);color:#fff}.b{background:#1560FF;color:#fff}
.sq{position:relative;width:1000px;height:1000px;overflow:hidden;background:#F4F7FB}.sq h1{position:absolute;left:56px;top:138px;font-size:74px;line-height:1.18;font-weight:800;white-space:pre-line}.sq .lg{position:absolute;left:56px;top:58px;height:46px}.sq .bt{position:absolute;left:0;right:0;bottom:0;height:116px;background:#0A1330;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 56px;font-size:33px;font-weight:700}.sq .bt b{font-size:44px;font-weight:800}
.g{position:absolute;display:grid;gap:12px}.sq .g.f img{width:184px}.g img{width:100%;aspect-ratio:3/4;object-fit:cover;border:5px solid #fff;box-shadow:0 0 0 1px #E0E6F0}'''
LG = '<img class="lg" src="/assets/img/logo.png">'
def og(h, p, b, a):
    return f'<div class="og"><div class="t">{LG}<h1>{h}</h1><p>{p}</p></div><img class="ph rd" src="/assets/p/{b}.webp" style="left:556px;top:112px;width:270px;height:360px"><span class="tg k" style="left:556px;top:488px;font-size:21px">평소에 찍은 사진</span><img class="ph pr" src="/assets/p/{a}.webp" style="left:806px;top:66px;width:338px;height:450px"><span class="tg b" style="left:806px;top:532px;width:338px;text-align:center">AI휴먼 증명사진</span></div>'
def grid(h, p, L):
    return f'<div class="og"><div class="t">{LG}<h1>{h}</h1><p>{p}</p></div><div class="g" style="left:650px;top:-46px;width:600px;grid-template-columns:repeat(3,1fr);transform:rotate(4deg)">' + ''.join(f'<img src="/assets/p/{x}.webp">' for x in L) + '</div></div>'
def tool(h, p):
    ln = lambda y, t: f'<i style="position:absolute;left:0;right:-150px;top:{y}px;border-top:3px dashed #1560FF"></i><span class="tg b" style="right:-150px;top:{y-22}px;font-size:21px;padding:7px 14px">{t}</span>'
    return f'<div class="og"><div class="t">{LG}<h1>{h}</h1><p>{p}</p></div><div style="position:absolute;left:660px;top:70px;width:350px;height:450px;background:#fff;box-shadow:0 0 0 2px #0A1330"><div style="position:absolute;inset:0;overflow:hidden"><img src="/assets/p/p05-a.webp" style="position:absolute;left:-29px;top:7px;width:409px;height:545px"></div>{ln(43,"정수리")}{ln(384,"턱")}</div><span class="tg k" style="left:660px;top:538px;width:350px;text-align:center;font-size:24px">3.5 x 4.5cm, 413 x 531px</span></div>'
def sq(pk, b, L):
    n = pk['n']; cols = 5
    return f'<div class="sq">{LG}<h1>사진 1장으로\n증명사진 {n}장</h1><img class="ph rd" src="/assets/p/{b}.webp" style="right:56px;top:58px;width:206px;height:275px"><span class="tg k" style="right:72px;top:276px;font-size:20px">올린 사진</span><div class="g{"" if n > 5 else " f"}" style="left:56px;right:56px;{"top:392px;grid-template-columns:repeat(5,1fr)" if n > 5 else "top:372px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px 14px;left:130px;right:130px"}">' + ''.join(f'<img src="/assets/p/{x}.webp">' for x in L[:n]) + f'</div><div class="bt"><span>정장, 배경, 보정까지 전부 제공</span><b>{won(pk["price"])}</b></div></div>'
GW = ['p05-a'] + [f'gw{i}' for i in range(1, 10)]; GM = ['p01-a'] + [f'gm{i}' for i in range(1, 10)]
def guide():
    st = [('접수 확인', '결제가 끝나면 AI휴먼으로 돌아가 올려 둔 사진이 자동으로 접수돼요. 접수 확인 메일이 가요.'), ('접수가 안 됐다면', 'aihuman.ai.kr/order 에서 주문번호와 이메일, 사진을 보내 주세요.'), ('완성 사진 받기', f'늦어도 {HOURS}시간 안에 이메일로 보내 드려요. 스팸함도 확인해 주세요.'), ('다시 만들기', '닮지 않으면 받은 날부터 7일 안에 메일에 답장해 주세요. 1번 무료예요.')]
    return '<div style="width:1000px;height:1240px;background:#fff;padding:70px;position:relative"><img src="/assets/img/logo.png" style="height:50px"><h1 style="font-size:58px;line-height:1.25;font-weight:800;margin:54px 0 40px">결제해 주셔서<br>감사해요</h1>' + ''.join(f'<div style="border-top:2px solid #E0E6F0;padding:30px 0"><b style="font-size:33px;color:#1560FF">{a}</b><p style="font-size:30px;line-height:1.55;color:#38435E;margin-top:8px;letter-spacing:-.02em">{b}</p></div>' for a, b in st) + '<p style="position:absolute;left:70px;bottom:56px;font-size:26px;color:#66718C">문의 contact@skkc.co.kr</p></div>'
CARDS = {
 'shop/guide': guide(),
 'og/og': og('폰 사진이\n사진관\n증명사진으로', f'{B["n"]}장 {won(B["price"])}, 늦어도 {HOURS}시간 안에', 'p01-b', 'p01-a'),
 'og/tool': tool('증명사진 규격,\n무료로\n딱 맞게', '여권, 운전면허, 큐넷, 비자까지'),
 'og/guide': og('증명사진\n가이드', '찍는 법부터 규격, 옷차림까지', 'p02-b', 'p02-a'),
 'og/set': grid('사진 한 장으로\n증명사진\n열 장', f'{P["n"]}장 {won(P["price"])}, 전부 제공', ['gw1', 'gm1', 'gw3', 'gm3', 'gw6', 'gm5', 'gw5', 'gm8', 'gw9']),
 'shop/basic': sq(B, 'p01-n', GM), 'shop/premium': sq(P, 'p05-n', GW),
}
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 1300}, device_scale_factor=1)
    for k, h in CARDS.items():
        if len(sys.argv) > 1 and sys.argv[1] not in k: continue
        g.goto('http://127.0.0.1:8300/404.html'); g.set_content(f'<base href="http://127.0.0.1:8300/"><style>{CSS}</style>{h}'); g.wait_for_load_state('networkidle'); g.evaluate('document.fonts.ready'); g.wait_for_timeout(250)
        g.locator('body > div').screenshot(path='/tmp/c.png'); f = f'{DOCS}/assets/{k}.jpg'; Image.open('/tmp/c.png').convert('RGB').save(f, quality=88, optimize=True, progressive=True); print(k, os.path.getsize(f) // 1024, 'KB')
    b.close()
