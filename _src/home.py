from core import *
# 예시 인물은 people.json 에서 읽는다. 사람을 더할 때는 거기에 한 줄 넣고 photos.py 를 돌린다
import os
PJ = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'people.json'), encoding='utf-8'))
PEOPLE = {k: (v['who'], v['scene'], v['changed'], v['kept']) for k, v in PJ['people'].items()}
ORDER = list(PEOPLE)
LOOK = {x['p']: [n for n, _ in x['r']] for x in PJ['stage']}      # 사람마다 만들어 둔 모습들
_V = PJ['people']; NEW = sorted(ORDER, key=lambda k: _V[k].get('added', ''), reverse=True)      # 최근에 더한 사람부터
ALT = {k: (LOOK[k][1] if LOOK.get(k) else k + '-tm' if _V[k].get('tint') else None) for k in ORDER}      # 완성본과 얼굴 자리가 똑같고 배경만 다른 모습 (첫 화면 전환용)
def casual(k):      # 옷과 배경까지 바꾼 모습들. 앞에 있는 것부터 쓴다
    return [f'{k}-l{i}m' for i, _ in enumerate(_V[k].get('looks', []), 1)] + ([k + '-tm'] if _V[k].get('tint') else []) + ([LOOK[k][i] for i in (2, 3, 1) if i < len(LOOK[k])] if LOOK.get(k) else []) + [k + '-am']
def first(*names):      # 앞에 적은 사람 가운데 사진이 준비된 첫 사람. 아직 없는 번호를 적어 두면 사진이 들어오는 날 저절로 바뀐다
    return next((n for n in names if n in PEOPLE), ORDER[0])
def mix(n, no=(), want=()):      # 페이지마다 다른 사람이 나오게: 어울리는 사람 먼저, 나머지는 최근에 더한 사람부터
    L = [p for p in want if p in PEOPLE and p not in no]
    return (L + [p for p in NEW if p not in L and p not in no])[:n]
def faces():      # 닫는 구역의 8장: 여성과 남성을 번갈아, 되도록 다른 사람으로
    q = {}
    for g in ('여성', '남성'):
        P = [casual(k) for k in NEW if PEOPLE[k][0] == g]; q[g] = [c[i] for i in range(4) for c in P if i < len(c)][:4]
    w, m = q['여성'], q['남성']; return (w[0], m[0], m[1], w[1]), (m[2], w[2], w[3], m[3])
def okay(n=6, cls='oks'):      # 올려도 되는 사진 예시: 원본 사진과 짧은 설명 (people.json 의 ok)
    return f'<div class="{cls}">' + ''.join(f'<figure>{img(p + "-n", "올려도 되는 사진 예시: " + _V[p]["ok"][0], 600, 800)}<figcaption><b>{_V[p]["ok"][0]}</b>{_V[p]["ok"][1]}</figcaption></figure>' for p in [k for k in NEW if _V[k].get('ok')][:n]) + '</div>'
AVOID = [('glass', '눈을 가린 사진', '선글라스나 모자 그늘이 있으면 눈매를 알 수 없어요'), ('filter', '필터를 쓴 사진', '피부와 얼굴선이 실제와 달라요'), ('side', '옆모습만 나온 사진', '반대쪽 얼굴을 알 수 없어요'), ('group', '여러 명이 나온 사진', '본인만 남게 잘라서 올려 주세요'),
         ('dark', '어두운 사진', '피부색과 얼굴선이 묻혀요'), ('blur', '흔들린 사진', '눈과 입 모양이 뭉개져요'), ('far', '멀리서 찍은 사진', '얼굴이 작으면 생김새가 흐려져요'), ('cut', '얼굴이 잘린 사진', '이마와 턱선까지 다 나와야 해요')]
def avoid(cls='oks'):      # 피해야 할 사진 예시. 모두 사용 허락을 받은 실제 사진으로 만들었다
    return f'<div class="{cls}">' + ''.join(f'<figure>{img("x-" + k, "피해야 하는 사진 예시: " + t, 480, 640)}<figcaption><b>{t}</b>{d}</figcaption></figure>' for k, t, d in AVOID) + '</div>'
def ba(ps, h='이런 사진이 이렇게 바뀌어요', lead=''):
    li = ''.join(f'<li><div class="ba2">{img(p + "-bm", PEOPLE[p][1] + ", 만들기 전", 480, 640)}{img(p + "-am", PEOPLE[p][1] + "으로 만든 증명사진", 480, 640)}</div><b>{PEOPLE[p][1]}</b><span>바꾼 것: {PEOPLE[p][2]}</span></li>' for p in ps)
    return f'''<section class="baz"><div class="w"><div class="baz-h"><h2>{h}</h2><a class="lk" href="/examples/">전후 비교 모두 보기</a></div><ul class="bas">{li}</ul><p class="small">{MODEL}</p></div></section>'''
MODEL = '예시는 고객 사진이 아니라 상업용으로 사용 허락을 받은 모델 사진이고, 증명사진은 그 사진으로 오늘증명이 AI를 활용해 만들었어요.'
def cv(p='p01', name='홍길동', born='1995. 03. 02.', cls=''):
    return f'''<div class="cv {cls}" aria-hidden="true"><div class="cv-t">이력서</div><div class="cv-h">{img(p+'-as','',180,240)}<div class="cv-r"><span><i>성명</i>{name}</span><span><i>생년</i>{born}</span><span><i>연락처</i>010-0000-0000</span><span><i>지원</i>경영지원</span></div></div><div class="cv-b"><i></i><i></i><i></i><i></i><i></i></div></div>'''
FAQ = [
 ('오늘증명은 어떤 서비스인가요?', f'휴대폰으로 찍은 사진으로 AI 티 안 나는 가장 자연스러운 증명사진을 만들어 이메일로 보내 드리는 증명사진 전문 서비스예요. 정장과 배경, 조명, 3단계 보정이 모두 들어 있고 1장에 {PRICE}이에요. 만든 사진은 사람이 원본과 대 보고 가장 자연스러운 한 장을 골라요.'),
 ('어떤 사진을 올리면 되나요?', '얼굴이 정면에 가깝게 나온 휴대폰 사진이면 돼요. 셀카도 되고, 친구가 찍어 준 사진도 돼요. 얼굴이 크게 나오고 밝은 사진일수록 결과가 좋아요. 표정이나 각도가 다른 사진을 2~3장 함께 올리면 더 닮게 만들 수 있어요. 피해야 할 사진까지 <a class="lk" href="/guide/pick-photo/">사진 고르는 법</a>에서 예시로 보여 드려요.'),
 ('정장이 없는데 괜찮나요?', '네. 티셔츠나 후드티를 입고 찍은 사진도 괜찮아요. 검정 정장, 남색 정장, 회색 재킷, 흰 셔츠, 하늘색 셔츠, 니트 가운데 원하는 옷을 고르면 그 옷으로 바꿔 드려요.'),
 ('보정은 어디까지 해 주나요?', '세 단계 가운데 고를 수 있어요. 1단계 자연스럽게는 본래의 모습을 최대한 유지하고, 2단계 깔끔하게는 피부와 얼굴 윤곽을 자연스럽게 보정해요. 3단계 화사하게는 이목구비와 얼굴형까지 적극적으로 보정해요. 어느 단계를 골라도 가격은 같아요. 면접에서 얼굴을 마주할 이력서 사진이라면 1단계나 2단계를 권해요.'),
 ('언제, 어떻게 받나요?', f'결제가 확인된 때부터 늦어도 {HOURS}시간 안에 주문서에 적은 이메일로 보내 드려요. 급하면 10분 완성({won(PACKS["m10"]["price"])})이나 1시간 완성({won(PACKS["h1"]["price"])})을 고르세요. 빠른 완성은 {DAYT} 받고, 약속한 시간을 넘기면 급행 요금을 돌려드려요. JPG 파일이라 바로 이력서에 넣거나 인화할 수 있어요.'),
 ('얼굴이 다른 사람처럼 나오면 어떡하나요?', '보내기 전에 사람이 원본과 나란히 놓고 확인해요. 그래도 고른 보정 단계보다 더 달라 보이면 받은 날부터 7일 안에 메일로 알려 주세요. 다시 확인하고 1번 더 만들어 드려요.'),
 ('여권이나 주민등록증에 써도 되나요?', '아니요. 여권, 주민등록증, 운전면허증처럼 신분을 확인하는 사진에는 AI로 만들거나 고친 사진을 쓸 수 없어요. 이런 사진은 직접 찍은 원본으로 준비하고, 크기와 용량은 <a class="lk" href="/passport/">무료 규격 맞추기</a>에서 맞추세요.'),
 ('이력서에 AI 증명사진을 써도 되나요?', '네. 이력서와 입사지원서, 사원증, 채용 플랫폼 프로필에 쓰기 좋아요. 보정 1단계는 얼굴을 바꾸지 않고 옷과 배경, 빛만 정리해서 면접장에서도 본인 그대로예요. 공고에 사진 규정을 따로 적은 회사라면 그 규정을 따르세요.'),
 ('올린 사진은 안전한가요?', '증명사진을 만드는 데만 쓰고, 오늘증명에서는 제작 담당자만 봐요. 사진은 암호화된 연결로 보내고, AI가 학습하지 않는 모드로만 작업해요. 허락 없이 예시나 후기, 광고에 쓰지 않으며, 완성 사진을 보내고 7일이 지나면 지워요. 더 빨리 지우고 싶으면 메일로 알려 주세요. 제작에 쓰는 AI 서비스(제미나이 등)에는 안전 관리용 기록이 약 2개월 남을 수 있지만, 이 기록도 학습에는 쓰이지 않아요.'),
 ('완성된 사진은 누구 것인가요?', '고객님 것이에요. 이력서, 사원증, 프로필에 자유롭게 쓰세요. 오늘증명은 허락 없이 그 사진을 다시 쓰지 않아요. 다만 여권이나 주민등록증 같은 신분증 사진으로는 쓸 수 없어요.'),
 ('환불은 되나요?', '제작을 시작하기 전이면 전액 환불해 드려요. 고객 사진으로 하나씩 만드는 상품이라 제작을 시작한 뒤에는 절반만 돌려드리고, 받은 뒤에는 환불되지 않아요. 자세한 기준은 <a class="lk" href="/refund/">환불 정책</a>에 있어요.'),
]
def slider(p, cap=True, eager=False):
    who = PEOPLE[p][0]
    return f'''<div class="sl" data-sl>{img(p+'-b', who+' 전 사진: '+PEOPLE[p][1], 720, 960, lazy=not eager, cls='be')}{img(p+'-a', who+' 결과: 증명사진', 720, 960, lazy=not eager, cls='af')}<input type="range" min="0" max="100" value="50" aria-label="{who} 전후 비교, 좌우로 밀기"><i></i>''' + ('<span class="tag l">전</span><span class="tag r">후</span>' if cap else '') + '</div>'

def line():
    """한 줄로 선 사람들. 사람이 적을 때는 두 번째 줄부터 옷과 배경을 바꿔 보여 주고, 몇 명마다 '내 사진' 자리를 끼운다"""
    two = len(ORDER) < 6; seq = []
    for turn in range(2 if two else 1):
        for i, p in enumerate(ORDER):
            seq.append((p, p + '-am' if (i + turn) % 2 == 0 or i + turn == 1 or not ALT[p] else LOOK[p][1 + turn * 2] if turn else ALT[p]))
            if (i + 1) % 4 == 0 and i + 1 < len(ORDER) - 1: seq.append(None)
        seq.append(None)
    up = lambda inner: f'<a href="/make/" data-up tabindex="-1">{inner}</a>'
    card = lambda x: f'<li data-p="{x[0]}"><div class="f"></div><div class="b">{img(x[0] + "-bm", "", 480, 640, lazy=False)}</div><div class="a">{img(x[1], "", 480, 640, lazy=False)}</div></li>' if x else f'<li class="me"><div class="f"></div><div class="b">{up(icon("up", 42, 2.2) + "<b>다음은<br>내 차례</b>")}</div><div class="a">{up(f"<b>내 증명사진</b><strong>{PRICE}</strong><span>내 사진 올리기</span>")}</div></li>'
    n = len(seq); k = n + 1
    li = [card(x) for x in seq * 3]; li[k] = li[k].replace('<li', '<li data-c', 1)
    return f'''<div class="line" id="line" data-n="{n}" data-k="{k}" role="group" aria-label="폰으로 찍은 사진이 가운데에서 증명사진으로 바뀌는 예시"><ul class="ln-t" aria-hidden="true" style="--k:{k}">{''.join(li)}</ul><p class="ln-c" aria-hidden="true"><span>폰으로 찍은 사진</span><span>오늘증명</span></p></div>'''

FWD = '<script>(function(){try{var s=location.search,h=location.hash;if(/[?&](pass|pay|paymentKey|orderId|code)=/.test(s)||/^#(buy|charge|code)(-|$)/.test(h))location.replace("/humanize/"+s+h);else if(/[?&](kcpaid|kc|kcgo|kcfix)=/.test(s)||/^#(tool|example|kcchange|ask)(-|$)/.test(h)&&!document.getElementById(h.slice(1)))location.replace("/text/"+s+h)}catch(e){}})()</script>'   # 예전 글 수정 서비스의 결제 확인, 코드 화면으로 넘긴다
def body(LMK, REVIEWS):
    H = []
    # 1 첫 화면
    H.append(f'''<section class="hero" id="hero"><div class="w hero-t"><p class="eb">AI 티 안 나는 증명사진 전문 서비스</p><h1>가장 자연스러운 <br class="br-p">증명사진</h1><p class="lead">사진만 올리세요. 증명사진이 이메일로 도착해요.</p></div>
<div class="w hero-c"><a class="btn btn-b xl" href="/make/">내 증명사진 만들기</a><p class="pz"><b>{PRICE}</b><span>증명사진 1장<br>사진관은 2~3만원대</span></p></div>
{line()}<p class="w small hero-n">{MODEL}</p></section>''')
    # 2 약속
    H.append(f'''<section class="facts" aria-label="오늘증명의 약속"><div class="w"><ul><li><b>사진만 올리면 끝</b><span>촬영도, 방문도, 가입도 필요 없어요.</span></li><li><b>늦어도 {HOURS}시간 안에 도착</b><span>급하면 10분 완성도 고를 수 있어요.</span></li><li><b>보내기 전에 사람이 확인</b><span>원본과 나란히 놓고 닮았는지 봐요.</span></li><li><b>초상권 걱정 없이</b><span>제작에만 쓰고 7일 뒤에 지워요.</span></li></ul></div></section>''')
    # 3 가장 자연스러운 이유: 완성본을 그대로 확대
    rl = [('skin', '모공과 주근깨까지 그대로', '피부 결을 지우지 않아서 실제로 찍은 사진처럼 보여요.', '피부를 확대한 모습'), ('eye', '눈매도 안경도 내 것 그대로', '눈 크기는 바꾸지 않고 렌즈 반사만 정리해요.', '안경과 눈을 확대한 모습'), ('hair', '잔머리 한 올까지 또렷하게', '머리카락 끝이 배경에 뭉개지지 않아요.', '머리카락을 확대한 모습'), ('collar', '목선과 옷깃이 이어지게', '셔츠 깃 아래 그림자까지 맞춰요.', '셔츠 깃과 넥타이를 확대한 모습')]
    H.append(f'''<section class="sec mist" id="real"><div class="w"><div class="sh"><h2>가장 자연스러운 이유,<br>확대하면 보여요</h2><p class="lead">피부를 밀어 버리거나 옷만 붙이지 않아요. 아래는 완성된 증명사진을 그대로 확대한 모습이에요.</p></div><ul class="rl">{''.join(f'<li>{img("rl-"+n, "완성된 증명사진에서 "+al, 640, 800)}<h3>{t}</h3><p>{d}</p></li>' for n,t,d,al in rl)}</ul></div></section>''')
    # 4 밀어서 비교
    p0 = ORDER[0]
    th = ''.join(f'<button type="button" data-p="{p}" aria-pressed="{"true" if p==p0 else "false"}" aria-label="{PEOPLE[p][0]} 예시 보기">{img(p+"-as","",180,240)}</button>' for p in ORDER)
    H.append(f'''<section class="sec" id="compare"><div class="w"><div class="cmp">{slider(p0)}<div class="cmp-i"><div class="sh" style="margin-bottom:26px"><h2>직접 밀어서<br>비교해 보세요</h2></div><h3 id="cpT">{PEOPLE[p0][1]}</h3><dl><div><dt>바꾼 것</dt><dd id="cpC">{PEOPLE[p0][2]}</dd></div><div><dt>그대로 둔 것</dt><dd id="cpK">{PEOPLE[p0][3]}</dd></div></dl><div class="cmp-t">{th}</div></div></div></div>
<script type="application/json" id="cpD">{json.dumps({k:[v[0],v[1],v[2],v[3]] for k,v in PEOPLE.items()},ensure_ascii=False)}</script></section>''')
    # 5 닮게
    parts = [('oval', '얼굴형', '턱선과 광대를 깎지 않아요'), ('eyes', '눈매', '크기와 쌍꺼풀, 눈꼬리 그대로'), ('nose', '코', '콧대와 콧볼 모양 그대로'), ('lips', '입매', '입술 두께와 입꼬리 그대로'), ('skin', '점과 주근깨', '지우지 말라고 하면 남겨요')]
    H.append(f'''<section class="sec like" id="like"><div class="w"><div class="sh"><h2>예쁘게 나와도<br>내가 아니면 소용없으니까</h2><p class="lead">AI 사진은 조금만 어긋나도 다른 사람이 돼요. 그래서 보내기 전에 사람이 원본과 완성본을 나란히 놓고 하나씩 확인해요.</p></div>
<div class="like-g" id="lk"><div class="lk-p">{img(PJ['landmark']+'-b','원본 사진에 얼굴 특징을 표시한 모습',720,960)}{LMK['b']}<span class="tag l">원본</span></div><div class="lk-p">{img(PJ['landmark']+'-a','완성본에 같은 얼굴 특징을 표시한 모습',720,960)}{LMK['a']}<span class="tag r">완성본</span></div><ul class="like-l">{''.join(f'<li data-k="{k}">{icon("check",26,2.6)}<div><b>{t}</b><span>{d}</span></div></li>' for k,t,d in parts)}</ul></div><p class="small like-n">보정 1단계로 만든 사진이에요. 피부나 윤곽을 더 다듬고 싶으면 2단계와 3단계를 고를 수 있어요.</p></div></section>''')
    # 6 옷과 배경, 보정
    outs = ''.join(f'<button type="button" data-o="{k}" data-v="{v}" aria-pressed="{"true" if k=="b" else "false"}"><img src="/assets/p/o-w{k}.webp" data-w="/assets/p/o-w{k}.webp" data-m="/assets/p/o-m{k}.webp" alt="" width="255" height="340" loading="lazy"><b>{t}</b></button>' for v, k, t in OUTFITS)
    lvs = ''.join(f'<button type="button" data-r="{n}" data-v="{v}" aria-pressed="{"true" if n=="1" else "false"}"><img src="/assets/p/lv-w{n}.webp" data-w="/assets/p/lv-w{n}.webp" data-m="/assets/p/lv-m{n}.webp" alt="" width="360" height="390" loading="lazy"><span><i>{n}단계</i><b>{t}</b><em>{d}</em></span></button>' for v, n, t, d in LEVELS)
    bgs = (('white', '흰색', '#FFFFFF'), ('sky', '하늘색', '#BBD7F0'), ('gray', '회색', '#C9CFD9'), ('cream', '크림', '#EADFCE'), ('pink', '연분홍', '#F1D3D5'))
    H.append(f'''<section class="sec sty" id="style" style="--b:#BBD7F0"><div class="w sty2"><div class="sty-m"><div class="sty-v" style="--b:#BBD7F0"><div class="bg"></div>{img('cut-wb','고른 옷과 배경, 보정으로 만든 증명사진',600,800,cls='on',extra='data-k="wb"')}</div></div>
<div class="sty-p"><h2>옷도, 배경도, 보정도<br>내가 고르는 대로</h2><p class="lead">눌러서 바꿔 보세요. 고른 그대로 맡기면 돼요.</p><div class="ctl" id="sty"><div class="seg" role="group" aria-label="예시 인물"><button type="button" data-g="w" aria-pressed="true">여성</button><button type="button" data-g="m" aria-pressed="false">남성</button></div>
<div class="ct"><h3>옷</h3><div class="sty-o">{outs}</div></div><div class="ct"><h3>배경</h3><div class="sw">{''.join(f'<button type="button" data-b="{k}" data-c="{c}" aria-pressed="{"true" if k=="sky" else "false"}"><i style="--c:{c}"></i>{t}</button>' for k,t,c in bgs)}</div></div><div class="ct"><h3>보정</h3><div class="lvs" role="group" aria-label="보정 단계">{lvs}</div></div></div><a class="btn btn-b xl" id="styGo" href="/make/?outfit=black&amp;bg=sky&amp;skin=natural" data-up>이 조합으로 맡기기</a></div></div></section>''')
    # 7 사진관과 비교
    H.append(f'''<section class="sec" id="vs"><div class="w nar" style="max-width:980px"><div class="sh c"><h2>사진관에 다녀오는 하루와<br>비교해 보세요</h2></div><div class="tbw"><table class="vs"><thead><tr><th scope="col"><span class="sr">항목</span></th><th scope="col">동네 사진관</th><th scope="col">오늘증명</th></tr></thead><tbody>
<tr><th scope="row">비용</th><td>증명사진 2~3만원대, 취업사진 패키지는 10만원 안팎</td><td><b>1장 {PRICE}</b><br>정장, 배경, 보정 포함</td></tr>
<tr><th scope="row">이용 방법</th><td>예약하고, 차려입고, 방문해서 촬영</td><td><b>휴대폰 사진 1장 올리기</b></td></tr>
<tr><th scope="row">내가 쓰는 시간</th><td>이동과 촬영, 보정 고르기까지 반나절</td><td><b>1분</b></td></tr>
<tr><th scope="row">정장</th><td>직접 준비하거나 대여</td><td><b>필요 없어요</b><br>정장, 셔츠, 니트로 바꿔 드려요</td></tr>
<tr><th scope="row">보정</th><td>현장에서 사진사와 상의</td><td><b>3단계 가운데 골라요</b><br>자연스럽게, 깔끔하게, 화사하게</td></tr>
<tr><th scope="row">받는 사진</th><td>찍은 것 중 고른 1~2컷</td><td><b>가장 자연스러운 1장</b><br>사람이 골라 파일로 보내요</td></tr>
<tr><th scope="row">배경 색</th><td>찍은 뒤에 바꾸면 추가 비용이 들 수 있어요</td><td><b>고르기만 하면 돼요</b></td></tr>
<tr><th scope="row">다시 하려면</th><td>다시 방문</td><td><b>메일 한 통</b><br>닮지 않으면 다시 만들어요</td></tr></tbody></table></div><p class="note">사진관 비용은 <a class="lk" href="https://v.daum.net/v/20251206070111325" rel="nofollow noopener" target="_blank">2025년 12월 아시아경제 보도</a>를 참고했어요. 지역과 사진관마다 달라요.</p></div></section>''')
    # 8 첫인상: 같은 사람으로 비교
    bad = lambda n, t, d: f'<figure><div>{img("bad-"+n, t+" 예시", 390, 520)}<span class="mk">{icon("x",20,3)}</span></div><figcaption><b>{t}</b><span>{d}</span></figcaption></figure>'
    H.append(f'''<section class="sec mist" id="first"><div class="w"><div class="sh c"><h2>AI 티 나는 사진은<br>읽는 사람이 먼저 알아봐요</h2><p class="lead">급하게 찍은 무인 사진, 옷만 붙인 합성, 눈이 커진 얼굴 대신 사진관에서 찍은 듯한 한 장을 붙이세요.</p></div><div class="bad2"><div class="bad-l">{bad('booth','급하게 찍은 무인 사진','푸른 조명에 얼굴이 창백해요')}{bad('paste','옷만 붙인 합성','얼굴과 몸의 빛이 따로 놀아요')}{bad('over','AI 티가 나는 보정','면접에서 못 알아볼 수 있어요')}<p class="small bad-n">위 세 장은 설명을 위해 만든 가상 인물이에요.</p></div><figure class="good"><div class="lp" data-loupe="/assets/p/p01-l.webp">{img('p01-l','오늘증명',750,1000)}<span class="mk">{icon("check",22,3)}</span><span class="tip"><i>사진 위를 움직여 확대해 보세요</i><b>사진을 눌러 확대해 보세요</b></span></div><figcaption><b>오늘증명</b><span>얼굴은 그대로 두고 빛과 옷, 배경만 사진관처럼</span></figcaption></figure></div></div></section>''')
    # 9 쓰이는 곳
    H.append(f'''<section class="sec"><div class="w"><div class="sh"><h2>한 장이면 이력서부터<br>사원증까지 충분해요</h2></div><ul class="use"><li><div><h3>이력서와 입사지원서</h3><p>3x4cm 비율로 보내 드려서 바로 붙여 넣으면 돼요.</p></div><div class="doc">{cv('p02','홍길동','1986. 07. 21.')}</div></li><li><div><h3>사원증과 학생증</h3><p>또렷한 정면 사진이라 작게 인쇄해도 잘 보여요.</p></div><div class="idc"><div>{img(casual(first('p03'))[0],'사원증 예시 사진',480,640)}<b>홍길동</b><span>디자인팀</span><em></em></div></div></li><li><div><h3>메신저와 채용 플랫폼</h3><p>니트나 셔츠를 고르면 딱딱하지 않은 프로필이 돼요.</p></div><div class="pfc"><div class="cv0"></div><div class="bd">{img(casual(first('p07'))[0],'프로필 예시 사진',480,640)}<b>홍길순</b><span>서비스 기획 3년 차, 서울</span><div class="bt"><i>제안 보내기</i><i>이력서 보기</i></div></div></div></li></ul></div></section>''')
    # 10 망설이는 이유
    why = [('무료 앱이나 천 원짜리 서비스도 있던데요?', '필터 앱은 누구에게나 같은 보정을 씌워요. 올리자마자 한 장이 나오는 서비스는 닮았는지 확인하는 사람이 없는 경우가 많아요. 오늘증명은 보정을 어디까지 할지 직접 고르고, 만든 사진을 사람이 원본과 나란히 놓고 본 뒤 한 장을 골라 보내 드려요.'),
           ('챗GPT나 제미나이로 만들면 되지 않나요?', '직접 만들어도 돼요. 다만 내 얼굴과 닮은 사진이 나올 때까지 여러 번 고쳐 달라고 해야 하고, 옷깃이나 머리카락이 어색해도 직접 손봐야 해요. 오늘증명은 그 과정을 대신하고, 사람이 원본과 대 본 한 장만 보내 드려요.'),
           (f'{PRICE}이면 품질이 떨어지지 않나요?', f'촬영장을 빌리고 예약을 받는 비용이 없어서 가격을 낮췄어요. 확인은 줄이지 않아요. 얼굴형과 눈매, 옷깃, 머리카락 끝까지 원본과 대 보고 통과한 한 장만 보내요. 그래도 닮지 않았다면 다시 만들어 드려요.')]
    H.append(f'''<section class="sec mist"><div class="w"><ul class="why">{''.join(f'<li><h2>“{q}”</h2><p>{a}</p></li>' for q,a in why)}</ul></div></section>''')
    # 11 순서
    H.append(f'''<section class="sec" id="how"><div class="w"><div class="sh"><h2>사진만 올리세요,<br>증명사진이 도착해요</h2><p class="lead">촬영하러 갈 필요도, 가입할 필요도 없어요. 휴대폰으로 1분이면 맡길 수 있어요.</p></div><ol class="st"><li><div class="vw" aria-hidden="true"><div class="m-op"><b>옷</b><div class="rw">{img('o-wb','',255,340,cls='on')}{img('o-ws','',255,340)}{img('o-wk','',255,340)}</div><b>배경</b><div class="cl"><i style="background:#fff"></i><i class="on" style="background:#BBD7F0"></i><i style="background:#C9CFD9"></i><i style="background:#EADFCE"></i><i style="background:#F1D3D5"></i></div><b>보정</b><div class="pl"><i class="on">1단계</i><i>2단계</i><i>3단계</i></div></div></div><h3>옷, 배경, 보정 고르기</h3><p>누를 때마다 예시 사진이 바로 바뀌어요. 모르겠으면 알아서 골라 드려요.</p></li><li><div class="vw" aria-hidden="true"><div class="m-up"><div class="th">{''.join(img(p + '-ns', '', 180, 240) for p in NEW[:2])}</div><b>{icon('check',18,3)}얼굴이 잘 보여요</b></div></div><h3>내 사진 올리기</h3><p>얼굴이 보이는 휴대폰 사진 1장이면 돼요. 잘 나온 사진인지 그 자리에서 확인해 드려요.</p></li><li><div class="vw" aria-hidden="true"><div class="m-in"><span class="fr">오늘증명</span><b>증명사진이 완성됐어요</b><div class="pc">{img('p05-am','',480,640)}</div><div class="at">{icon('clip',17)}증명사진.jpg</div></div></div><h3>이메일로 받기</h3><p>늦어도 {HOURS}시간 안에 파일로 보내 드려요. 바로 쓰거나 인화하세요.</p></li></ol><div class="ok-w"><h3>이런 사진도 괜찮아요</h3>{okay()}<p class="ok-l"><a class="lk" href="/guide/pick-photo/">피해야 할 사진까지 보기</a></p></div></div></section>''')
    # 12 보안과 초상권
    safe = [('lock', '암호화해서 보내요', '사진을 올리는 순간부터 접수될 때까지 암호화된 연결(HTTPS)로만 보내요.'), ('user', '제작 담당자만 봐요', '오늘증명에서는 증명사진을 만드는 담당자만 사진을 열어 봐요.'),
            ('ban', '홍보에 쓰지 않아요', '예시, 후기, 광고 어디에도 내 얼굴이 나오지 않아요. 이 사이트의 예시는 사용 허락을 받은 모델 사진이에요.'), ('cpu', 'AI 학습에 쓰지 않아요', '올린 사진을 AI가 학습하지 않는 모드로만 작업해요.'),
            ('trash', '7일 뒤에 지워요', '완성 사진을 보내고 7일이 지나면 원본과 완성본을 지워요. 먼저 지워 달라고 하셔도 돼요.'), ('shield', '권리는 고객님께 있어요', '올린 사진도 완성 사진도 고객님 것이에요. 허락 없이 다시 쓰지 않아요.')]
    H.append(f'''<section class="sec secu" id="safe"><div class="w"><div class="secu-h"><span class="lk-i">{icon('lock', 38, 2)}</span><h2>초상권 걱정 없이<br>맡기세요</h2><p class="lead">얼굴 사진이라서 누가 보고, 어디에 쓰고, 언제 지우는지 분명하게 정해 두었어요.</p><p class="secu-l"><a class="lk" href="/privacy/">개인정보처리방침 보기</a></p></div><ul>{''.join(f'<li>{icon(i,30,1.8)}<h3>{t}</h3><p>{d}</p></li>' for i,t,d in safe)}</ul><p class="small secu-n">제작에 쓰는 AI 서비스(제미나이 등)에는 안전 관리용 기록이 약 2개월 남을 수 있고, 이 기록도 AI 학습에는 쓰이지 않아요. 카드 번호 같은 결제 정보는 오늘증명에 오지 않아요.</p></div></section>''')
    # 12 가격
    H.append(price_block(sec='sec mist'))
    # 후기 (reviews.json 에 실제 후기가 있을 때만)
    if REVIEWS:
        H.append('<section class="sec mist"><div class="w"><div class="sh"><h2>먼저 받아 본 분들의 이야기</h2></div><ul class="pr-n" style="max-width:none">' + ''.join(f'<li><b>{esc(r["who"])}</b>{esc(r["text"])}</li>' for r in REVIEWS) + '</ul></div></section>')
    # 14 질문
    H.append(f'''<section class="sec" id="faq"><div class="w nar"><div class="sh"><h2>자주 묻는 질문</h2></div>{faq_html(FAQ,1)}<p class="note">찾는 답이 없으면 <a class="lk" href="mailto:{CONTACT}">{CONTACT}</a>로 물어보세요.</p></div></section>''')
    H.append(final())
    return '\n'.join(H)

def speed():      # 언제 받을지 고르는 세 칸. 누르면 그 시간이 골라진 채로 맡기기 화면이 열린다
    c = [('m10', '10분', '완성', PACKS['m10'], '결제 후 10분 안에'), ('h1', '1시간', '완성', PACKS['h1'], '결제 후 1시간 안에'), ('d1', '하루', '안에', PACKS['one'], f'늦어도 {HOURS}시간 안에')]
    return f'''<div class="spd"><h3>언제까지 필요하세요?</h3><ul>{''.join(f'<li><a href="/make/?when={w}"><b>{t} <i>{u}</i></b><strong>{won(p["price"])}</strong><span>{d}</span></a></li>' for w, t, u, p, d in c)}</ul><p>10분과 1시간 완성은 {DAYT} 받아요. 약속한 시간을 넘기면 급행 요금({fee('m10')}, {fee('h1')})을 돌려드려요.</p></div>'''
def price_block(h='사진관 4분의 1 값에<br>가장 자연스러운 한 장', sec='sec'):
    li = ['정장, 셔츠, 니트 등 옷 6가지', '흰색, 하늘색 등 배경 5가지', '1단계부터 3단계까지 고르는 보정', '이력서에 바로 넣는 3x4 JPG', f'늦어도 {HOURS}시간 안에 이메일로', '닮지 않으면 다시 제작']
    return f'''<section class="{sec}" id="price"><div class="w"><div class="sh c"><h2>{h}</h2><p class="lead">옷과 배경, 보정은 무엇을 골라도 같은 가격이에요. 급할 때만 빠른 완성을 고르세요.</p></div><div class="buy1"><div class="buy1-p">{img('p05-am','오늘증명 증명사진 예시',480,640)}</div><div class="buy1-b"><h3>증명사진 1장</h3><p class="p"><b>{PACKS['one']['price']:,}</b>원</p><p class="d">정장과 배경, 보정까지 모두 들어 있는 가격이에요.</p><a class="btn btn-b xl full" href="/make/">내 증명사진 만들기</a></div><ul>{''.join(f'<li>{icon("check",21,2.6)}<span>{x}</span></li>' for x in li)}</ul></div>
{speed()}
<ul class="pr-n"><li><b>닮지 않으면 다시 만들어요</b>받은 날부터 7일 안에 메일로 알려 주세요. 원본과 다시 대 보고 만들어 드려요.</li><li><b>고르는 데 추가 요금이 없어요</b>옷과 배경, 보정 단계 가운데 무엇을 골라도 가격이 같아요. 구독이나 자동 결제도 없어요.</li><li><b>간편하게 결제하세요</b>토스페이, 신용카드, 삼성페이, 계좌이체, 휴대폰 결제를 쓸 수 있어요. 가입하지 않아도 돼요.</li></ul></div></section>'''

def final(h='가장 자연스러운<br>내 증명사진을 받아 보세요', p='휴대폰에 있는 사진만 올리면 이메일로 보내 드려요.'):
    return f'''<section class="fin"><div class="fin-p" aria-hidden="true">{''.join('<div>' + ''.join(img(x, '', 390, 520) for x in g) + '</div>' for g in faces())}</div><div class="w"><h2>{h}</h2><p class="lead">{p}</p><div class="cta"><a class="btn btn-b xl" href="/make/">내 증명사진 만들기</a></div><p class="cta-n"><b>1장 {PRICE}</b>. <span data-eta>늦어도 {HOURS}시간 안에 보내 드려요.</span></p></div></section>'''
