# 공유 이미지(OG)와 아임웹 상품 이미지 만들기: python3 _src/cards.py  (Playwright 필요)
import os, sys, http.server, threading
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); DOCS = os.path.join(os.path.dirname(HERE), 'docs')
from core import PRICE, HOURS, PACKS, won
import home
from home import PEOPLE, first, mix, casual, NEW
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=DOCS, **k)
    def translate_path(s, p): return os.environ.get('WS_TTF', '/home/claude/work/npm/ws/package/fonts/variable/WantedSansVariable.ttf') if p.startswith('/__ws.ttf') else super().translate_path(p)   # 카드에는 글자를 줄이지 않은 원본 글꼴을 쓴다
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8300), Q); threading.Thread(target=srv.serve_forever, daemon=True).start()
CSS = '''@font-face{font-family:WS;src:url(/__ws.ttf);font-weight:400 1000}*{box-sizing:border-box;margin:0;padding:0}body{font-family:WS,"Noto Sans KR",sans-serif;color:#0A1330;letter-spacing:-.035em;word-break:keep-all;background:#fff}
.og{position:relative;width:1200px;height:630px;overflow:hidden;background:#F4F7FB}.og .t{position:absolute;left:64px;top:0;bottom:0;width:560px;display:flex;flex-direction:column;justify-content:center}.og .lg{height:44px;width:auto;align-self:flex-start;margin-bottom:34px}.og h1{font-size:66px;line-height:1.2;font-weight:800;white-space:pre-line}.og p{font-size:29px;line-height:1.5;color:#38435E;margin-top:24px;letter-spacing:-.02em}
.ph{position:absolute;object-fit:cover;background:#ddd}.pr{border:10px solid #fff;box-shadow:0 24px 50px -22px rgba(16,30,66,.5)}.rd{border-radius:14px}
.tg{position:absolute;padding:9px 18px;border-radius:10px;font-size:23px;font-weight:700;letter-spacing:-.02em}.k{background:rgba(10,19,48,.85);color:#fff}.b{background:#1560FF;color:#fff}
.sq{position:relative;width:1000px;height:1000px;overflow:hidden;background:#F4F7FB}.sq h1{position:absolute;left:56px;top:138px;font-size:74px;line-height:1.18;font-weight:800;white-space:pre-line}.sq .lg{position:absolute;left:56px;top:58px;height:46px}.sq .bt{position:absolute;left:0;right:0;bottom:0;height:116px;background:#0A1330;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 56px;font-size:33px;font-weight:700}.sq .bt b{font-size:44px;font-weight:800}
.sg{padding:64px 56px 60px;background:#fff}.sg h2{font-size:52px;line-height:1.3;font-weight:800}.sgg{display:grid;grid-template-columns:1fr 1fr;gap:40px 36px;margin-top:38px}.sgg div{display:grid;grid-template-columns:1fr 1fr;align-items:center}.sgg img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px 0 0 12px;outline:1px solid rgba(16,30,66,.1);outline-offset:-1px}.sgg img+img{border:7px solid #fff;border-radius:2px;outline:0;box-shadow:0 0 0 1px #E0E6F0,0 18px 34px -16px rgba(16,30,66,.45);transform:translateX(-8px) scale(1.06)}.sgg figcaption{margin-top:20px;font-size:28px;font-weight:700}.sg p{margin-top:40px;font-size:23px;line-height:1.55;color:#66718C;letter-spacing:-.02em}
.g{position:absolute;display:grid;gap:12px}.sq .g.f img{width:184px}.g img{width:100%;aspect-ratio:3/4;object-fit:cover;border:5px solid #fff;box-shadow:0 0 0 1px #E0E6F0}'''
LG = '<img class="lg" src="/assets/img/logo-today.png">'
def og(h, p, b, a):
    return f'<div class="og"><div class="t">{LG}<h1>{h}</h1><p>{p}</p></div><img class="ph rd" src="/assets/p/{b}.webp" style="left:556px;top:112px;width:270px;height:360px"><span class="tg k" style="left:556px;top:488px;font-size:21px">평소에 찍은 사진</span><img class="ph pr" src="/assets/p/{a}.webp" style="left:806px;top:66px;width:338px;height:450px"><span class="tg b" style="left:806px;top:532px;width:338px;text-align:center">오늘증명</span></div>'
def grid(h, p, L):
    return f'<div class="og"><div class="t">{LG}<h1>{h}</h1><p>{p}</p></div><div class="g" style="left:650px;top:-46px;width:600px;grid-template-columns:repeat(3,1fr);transform:rotate(4deg)">' + ''.join(f'<img src="/assets/p/{x}.webp">' for x in L) + '</div></div>'
def tool(h, p):
    ln = lambda y, t: f'<i style="position:absolute;left:0;right:-150px;top:{y}px;border-top:3px dashed #1560FF"></i><span class="tg b" style="right:-150px;top:{y-22}px;font-size:21px;padding:7px 14px">{t}</span>'
    return f'<div class="og"><div class="t">{LG}<h1>{h}</h1><p>{p}</p></div><div style="position:absolute;left:660px;top:70px;width:350px;height:450px;background:#fff;box-shadow:0 0 0 2px #0A1330"><div style="position:absolute;inset:0;overflow:hidden"><img src="/assets/p/p05-a.webp" style="position:absolute;left:-29px;top:7px;width:409px;height:545px"></div>{ln(43,"정수리")}{ln(384,"턱")}</div><span class="tg k" style="left:660px;top:538px;width:350px;text-align:center;font-size:24px">3.5 x 4.5cm, 413 x 531px</span></div>'
def sq(b, a, k='one'):
    f = PACKS[k].get('fast'); h = f'{f}\n증명사진' if f else '가장 자연스러운\n증명사진'; t = f'결제하고 {PACKS[k]["t"]} 안에 이메일로' if f else '옷, 배경, 보정 3단계를 골라요'
    return f'''<div class="sq">{LG}<h1 style="top:128px;font-size:70px">{h}</h1><img class="ph rd" src="/assets/p/{b}.webp" style="left:56px;top:392px;width:330px;height:440px"><span class="tg k" style="left:72px;top:772px;font-size:23px">올린 사진</span><svg style="position:absolute;left:404px;top:566px" width="92" height="92" viewBox="0 0 92 92" fill="none"><circle cx="46" cy="46" r="46" fill="#1560FF"/><path d="M28 46h34M49 32l14 14-14 14" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><img class="ph pr" src="/assets/p/{a}.webp" style="left:514px;top:326px;width:430px;height:530px;object-position:50% 30%"><span class="tg b" style="left:540px;top:792px;font-size:25px">오늘증명</span><div class="bt"><span>{t}</span><b>{won(PACKS[k]["price"])}</b></div></div>'''
def shop(b, a, ps, k='one'):      # 아임웹 상품 상세에 걸린 이미지. 사람이 늘면 아래 예시도 저절로 늘어난다 (주소는 그대로)
    li = ''.join(f'<figure><div><img src="/assets/p/{p}-bm.webp"><img src="/assets/p/{p}-am.webp"></div><figcaption>{PEOPLE[p][1]}</figcaption></figure>' for p in ps)
    return f'''<div style="width:1000px">{sq(b, a, k)}<div class="sg"><h2>이런 사진이 이렇게 바뀌어요</h2><div class="sgg">{li}</div><p>예시는 사용 허락을 받은 모델 사진이고, 증명사진은 그 사진으로 오늘증명이 AI를 활용해 만들었어요.</p></div></div>'''
def nine():      # 옷과 배경이 다른 9장: 여성과 남성을 번갈아, 최근에 더한 사람부터
    l, r = home.faces(); L = list(l) + list(r); more = [x for k in NEW for x in casual(k) if x not in L]
    return (L + more)[:9]
def guide(k='one'):      # 결제한 사람이 내려받는 안내 그림
    by = f'결제가 확인된 때부터 {PACKS[k]["t"]} 안에' if PACKS[k].get('t') else f'늦어도 {HOURS}시간 안에'
    st = [('접수 확인', '결제가 끝나면 오늘증명으로 돌아가 올려 둔 사진이 자동으로 접수돼요. 접수 확인 메일이 가요.'), ('접수가 안 됐다면', 'aihuman.ai.kr/order 에서 주문번호와 이메일, 사진을 보내 주세요.'), ('완성 사진 받기', f'{by} 이메일로 보내 드려요. 스팸함도 확인해 주세요.'), ('다시 만들기', '닮지 않으면 받은 날부터 7일 안에 메일에 답장해 주세요.')]
    return '<div style="width:1000px;height:1240px;background:#fff;padding:70px;position:relative"><img src="/assets/img/logo-today.png" style="height:56px"><h1 style="font-size:58px;line-height:1.25;font-weight:800;margin:54px 0 40px">결제해 주셔서<br>감사해요</h1>' + ''.join(f'<div style="border-top:2px solid #E0E6F0;padding:30px 0"><b style="font-size:33px;color:#1560FF">{a}</b><p style="font-size:30px;line-height:1.55;color:#38435E;margin-top:8px;letter-spacing:-.02em">{b}</p></div>' for a, b in st) + '<p style="position:absolute;left:70px;bottom:56px;font-size:26px;color:#66718C">문의 contact@skkc.co.kr</p></div>'
CARDS = {
 'shop/guide': guide(), 'shop/guide-h1': guide('h1'), 'shop/guide-m10': guide('m10'),
 'og/og': og('가장\n자연스러운\n증명사진', f'AI 티 안 나게, 1장 {PRICE}', 'p03-b', 'p03-a'),
 'og/job': og('사진관\n예약 없이\n취업사진', f'폰 사진 한 장으로, {PRICE}', 'p07-b', 'p07-a'),
 'og/suit': og('정장 없어도\n정장 입은\n증명사진', f'목선과 빛까지 맞춰서, {PRICE}', 'p01-b', 'p01-a'),
 'og/career': og('40·50대\n이력서 사진', '나이 그대로 단정하게', 'p04-b', 'p04-a'),
 'og/profile': og('소개 페이지에\n올릴\n프로필 사진', f'여행 사진도 괜찮아요, {PRICE}', 'p03-b', 'p03-l1'),
 'og/tool': tool('증명사진 규격,\n무료로\n딱 맞게', '여권, 운전면허, 큐넷, 비자까지'),
 'og/guide': og('증명사진\n가이드', '찍는 법부터 규격, 옷차림까지', 'p02-b', 'p02-a'),
 'og/set': grid('옷도 배경도\n고르는 대로', f'증명사진 1장 {PRICE}', nine()),
 'shop/one': shop('p01-n', 'p01-a', (lambda L: L + ['p01'] * (len(L) % 2))([p for p in NEW if p != 'p01'])),
 'shop/h1': shop('p02-n', 'p02-a', (lambda L: L + ['p02'] * (len(L) % 2))([p for p in NEW if p != 'p02']), 'h1'),
 'shop/m10': shop('p08-n', 'p08-a', (lambda L: L + ['p08'] * (len(L) % 2))([p for p in NEW if p != 'p08']), 'm10'),
 'shop/sq-h1': sq('p02-n', 'p02-a', 'h1'), 'shop/sq-m10': sq('p08-n', 'p08-a', 'm10'),      # 상품 대표 이미지 (정사각형)
}
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 1300}, device_scale_factor=1)
    for k, h in CARDS.items():
        if len(sys.argv) > 1 and sys.argv[1] not in k: continue
        g.goto('http://127.0.0.1:8300/404.html'); g.set_content(f'<base href="http://127.0.0.1:8300/"><style>{CSS}</style>{h}'); g.wait_for_load_state('networkidle'); g.evaluate('document.fonts.ready'); g.wait_for_timeout(250)
        g.locator('body > div').screenshot(path='/tmp/c.png'); f = f'{DOCS}/assets/{k}.jpg'; Image.open('/tmp/c.png').convert('RGB').save(f, quality=88, optimize=True, progressive=True); print(k, os.path.getsize(f) // 1024, 'KB')
    b.close()
