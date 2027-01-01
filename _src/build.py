# 오늘증명 사이트 만들기: python3 _src/build.py -> docs/
import os, sys, json, re, shutil, hashlib, glob
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import core
from core import *
OUT = os.path.join(os.path.dirname(HERE), 'docs')
def rd(p): return open(os.path.join(HERE, p), encoding='utf-8').read()
def wr(p, s):
    f = os.path.join(OUT, p); os.makedirs(os.path.dirname(f), exist_ok=True)
    open(f, 'w', encoding='utf-8').write(s)
PRODUCTS = json.loads(rd('products.json'))      # 아임웹 상품 번호 {"basic": "", "premium": ""}
packs_js = {k: dict(v, idx=PRODUCTS.get(k, '')) for k, v in PACKS.items()}
JS = {n: rd(f'js/{n}.js') for n in ('store', 'site', 'send', 'make', 'order', 'crop', 'melt', 'line')}
WARP = json.loads(rd('warp.json')); _no = [p for p in json.loads(rd('people.json'))['people'] if p not in WARP]
if _no: print('!! 전환 격자가 없는 사람', _no, '-> python3 /home/claude/work/morph.py', *_no)
JS['melt'] = JS['melt'].replace('__WARP__', json.dumps(WARP, separators=(',', ':')))   # 얼굴 자리를 맞추는 격자 (morph.py)
JS['store'] = JS['store'].replace('__HOURS__', str(HOURS)).replace('__DAY__', json.dumps(DAY)).replace('__PACKS__', json.dumps(packs_js, ensure_ascii=False)).replace('__OUTFITS__', json.dumps({**{v: t for v, _, t in OUTFITS}, 'keep': '입은 옷 그대로', 'any': '알아서 골라 주세요'}, ensure_ascii=False)).replace('__CUTS__', json.dumps({v: k for v, k, _ in OUTFITS})).replace('__SKINS__', json.dumps({v: f'{n}단계 {t}' for v, n, t, _ in LEVELS}, ensure_ascii=False)).replace('__LEVELS__', json.dumps({v: n for v, n, _, _ in LEVELS})).replace("contact: 'contact@skkc.co.kr',", f"contact: '{CONTACT}', buy: '{PRODUCTS.get('buy','')}',")
CSS = rd('css/site.css'); OBC = rd('css/ob.css')      # ob.css 는 맡기기 화면에서만 쓴다
core.VER = hashlib.md5((CSS + OBC + ''.join(JS.values())).encode()).hexdigest()[:8]
os.makedirs(OUT + '/assets/js', exist_ok=True)
for n, s in JS.items(): wr(f'assets/js/{n}.js', s)
wr('assets/css/id.css', re.sub(r'\n+', '\n', CSS)); wr('assets/css/ob.css', re.sub(r'\n+', '\n', OBC))
import home, forms, onboard
PAGES = []   # (경로, 제목, 설명, html, 색인여부)
def add(path, title, desc, body, **k):
    idx = not k.get('noindex'); html_ = page(title, desc, path, body, **k)
    wr((path.strip('/') + '/index.html').lstrip('/'), html_); PAGES.append(dict(path=path, title=title, desc=desc, index=idx))
LMK = json.loads(rd('lmk.json')); REV = json.loads(rd('reviews.json'))
add('/', '오늘증명 | AI 티 안 나는 증명사진 전문 서비스', f'AI 티 안 나는 증명사진 전문 서비스, 오늘증명. 폰으로 찍은 사진만 올리면 가장 자연스러운 증명사진을 이메일로 보내 드려요. 옷과 배경, 보정 3단계를 고를 수 있고 1장 {PRICE}, 늦어도 {HOURS}시간 안에 도착해요.',
    home.body(LMK, REV), ld=[ORG, WEB, SERVICE, {'@type': 'WebPage', '@id': SITE + '/#page', 'url': SITE + '/', 'name': 'AI 증명사진', 'isPartOf': {'@id': SITE + '/#web'}, 'about': {'@id': SITE + '/#service'}, 'primaryImageOfPage': SITE + '/assets/og/og.jpg', 'inLanguage': 'ko-KR', 'dateModified': PUB}, faq_ld(home.FAQ)],
    js=('store', 'site', 'melt', 'line'), head_extra=home.FWD + ''.join(f'<link rel="preload" as="image" href="/assets/p/{n}.webp">' for n in (home.ORDER[0] + '-bm', home.ORDER[0] + '-am')))
add('/make/', '증명사진 만들기 | 오늘증명', '몇 가지만 고르고 휴대폰 사진을 올리면 증명사진을 만들어 이메일로 보내 드려요.', onboard.make(), noindex=True, js=('store', 'send', 'site', 'melt', 'make'), dockon=False, bare='obd',
    head_extra=f'<link rel="stylesheet" href="/assets/css/ob.css?v={core.VER}">' + ''.join(f'<link rel="preload" as="image" href="/assets/p/{n}.webp">' for n in (home.ORDER[0] + '-bm', home.ORDER[0] + '-am')))
add('/order/', '접수 확인 | 오늘증명', '결제한 주문의 사진 접수 상태를 확인해요.', forms.order(), noindex=True, js=('store', 'send', 'site', 'order'), dockon=False)
try:
    import site_pages; site_pages.build(add)
except ImportError as e: print('pages 없음', e)
print(len(PAGES), 'pages', core.VER)
json.dump(PAGES, open(os.path.join(HERE, 'pages.out.json'), 'w'), ensure_ascii=False, indent=0)

# ---------------- 옛 글 수정 사이트, 찾기 쉬운 파일들 ----------------
import old
from core import header, footer, head, dock, icon, esc
new_paths = {p['path'] for p in PAGES}
n, moved = old.run(new_paths); print('옛 화면', n)
wr('404.html', page('페이지를 찾을 수 없어요 | 오늘증명', '주소가 바뀌었거나 없는 페이지예요.', '/404.html', f'<div class="w nar" style="padding-top:110px;padding-bottom:140px;text-align:center"><h1>페이지를 찾을 수 없어요</h1><p class="lead" style="margin-top:16px">주소가 바뀌었거나 없는 페이지예요. 아래에서 이어서 찾아보세요.</p><div class="cta"><a class="btn btn-b" href="/">처음 화면으로</a><a class="btn btn-l" href="/size/">증명사진 사이즈 맞추기</a><a class="btn btn-l" href="/text/">AI 글 수정</a></div></div>', noindex=True, dockon=False))
IDX = [p for p in PAGES if p['index']]
PR = lambda u: '1.0' if u == '/' else '0.9' if u in ('/price/', '/examples/', '/job-photo/', '/suit/', '/size/', '/passport/') else '0.8' if u.count('/') == 2 and u not in ('/terms/', '/privacy/', '/refund/', '/about/') else '0.6' if '/guide/' in u else '0.3'
_P = [k + '-a' for k in home.ORDER]; imgs = {'/': _P[:8] + ['gw1', 'gm1'], '/examples/': _P + ['gw1', 'gw3', 'gw5', 'gm1', 'gm5', 'gm7'], '/job-photo/': ['p07-a'], '/suit/': ['p03-a'], '/career-photo/': ['p04-a', 'p04-l1'], '/profile-photo/': ['p03-l1', 'p07-l1']}
LIVE = ('/', '/examples/', '/job-photo/', '/career-photo/', '/suit/', '/background/', '/selfie/', '/employee-card/', '/profile-photo/', '/guide/man-outfit/', '/guide/woman-outfit/')      # 사람을 더하면 내용이 바뀌는 쪽
import guides; GD = {f'/guide/{k}/': v for k, v in guides.DATE.items()}      # 나중에 더한 글의 날짜
wr('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + '\n'.join(f'<url><loc>{SITE}{p["path"]}</loc><lastmod>{home.PJ.get("updated", PUB) if p["path"] in LIVE else GD.get(p["path"], PUB)}</lastmod><priority>{PR(p["path"])}</priority>' + ''.join(f'<image:image><image:loc>{SITE}/assets/p/{i}.webp</image:loc></image:image>' for i in imgs.get(p['path'], [])) + '</url>' for p in IDX) + '\n</urlset>\n')
from email.utils import format_datetime
from datetime import datetime, timezone, timedelta
dtf = lambda d: format_datetime(datetime(*map(int, d.split('-')), 9, 0, tzinfo=timezone(timedelta(hours=9)))); dt = dtf(max([PUB] + list(GD.values())))
gd = sorted([p for p in IDX if p['path'].startswith('/guide/') and p['path'] != '/guide/'], key=lambda p: GD.get(p['path'], PUB), reverse=True)
wr('rss.xml', f'<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>오늘증명 가이드</title><link>{SITE}/guide/</link><description>증명사진 찍는 법, 규격, 옷차림, 파일 용량</description><language>ko</language><lastBuildDate>{dt}</lastBuildDate><atom:link href="{SITE}/rss.xml" rel="self" type="application/rss+xml"/>' + ''.join(f'<item><title>{esc(p["title"].split(" | ")[0])}</title><link>{SITE}{p["path"]}</link><guid isPermaLink="true">{SITE}{p["path"]}</guid><description>{esc(p["desc"])}</description><pubDate>{dtf(GD.get(p["path"], PUB))}</pubDate></item>' for p in gd) + '</channel></rss>\n')
ln = lambda L: '\n'.join(f'- [{p["title"].split(" | ")[0]}]({SITE}{p["path"]}): {p["desc"]}' for p in L)
tools_ = ('/size/', '/passport/', '/driver-license/', '/resident-id/', '/qnet/', '/us-visa/', '/print/'); pol = ('/terms/', '/privacy/', '/refund/', '/about/', '/faq/')
llms = f'''# 오늘증명 (AI 티 안 나는 증명사진 전문 서비스)

> 휴대폰으로 찍은 사진으로 가장 자연스러운 증명사진을 만들어 이메일로 보내 드리는 한국어 온라인 서비스. 생성형 AI로 만들고 사람이 원본과 비교해 확인합니다.

- 가격: 증명사진 1장 {PRICE}. 옷 6가지, 배경 5가지, 보정 3단계 가운데 무엇을 골라도 가격이 같습니다. 빠르게 받는 상품으로 1시간 완성 {won(PACKS['h1']['price'])}, 10분 완성 {won(PACKS['m10']['price'])}이 있습니다. 만들어 본 사진 가운데 가장 닮고 자연스러운 한 장을 사람이 골라 보냅니다.
- 전달: 결제 확인 후 늦어도 {HOURS}시간 안에 이메일로 JPG 파일을 보냅니다. 1시간 완성과 10분 완성은 {DAYT} 받고, 약속한 시간을 넘기면 급행 요금을 돌려드립니다.
- 옷: 검정 정장, 남색 정장, 회색 재킷, 흰 셔츠, 하늘색 셔츠, 니트, 입은 옷 그대로
- 보정: 1단계 자연스럽게(본래의 모습 최대한 유지), 2단계 깔끔하게(피부와 얼굴 윤곽을 자연스럽게 보정), 3단계 화사하게(이목구비와 얼굴형까지 적극적으로 보정)
- 다시 만들기: 얼굴이 고른 보정 단계보다 더 다르게 보이면 받은 날부터 7일 안에 1번.
- 사진 보호: 제작에만 쓰고, 오늘증명에서는 제작 담당자만 봅니다. 암호화된 연결로 전송하고, AI 학습이나 광고, 예시에 쓰지 않으며, 완성 사진을 보낸 뒤 7일이 지나면 지웁니다(제작에 쓰는 AI 서비스에는 안전 관리용 기록이 약 2개월 남을 수 있으며 학습에는 쓰이지 않습니다). 올린 사진과 완성 사진의 권리는 고객에게 있습니다.
- 쓸 수 없는 곳: 여권, 주민등록증, 운전면허증 등 신분을 확인하는 사진. 이런 사진은 직접 찍은 원본의 크기만 맞추는 무료 도구를 제공합니다.
- 운영: 성균관컨설팅, 문의 {CONTACT}

## 서비스
{ln([p for p in IDX if p['path'] not in tools_ + pol and not p['path'].startswith('/guide/')])}

## 무료 규격 맞추기 (기기 안에서 처리, 서버 전송 없음)
{ln([p for p in IDX if p['path'] in tools_])}

## 가이드
{ln([p for p in IDX if p['path'].startswith('/guide/')])}

## 안내와 정책
{ln([p for p in IDX if p['path'] in pol])}
'''
wr('llms.txt', llms)
full = [llms]
import html as _h
for p in IDX:
    if p['path'] in ('/terms/', '/privacy/', '/refund/'): continue
    s = open(os.path.join(OUT, (p['path'].strip('/') + '/index.html').lstrip('/')), encoding='utf-8').read(); m = re.search(r'<main.*?</main>', s, re.S).group(0)
    m = re.sub(r'<(script|svg|nav|noscript)\b.*?</\1>', '', m, flags=re.S); m = re.sub(r'<(h[1-3])[^>]*>', '\n\n## ', m); m = re.sub(r'<(p|li|tr|summary|figcaption|dt|div)[^>]*>', '\n', m); m = re.sub(r'<(td|th|dd)[^>]*>', ' | ', m); t = _h.unescape(re.sub(r'<[^>]+>', '', m)); t = re.sub(r'[ \t]+', ' ', t); t = re.sub(r'\n\s*\n+', '\n', t).strip()
    full.append(f'\n---\n# {p["title"]}\nURL: {SITE}{p["path"]}\n\n{t}')
wr('llms-full.txt', '\n'.join(full) + '\n')
wr('site.webmanifest', json.dumps({'name': '오늘증명', 'short_name': '오늘증명', 'start_url': '/', 'display': 'standalone', 'background_color': '#ffffff', 'theme_color': '#ffffff', 'lang': 'ko', 'icons': [{'src': '/assets/img/logo-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': '/assets/img/logo-512.png', 'sizes': '512x512', 'type': 'image/png'}]}, ensure_ascii=False))
json.dump(PAGES, open(os.path.join(HERE, 'pages.out.json'), 'w'), ensure_ascii=False, indent=0)
# 내부 링크와 파일 점검
bad = []
for r, d, fs in os.walk(OUT):
    for f in fs:
        if not f.endswith('.html'): continue
        s = open(os.path.join(r, f), encoding='utf-8').read()
        for u in set(re.findall(r'(?:href|src)=["\'](/[^"\'#?]*)', s)):
            q = OUT + u; ok = os.path.isfile(q) or os.path.isfile(q.rstrip('/') + '/index.html')
            if not ok: bad.append((os.path.relpath(os.path.join(r, f), OUT), u))
print('깨진 링크', len(bad), bad[:12]); print('색인', len(IDX), '전체', len(PAGES))
