# 오늘증명 사이트: 공통 틀 (머리, 바닥, 메타, 구조화 데이터)
import json, html, re
SITE = 'https://aihuman.ai.kr'
NAME = '오늘증명'
CONTACT = 'contact@skkc.co.kr'
NAVER = ['1686e779481bfe2661d8976c449366c443772467', 'b597b2039d80d7522426710a7f2292c2eb6a120e']
BING = '6CFE39150A28BBBB4694B507E2E689C0'
VER = '1'                       # build.py 가 파일 내용으로 다시 정한다
PUB = '2026-12-30'
BIZ = dict(corp='성균관컨설팅', ceo='이채연', no='272-32-01885', mail_no='제2026-경기송탄-0622', addr='경기도 수원시 장안구 서부로 2066 성균관대학교 브릿지팩토리(연구실)', zip='16419')
# 상품은 증명사진 1장이고, 1시간 완성과 10분 완성은 같은 사진에 급행 요금을 더한 상품이다. 가격은 여기 한 곳에서만 바꾼다 (서버 AiHuman.gs 의 AH_PACKS 와 AH_TIERS, 아임웹 상품 가격도 같이 바꿀 것)
PACKS = {'one': dict(name='증명사진', n=1, price=4900),
         'h1': dict(name='증명사진', n=1, price=6900, fast='1시간 완성', t='1시간'),
         'm10': dict(name='증명사진', n=1, price=9900, fast='10분 완성', t='10분')}
HOURS = 24; DAY = (8, 23); DAYT = '오전 8시부터 밤 11시까지'      # 빠른 완성을 받는 시간
def won(n): return f'{n:,}원'
PRICE = won(PACKS['one']['price'])
def fee(k): return won(PACKS[k]['price'] - PACKS['one']['price'])      # 급행 요금
def esc(s): return html.escape(str(s), quote=True)

_I = {
 'up': '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
 'check': '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 'back': '<path d="M15 5l-7 7 7 7"/>',
 'plus': '<path d="M12 5v14M5 12h14"/>',
 'x': '<path d="M6 6l12 12M18 6L6 18"/>',
 'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>',
 'cam': '<path d="M4.500 8h2.700l1.600-2.500h6.400L16.800 8h2.700A1.500 1.500 0 0 1 21 9.500v8a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500v-8A1.500 1.500 0 0 1 4.500 8z"/><circle cx="12" cy="13.200" r="3.300"/>',
 'phone': '<rect x="7" y="3" width="10" height="18" rx="2.400"/><path d="M11 18h2"/>',
 'mail': '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
 'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
 'lock': '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 'trash': '<path d="M4 7h16M9 7V5h6v2M6.5 7l1 12h9l1-12"/>',
 'eye': '<path d="M3 12s3.5-6.5 9-6.5S21 12 21 12s-3.5 6.5-9 6.5S3 12 3 12z"/><circle cx="12" cy="12" r="2.6"/>',
 'ban': '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
 'clip': '<path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L10 16.900a1.700 1.700 0 0 1-2.400-2.400l7-7"/>',
 'user': '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
 'cpu': '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
 'shield': '<path d="M12 3l7.5 3v5.5c0 4.5-3.1 8-7.5 9.5-4.4-1.5-7.500-5-7.500-9.500V6z"/><path d="M8.800 12l2.300 2.300 4.300-4.500"/>',
 'hang': '<path d="M10 6.500a2.200 2.200 0 1 1 3.300 1.900c-.900.500-1.300 1-1.300 1.900v.700"/><path d="M12 11l8.300 5.600a1.300 1.300 0 0 1-.700 2.400H4.400a1.300 1.300 0 0 1-.700-2.400z"/>',
 'down': '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
 'cut': '<circle cx="6" cy="6" r="2.600"/><circle cx="6" cy="18" r="2.600"/><path d="M8.200 7.500L20 18M8.200 16.500L20 6"/>',
}
def icon(n, s=22, w=2): return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{_I[n]}</svg>'

def img(name, alt='', w=480, h=640, lazy=True, cls='', extra=''):
    return f'<img src="/assets/p/{name}.webp" alt="{esc(alt)}" width="{w}" height="{h}"' + (' loading="lazy" decoding="async"' if lazy else ' decoding="async"') + (f' class="{cls}"' if cls else '') + (' ' + extra if extra else '') + '>'

NAV = [('/examples/', '전후 비교'), ('/price/', '가격'), ('/#how', '이용 방법'), ('/size/', '규격 맞추기'), ('/guide/', '가이드')]
FOOT = [
 ('증명사진', [('/job-photo/', '취업·이력서 사진'), ('/career-photo/', '40·50대 이력서 사진'), ('/suit/', '정장 합성'), ('/background/', '배경 바꾸기'), ('/selfie/', '셀카로 만들기'), ('/employee-card/', '사원증·학생증'), ('/profile-photo/', '프로필 사진')]),
 ('무료 규격 맞추기', [('/size/', '증명사진 사이즈'), ('/passport/', '여권 사진'), ('/driver-license/', '운전면허 사진'), ('/resident-id/', '주민등록증 사진'), ('/qnet/', '큐넷 사진'), ('/history-exam/', '한능검 사진'), ('/korcham/', '컴활 사진'), ('/us-visa/', '미국 비자 사진'), ('/print/', '4x6 인화 시트')]),
 ('안내', [('/price/', '가격'), ('/examples/', '전후 비교'), ('/faq/', '자주 묻는 질문'), ('/guide/', '증명사진 가이드'), ('/order/', '접수 확인')]),
 ('운영', [('/about/', '서비스 소개'), ('/terms/', '이용약관'), ('/privacy/', '개인정보처리방침'), ('/refund/', '환불 정책'), ('/text/', 'AI 글 수정(기존 서비스)')]),
]

def head(title, desc, path, og='og', noindex=False, ld=None, typ='website', extra=''):
    url = SITE + path
    t, d = esc(title), esc(desc)
    o = ['<!doctype html>', '<html lang="ko">', '<head>', '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
         f'<title>{t}</title>', f'<meta name="description" content="{d}">', f'<link rel="canonical" href="{url}">']
    o.append('<meta name="robots" content="noindex,follow">' if noindex else '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">')
    if path == '/':
        o += [f'<meta name="naver-site-verification" content="{n}">' for n in NAVER] + [f'<meta name="msvalidate.01" content="{BING}">']
    o += ['<meta name="theme-color" content="#ffffff">', '<meta name="format-detection" content="telephone=no">',
          f'<meta property="og:type" content="{typ}">', '<meta property="og:site_name" content="오늘증명">', '<meta property="og:locale" content="ko_KR">',
          f'<meta property="og:title" content="{t}">', f'<meta property="og:description" content="{d}">', f'<meta property="og:url" content="{url}">',
          f'<meta property="og:image" content="{SITE}/assets/og/{og}.jpg">', '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
          '<meta name="twitter:card" content="summary_large_image">',
          '<link rel="icon" href="/favicon.ico" sizes="any">', '<link rel="icon" type="image/png" sizes="192x192" href="/assets/img/logo-192.png">', '<link rel="apple-touch-icon" href="/assets/img/logo-192.png">', '<link rel="manifest" href="/site.webmanifest">',
          '<link rel="alternate" type="application/rss+xml" title="오늘증명 가이드" href="/rss.xml">',
          '<link rel="preload" href="/assets/fonts/ws.woff2" as="font" type="font/woff2" crossorigin>',
          f'<link rel="stylesheet" href="/assets/css/id.css?v={VER}">', extra]
    if ld: o.append('<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': ld}, ensure_ascii=False, separators=(',', ':')) + '</script>')
    o.append('</head>')
    return '\n'.join(x for x in o if x)

def header(path):
    nav = ''.join(f'<a href="{u}"' + (' aria-current="page"' if u == path else '') + f'>{t}</a>' for u, t in NAV)
    return f'''<a class="sr" href="#main">본문으로 바로 가기</a>
<header class="hd" id="hd"><div class="w hd-in"><a class="logo" href="/" aria-label="오늘증명 처음 화면"><img src="/assets/img/logo-today.png" width="446" height="120" alt="오늘증명"></a><nav class="nav" aria-label="주 메뉴">{nav}</nav><a class="btn btn-b sm" href="/make/">증명사진 만들기</a><button class="hb" id="hb" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mnav">{icon('menu',26)}</button></div>
<nav class="mnav" id="mnav" aria-label="모바일 메뉴">{nav}<a href="/faq/">자주 묻는 질문</a><a href="/order/">접수 확인</a></nav></header>'''

def footer():
    cols = ''.join(f'<div><h2>{t}</h2><ul>' + ''.join(f'<li><a href="{u}">{n}</a></li>' for u, n in L) + '</ul></div>' for t, L in FOOT)
    b = BIZ
    return f'''<footer class="ft"><div class="w"><div class="ft-t"><div><a class="logo" href="/"><img src="/assets/img/logo-today.png" width="446" height="120" alt="오늘증명" loading="lazy"></a><p>AI 티 안 나는 증명사진 전문 서비스. 문의 <a class="lk" href="mailto:{CONTACT}">{CONTACT}</a></p></div>{cols}</div>
<div class="ft-b">상호 {b['corp']} | 대표 {b['ceo']} | 사업자등록번호 {b['no']} | 통신판매업 신고 {b['mail_no']}<br>주소 {b['addr']} ({b['zip']}) | 이메일 {CONTACT}<br>이 사이트의 예시는 고객 사진이 아니라 상업용으로 사용 허락을 받은 모델 사진(Adobe Stock)으로 만들었어요. 증명사진 결과물은 생성형 AI를 활용해 만들고 사람이 확인해요.</div></div></footer>'''

def dock(keep=False):
    return f'''<div class="dock{' on' if keep else ''}" id="dock"{' data-keep' if keep else ''}><p>증명사진 1장<b>{PRICE}</b></p><a class="btn btn-b" href="/make/">내 증명사진 만들기</a></div>'''

def page(title, desc, path, body, *, og='og', noindex=False, ld=None, typ='website', js=('store', 'site'), dockon=True, head_extra='', bare=False):
    s = ''.join(f'<script src="/assets/js/{j}.js?v={VER}" defer></script>' for j in js)
    if bare: return head(title, desc, path, og, noindex, ld, typ, head_extra) + f'\n<body class="{bare}">\n<main id="main">\n{body}\n</main>\n' + s + '\n</body>\n</html>\n'      # 메뉴와 바닥 없이 (맡기기 화면)
    return head(title, desc, path, og, noindex, ld, typ, head_extra) + f'\n<body{" class=has-dock" if dockon else ""}>\n' + header(path) + f'\n<main id="main">\n{body}\n</main>\n' + footer() + (dock(path == '/') if dockon else '') + '\n' + s + '\n</body>\n</html>\n'

ORG = {'@type': 'Organization', '@id': SITE + '/#org', 'name': '오늘증명', 'alternateName': ['오늘 증명', 'AI휴먼', 'AIHuman'], 'slogan': 'AI 티 안 나는 증명사진 전문 서비스', 'url': SITE + '/', 'logo': {'@type': 'ImageObject', 'url': SITE + '/assets/img/logo-512.png', 'width': 512, 'height': 512}, 'legalName': BIZ['corp'], 'email': CONTACT, 'address': {'@type': 'PostalAddress', 'addressCountry': 'KR', 'addressRegion': '경기도', 'addressLocality': '수원시 장안구', 'streetAddress': '서부로 2066 성균관대학교 브릿지팩토리', 'postalCode': BIZ['zip']}, 'contactPoint': {'@type': 'ContactPoint', 'contactType': 'customer support', 'email': CONTACT, 'availableLanguage': ['ko']}}
WEB = {'@type': 'WebSite', '@id': SITE + '/#web', 'url': SITE + '/', 'name': '오늘증명', 'alternateName': ['오늘증명 증명사진', 'aihuman.ai.kr'], 'inLanguage': 'ko-KR', 'publisher': {'@id': SITE + '/#org'}}
# 고를 수 있는 옷: (값, 사진 이름, 이름).  사진은 assets/p/o-w?.webp, o-m?.webp, cut-w?.webp, cut-m?.webp (level.py)
OUTFITS = [('black', 'b', '검정 정장'), ('navy', 'n', '남색 정장'), ('gray', 'g', '회색 재킷'), ('shirt', 's', '흰 셔츠'), ('sky', 'c', '하늘색 셔츠'), ('knit', 'k', '니트')]
# 보정 단계: (값, 단계, 이름, 설명)
LEVELS = [('natural', '1', '자연스럽게', '본래의 모습 최대한 유지'), ('clean', '2', '깔끔하게', '피부와 얼굴 윤곽을 자연스럽게 보정'), ('bright', '3', '화사하게', '이목구비와 얼굴형까지 적극적으로 보정')]
LVN = '이력서에는 1단계나 2단계가 잘 맞아요. 3단계는 실제 모습과 조금 달라 보일 수 있어요.'
def offers():
    return [{'@type': 'Offer', 'name': f"{p['name']} {p['n']}장" + (f", {p['fast']}" if p.get('fast') else ''), 'price': str(p['price']), 'priceCurrency': 'KRW', 'availability': 'https://schema.org/InStock', 'url': SITE + '/make/'} for k, p in PACKS.items()]
SERVICE = {'@type': 'Service', '@id': SITE + '/#service', 'name': 'AI 증명사진 제작', 'serviceType': '증명사진 제작', 'provider': {'@id': SITE + '/#org'}, 'areaServed': {'@type': 'Country', 'name': '대한민국'}, 'url': SITE + '/', 'description': '휴대폰으로 찍은 사진으로 가장 자연스러운 증명사진을 만들어 이메일로 보내 드리는 온라인 제작 서비스. 옷과 배경, 보정 3단계를 고를 수 있어요.', 'offers': offers()}
def crumbs(items):
    return {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': SITE + u} for i, (u, n) in enumerate(items)]}
def faq_ld(qa): return {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', a)).strip()}} for q, a in qa]}
def faq_html(qa, op=0): return '<div class="faq">' + ''.join(f'<details{" open" if i < op else ""}><summary>{q}</summary><div>{a if a.startswith("<") else "<p>" + a + "</p>"}</div></details>' for i, (q, a) in enumerate(qa)) + '</div>'
def bc_html(items): return '<nav class="bc w" aria-label="현재 위치"><ol>' + ''.join(f'<li><a href="{u}">{n}</a></li>' if i < len(items) - 1 else f'<li aria-current="page">{n}</li>' for i, (u, n) in enumerate(items)) + '</ol></nav>'
