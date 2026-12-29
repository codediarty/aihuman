from core import *
B, P = PACKS['basic'], PACKS['premium']
# 예시 인물: 키 -> (나이와 성별, 전 사진 설명, 바뀐 것, 그대로 둔 것)
PEOPLE = {
 'w36': ('36세 여성', '고깃집에서 플래시를 켜고 찍은 사진', '번들거림과 노란 조명, 잔머리, 배경, 옷', '눈매와 입매, 볼의 주근깨'),
 'm45': ('45세 남성', '사무실에서 동료가 찍어 준 사진', '형광등 그늘, 안경 반사, 배경, 옷', '안경과 머리선, 이마의 주름'),
 'm33': ('33세 남성', '공원에서 햇빛에 찡그린 사진', '찡그린 표정, 얼굴의 그늘, 배경, 옷', '눈썹과 코, 얼굴형'),
 'w29': ('29세 여성', '창가에서 뿌옇게 찍힌 셀카', '뿌연 역광, 기울어진 고개, 배경, 옷', '앞머리와 안경, 눈매'),
 'w56': ('56세 여성', '부엌에서 찍은 어두운 사진', '노란 조명, 부스스한 머리, 배경, 옷', '웃을 때의 눈가와 입매'),
 'm63': ('63세 남성', '산에서 찍은 사진', '흐린 빛, 헝클어진 머리, 배경, 옷', '흰머리와 주름, 점'),
}
ORDER = ['w36', 'm45', 'w29', 'm33', 'w56', 'm63']
SCAN = ['m26', 'w36', 'm45', 'w29', 'm33', 'w24', 'w56', 'm63']
def cv(p='m33', name='김도현', born='1993. 04. 12.', cls=''):
    return f'''<div class="cv {cls}" aria-hidden="true"><div class="cv-t">이력서</div><div class="cv-h">{img(p+'-as','',180,240)}<div class="cv-r"><span><i>성명</i>{name}</span><span><i>생년</i>{born}</span><span><i>연락처</i>010-0000-0000</span><span><i>지원</i>경영지원</span></div></div><div class="cv-b"><i></i><i></i><i></i><i></i><i></i></div></div>'''
FAQ = [
 ('어떤 사진을 올리면 되나요?', '얼굴이 정면에 가깝게 나온 휴대폰 사진이면 돼요. 셀카도 되고, 친구가 찍어 준 사진도 돼요. 얼굴이 크게 나오고 밝은 사진일수록 결과가 좋아요. 표정이나 각도가 다른 사진을 2~3장 함께 올리면 더 닮게 만들 수 있어요.'),
 ('정장이 없는데 괜찮나요?', '네. 티셔츠나 후드티를 입고 찍은 사진도 정장, 셔츠, 니트로 바꿔 드려요. 사진을 올릴 때 원하는 옷을 고르면 돼요.'),
 ('언제, 어떻게 받나요?', f'결제가 확인되면 빠르면 1시간, 늦어도 {HOURS}시간 안에 주문서에 적은 이메일로 보내 드려요. JPG 파일이라 바로 이력서에 넣거나 인화할 수 있어요.'),
 ('얼굴이 다른 사람처럼 나오면 어떡하나요?', '보내기 전에 사람이 원본과 나란히 놓고 확인해요. 그래도 닮지 않았거나 마음에 들지 않으면 받은 날부터 7일 안에 1번 무료로 다시 만들어 드려요.'),
 ('여권이나 주민등록증에 써도 되나요?', '아니요. 여권, 주민등록증, 운전면허증처럼 신분을 확인하는 사진에는 AI로 만들거나 고친 사진을 쓸 수 없어요. 이런 사진은 직접 찍은 원본으로 준비하고, 크기와 용량은 <a class="lk" href="/passport/">무료 규격 맞추기</a>에서 맞추세요.'),
 ('이력서에 AI 증명사진을 써도 되나요?', '네. 이력서와 입사지원서, 사원증, 채용 플랫폼 프로필에 쓰기 좋아요. AI휴먼은 얼굴을 바꾸지 않고 옷과 배경, 빛만 정리해서 면접장에서도 본인 그대로예요. 공고에 사진 규정을 따로 적은 회사라면 그 규정을 따르세요.'),
 ('보낸 사진은 어떻게 되나요?', '증명사진을 만드는 데만 쓰고, 결과물을 보낸 뒤 7일이 지나면 지워요. 허락 없이 예시나 광고에 쓰지 않아요.'),
 ('환불은 되나요?', '제작을 시작하기 전이면 전액 환불해 드려요. 고객 사진으로 하나씩 만드는 상품이라 제작을 시작한 뒤에는 절반만 돌려드리고, 받은 뒤에는 환불 대신 1번 무료로 다시 만들어 드려요. 자세한 기준은 <a class="lk" href="/refund/">환불 정책</a>에 있어요.'),
]
def slider(p, cap=True, eager=False):
    who = PEOPLE[p][0]
    return f'''<div class="sl" data-sl>{img(p+'-b', who+' 전 사진: '+PEOPLE[p][1], lazy=not eager, cls='be')}{img(p+'-a', who+' 결과: 증명사진', lazy=not eager, cls='af')}<input type="range" min="0" max="100" value="50" aria-label="{who} 전후 비교, 좌우로 밀기"><i></i>''' + ('<span class="tag l">전</span><span class="tag r">후</span>' if cap else '') + '</div>'

FWD = '<script>(function(){try{var s=location.search,h=location.hash;if(/[?&](pass|pay|paymentKey|orderId|code)=/.test(s)||/^#(buy|charge|code)(-|$)/.test(h))location.replace("/humanize/"+s+h);else if(/[?&](kcpaid|kc|kcgo|kcfix)=/.test(s)||/^#(tool|example|kcchange|ask)(-|$)/.test(h)&&!document.getElementById(h.slice(1)))location.replace("/text/"+s+h)}catch(e){}})()</script>'   # 예전 글 수정 서비스의 결제 확인, 코드 화면으로 넘긴다
def body(LMK, REVIEWS):
    strip = lambda k: ''.join(img(p + '-' + k, '', 480, 640, lazy=False) for p in SCAN * 2)
    r10 = lambda pre, p: [(p + '-a', 480, 640)] + [(f'{pre}{i}', 330, 440) for i in range(1, 10)]
    setg = lambda pre, p, who: ''.join(f'<li>{img(n, f"{who} 증명사진 결과 {i+1}", w, h)}</li>' for i, (n, w, h) in enumerate(r10(pre, p)))
    H = []
    # 1 첫 화면
    H.append(f'''<section class="hero"><div class="w hero-t"><div class="fl fl-l">{cv('m33')}</div><div class="fl fl-r"><div class="sheet s6">{''.join(img(x,'',330,440,lazy=False) for x in ('gw1','gw3','gw5','gw6','gw7','gw9'))}</div></div><div class="fl fl-m"><div class="mailc"><span class="ic">{icon('mail',22)}</span><div><b>증명사진 10장이 도착했어요</b><span>첨부 파일 10개, 방금 전</span></div></div></div>
<ul class="bdgs"><li>늦어도 {HOURS}시간 완성</li><li>만든 사진 전부 제공</li></ul><h1>폰으로 찍은 사진이<br>사진관 증명사진이 됩니다</h1><p class="lead">집에서 찍은 사진 한 장이면 충분해요. 정장과 배경, 보정까지 끝낸 증명사진을 이메일로 보내 드려요.</p>
<div class="cta"><a class="btn btn-b xl" href="/make/" data-up>{icon('up')}내 사진 올리고 시작하기</a></div><p class="cta-n"><b>{B['n']}장 {won(B['price'])}</b>부터. <span data-eta>늦어도 {HOURS}시간 안에 보내 드려요.</span></p></div>
<div class="scan" role="img" aria-label="휴대폰으로 찍은 사진이 가운데 선을 지나면 사진관 증명사진으로 바뀌는 예시"><div class="scan-v"><div class="scan-l b"><div class="scan-t">{strip('b')}</div></div><div class="scan-l a"><div class="scan-t">{strip('a')}</div></div><span class="scan-x"></span><span class="scan-c a">AI휴먼 증명사진</span><span class="scan-c b">폰으로 찍은 사진</span></div></div>
<div class="scan-n"><p class="w small">예시 속 인물은 모두 AI로 만든 가상 인물이에요.</p></div></section>''')
    # 흐르는 띠: 아래 약속과 같은 내용이라 화면 낭독에서는 건너뛴다
    line = [('gw1', '정장이 없어도 돼요'), ('gm3', f"증명사진 {B['n']}장 {won(B['price'])}"), ('gw9', '만든 사진은 전부 드려요'), ('gm8', f'늦어도 {HOURS}시간 안에 이메일로'), ('gw3', '사람이 하나씩 확인해요'), ('gm5', f"{P['n']}장도 {won(P['price'])}")]
    H.append(f'''<div class="tkr" aria-hidden="true"><div class="tkr-t">{''.join(f'<span>{img(x,"",330,440,lazy=False)}{t}</span>' for x,t in line*4)}</div></div>''')
    # 2 약속
    H.append(f'''<section class="facts" aria-label="AI휴먼의 약속"><div class="w"><ul><li><b>고르지 않고 전부 받아요</b><span>{B['n']}장이면 {B['n']}장, {P['n']}장이면 {P['n']}장 모두 보내 드려요.</span></li><li><b>늦어도 {HOURS}시간 안에 도착</b><span>빠르면 1시간 만에 이메일로 받아요.</span></li><li><b>보내기 전에 사람이 확인</b><span>원본과 나란히 놓고 닮았는지 봐요.</span></li><li><b>닮지 않으면 다시 제작</b><span>받은 뒤 7일 안에 1번 무료예요.</span></li></ul></div></section>''')
    # 3 묶음: 왼쪽은 따라오는 글, 오른쪽은 두 사람의 결과
    hook = '<svg class="hk" width="74" height="56" viewBox="0 0 74 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12c22-9 48-3 53 34"/><path d="M46 38l11 9 8-12"/></svg>'
    H.append(f'''<section class="sec mist" id="set"><div class="w set2"><div class="set-l"><p class="rot" aria-label="취업사진, 사원증 사진, 학생증 사진, 프로필 사진"><span aria-hidden="true"><i>취업사진</i><i>사원증 사진</i><i>학생증 사진</i><i>프로필 사진</i><i>취업사진</i></span></p><h2>사진관에 가지 않고<br>이만큼 받아요</h2><p class="lead">사진관을 고르고, 예약하고, 차려입고, 이동하는 시간은 이제 그만. 휴대폰 사진 한 장이면 표정과 구도가 다른 증명사진을 한 번에 받아요. 프리미엄은 옷과 배경까지 바꿔 드려요.</p><a class="btn btn-k" href="/make/" data-up>내 사진으로 받아 보기</a></div>
<div class="set-r"><div class="pkg"><div class="pkg-h"><h3>24세 여성 <em>{P['name']} {P['n']}장</em></h3><figure>{img('w24-bs','올린 사진: 방에서 찍은 셀카',180,240)}<figcaption>올린 사진</figcaption></figure>{hook}</div><ul class="set-g">{setg('gw','w24','여성')}</ul></div>
<div class="pkg"><div class="pkg-h"><h3>26세 남성 <em>{B['name']} {B['n']}장</em></h3><figure>{img('m26-bs','올린 사진: 식당에서 찍힌 사진',180,240)}<figcaption>올린 사진</figcaption></figure>{hook}</div><ul class="set-g">{setg('gm','m26','남성')}</ul><a class="more" href="/make/?pack=premium" data-up><b>+5장</b><span>{won(P['price']-B['price'])}만 더하면 이만큼 더 받아요</span></a></div></div></div></section>''')
    # 4 밀어서 비교
    p0 = ORDER[0]
    th = ''.join(f'<button type="button" data-p="{p}" aria-pressed="{"true" if p==p0 else "false"}" aria-label="{PEOPLE[p][0]} 예시 보기">{img(p+"-as","",180,240)}</button>' for p in ORDER)
    H.append(f'''<section class="sec" id="compare"><div class="w"><div class="cmp">{slider(p0)}<div class="cmp-i"><div class="sh" style="margin-bottom:26px"><h2>직접 밀어서<br>비교해 보세요</h2></div><h3 id="cpT">{PEOPLE[p0][1]}</h3><dl><div><dt>바꾼 것</dt><dd id="cpC">{PEOPLE[p0][2]}</dd></div><div><dt>그대로 둔 것</dt><dd id="cpK">{PEOPLE[p0][3]}</dd></div></dl><div class="cmp-t">{th}</div></div></div></div>
<script type="application/json" id="cpD">{json.dumps({k:[v[0],v[1],v[2],v[3]] for k,v in PEOPLE.items()},ensure_ascii=False)}</script></section>''')
    # 5 닮게
    parts = [('oval', '얼굴형', '턱선과 광대를 깎지 않아요'), ('eyes', '눈매', '크기와 쌍꺼풀, 눈꼬리 그대로'), ('nose', '코', '콧대와 콧볼 모양 그대로'), ('lips', '입매', '입술 두께와 입꼬리 그대로'), ('skin', '점과 주근깨', '지우지 말라고 하면 남겨요')]
    H.append(f'''<section class="sec like" id="like"><div class="w"><div class="sh"><h2>예쁘게 나와도<br>내가 아니면 소용없으니까</h2><p class="lead">AI 사진은 조금만 어긋나도 다른 사람이 돼요. 그래서 보내기 전에 사람이 원본과 완성본을 나란히 놓고 하나씩 확인해요.</p></div>
<div class="like-g" id="lk"><div class="lk-p">{img('w36-b','원본 사진에 얼굴 특징을 표시한 모습')}{LMK['b']}<span class="tag l">원본</span></div><div class="lk-p">{img('w36-a','완성본에 같은 얼굴 특징을 표시한 모습')}{LMK['a']}<span class="tag r">완성본</span></div><ul class="like-l">{''.join(f'<li data-k="{k}">{icon("check",26,2.6)}<div><b>{t}</b><span>{d}</span></div></li>' for k,t,d in parts)}</ul></div></div></section>''')
    # 6 옷과 배경, 피부
    outs = ''.join(f'<button type="button" data-o="{k}" aria-pressed="{"true" if k=="a" else "false"}"><img src="/assets/p/cut-w24{k}.webp" data-w="/assets/p/cut-w24{k}.webp" data-m="/assets/p/cut-m26{k}.webp" alt="" width="510" height="680" loading="lazy"><b>{t}</b></button>' for k, t in (('a', '정장'), ('s', '셔츠'), ('k', '니트')))
    bgs = (('white', '흰색', '#FFFFFF'), ('sky', '하늘색', '#BBD7F0'), ('gray', '회색', '#C9CFD9'), ('cream', '크림', '#EADFCE'), ('pink', '연분홍', '#F1D3D5'))
    H.append(f'''<section class="sec mist" id="style"><div class="w sty2"><div class="sty-m"><div class="sty-v" style="--b:#BBD7F0"><div class="bg"></div>{img('cut-w24a','고른 옷과 배경으로 만든 증명사진',510,680,cls='on',extra='data-k="w24a"')}{img('rt1-w24a','',510,680,cls='on rt',extra='data-k="rt1-w24a"')}</div></div>
<div class="sty-p"><h2>용도에 맞게<br>옷과 배경, 피부까지</h2><p class="lead">눌러서 바꿔 보세요. 고른 그대로 맡기면 돼요.</p><div class="ctl" id="sty"><div class="seg" role="group" aria-label="예시 인물"><button type="button" data-g="w" aria-pressed="true">여성</button><button type="button" data-g="m" aria-pressed="false">남성</button></div>
<div class="ct"><h3>옷</h3><div class="sty-o">{outs}</div></div><div class="ct"><h3>배경</h3><div class="sw">{''.join(f'<button type="button" data-b="{k}" data-c="{c}" aria-pressed="{"true" if k=="sky" else "false"}"><i style="--c:{c}"></i>{t}</button>' for k,t,c in bgs)}</div></div><div class="ct"><h3>피부 보정</h3><div class="seg wide" role="group" aria-label="피부 보정">{''.join(f'<button type="button" data-r="{k}" aria-pressed="{"true" if k=="1" else "false"}">{t}</button>' for k,t in (('0','원본 그대로'),('1','자연스럽게'),('2','매끈하게')))}</div></div></div><a class="btn btn-b xl" id="styGo" href="/make/?outfit=suit&amp;bg=sky&amp;skin=natural" data-up>이 조합으로 맡기기</a></div></div></section>''')
    # 7 사진관과 비교
    H.append(f'''<section class="sec" id="vs"><div class="w nar" style="max-width:980px"><div class="sh c"><h2>사진관에 다녀오는 하루와<br>비교해 보세요</h2></div><div class="tbw"><table class="vs"><thead><tr><th scope="col"><span class="sr">항목</span></th><th scope="col">동네 사진관</th><th scope="col">AI휴먼</th></tr></thead><tbody>
<tr><th scope="row">비용</th><td>증명사진 2~3만원대, 취업사진 패키지는 10만원 안팎</td><td><b>{B['n']}장 {won(B['price'])}</b><br>{P['n']}장 {won(P['price'])}</td></tr>
<tr><th scope="row">이용 방법</th><td>예약하고, 차려입고, 방문해서 촬영</td><td><b>휴대폰 사진 1장 올리기</b></td></tr>
<tr><th scope="row">내가 쓰는 시간</th><td>이동과 촬영, 보정 고르기까지 반나절</td><td><b>1분</b></td></tr>
<tr><th scope="row">정장</th><td>직접 준비하거나 대여</td><td><b>필요 없어요</b><br>정장, 셔츠, 니트로 바꿔 드려요</td></tr>
<tr><th scope="row">받는 사진</th><td>찍은 것 중 고른 1~2컷</td><td><b>{B['n']}장 또는 {P['n']}장 전부</b><br>고르지 않고 모두 받아요</td></tr>
<tr><th scope="row">배경 색</th><td>찍은 뒤에 바꾸면 추가 비용이 들 수 있어요</td><td><b>고르기만 하면 돼요</b></td></tr>
<tr><th scope="row">다시 하려면</th><td>다시 방문</td><td><b>메일 한 통</b><br>7일 안에 1번 무료</td></tr></tbody></table></div><p class="note">사진관 비용은 <a class="lk" href="https://v.daum.net/v/20251206070111325" rel="nofollow noopener" target="_blank">2025년 12월 아시아경제 보도</a>를 참고했어요. 지역과 사진관마다 달라요.</p></div></section>''')
    # 8 첫인상: 같은 사람으로 비교
    bad = lambda n, t, d: f'<figure><div>{img("bad-"+n, t+" 예시", 390, 520)}<span class="mk">{icon("x",20,3)}</span></div><figcaption><b>{t}</b><span>{d}</span></figcaption></figure>'
    H.append(f'''<section class="sec mist" id="first"><div class="w"><div class="sh c"><h2>첫인상이 정해지는 순간,<br>아무 사진이나 붙일 건가요?</h2><p class="lead">같은 사람도 사진에 따라 전혀 다르게 보여요. 급하게 찍은 무인 사진, 어색한 합성, 지나친 보정은 읽는 사람이 먼저 알아봐요.</p></div><div class="bad2"><div class="bad-l">{bad('booth','급하게 찍은 무인 사진','푸른 조명에 얼굴이 창백해요')}{bad('paste','옷만 붙인 합성','얼굴과 몸의 빛이 따로 놀아요')}{bad('over','지나친 보정','면접에서 못 알아볼 수 있어요')}</div><figure class="good"><div class="lp" data-loupe="/assets/p/m26-l.webp">{img('m26-l','AI휴먼 증명사진',720,960)}<span class="mk">{icon("check",22,3)}</span><span class="tip"><i>사진 위를 움직여 확대해 보세요</i><b>사진을 눌러 확대해 보세요</b></span></div><figcaption><b>AI휴먼 증명사진</b><span>얼굴은 그대로 두고 빛과 옷, 배경만 사진관처럼</span></figcaption></figure></div></div></section>''')
    # 전부 드려요
    cells = [('gw1',1),('gm3',0),('gw3',0),('gm1',0),('gw6',0),('gm6',0),('gw9',0),('gm8',0),('gw5',1),('gm9',0)]
    pick = lambda k: ''.join(f'<li{"" if (i in (0,6)) else " class=off"}>{img(f"gw{1+(i%9)}","",330,440)}' + (f'<span>{icon("check",15,3.4)}</span>' if i in (0,6) else '') + '</li>' for i in range(10))
    allp = ''.join(f'<li>{img("w24-a" if i==9 else f"gw{i+1}","",330,440)}<span>{icon("check",15,3.4)}</span></li>' for i in range(10))
    H.append(f'''<section class="sec" id="all"><div class="w"><div class="sh c"><h2>마음에 드는 사진을<br>포기하게 하지 않아요</h2><p class="lead">수십 장을 보여 주고 몇 장만 고르게 하는 방식이 아니에요. 확인을 마친 사진은 한 장도 남김없이 보내 드려요.</p></div><div class="allg"><figure><figcaption><b>몇 장만 고르는 방식</b><span>고르지 않은 사진은 받을 수 없어요</span></figcaption><ul class="ag no" aria-hidden="true">{pick(0)}</ul></figure><figure class="ours"><figcaption><b>AI휴먼</b><span>{P['n']}장을 만들면 {P['n']}장을 다 받아요</span></figcaption><ul class="ag" aria-hidden="true">{allp}</ul></figure></div></div></section>''')
    # 9 쓰이는 곳
    H.append(f'''<section class="sec mist"><div class="w"><div class="sh"><h2>이력서부터 사원증까지<br>한 번에 해결하세요</h2></div><ul class="use"><li><div><h3>이력서와 입사지원서</h3><p>3x4cm 비율로 보내 드려서 바로 붙여 넣으면 돼요.</p></div><div class="doc">{cv('w29','이서윤','1997. 09. 03.')}</div></li><li><div><h3>사원증과 학생증</h3><p>또렷한 정면 사진이라 작게 인쇄해도 잘 보여요.</p></div><div class="idc"><div>{img('gm5','사원증 예시 사진',330,440)}<b>박준영</b><span>디자인팀</span><em></em></div></div></li><li><div><h3>메신저와 채용 플랫폼</h3><p>니트나 셔츠를 고르면 딱딱하지 않은 프로필이 돼요.</p></div><div class="pfc"><div class="cv0"></div><div class="bd">{img('w24-a','프로필 예시 사진')}<b>최지우</b><span>서비스 기획 3년 차, 서울</span><div class="bt"><i>제안 보내기</i><i>이력서 보기</i></div></div></div></li></ul></div></section>''')
    # 10 망설이는 이유
    why = [('무료 앱이나 천 원짜리 서비스도 있던데요?', '필터 앱은 유행하는 얼굴에 맞춰 눈을 키우고 턱을 깎아요. 올리자마자 한 장이 나오는 서비스는 닮았는지 확인하는 사람이 없는 경우가 많아요. AI휴먼은 여러 장을 만든 뒤 사람이 원본과 나란히 놓고 보고, 닮은 사진만 보내 드려요.'),
           ('챗GPT나 제미나이로 만들면 되지 않나요?', '그럴듯한 한 장은 나와요. 하지만 고쳐 달라고 할 때마다 얼굴이 조금씩 달라지고, 옷과 배경이 다른 여러 장을 같은 얼굴로 맞추기는 어려워요. 수십 번 고치는 시간 대신 사진만 올려 두세요.'),
           ('사진관 절반 값이면 품질이 떨어지지 않나요?', f'촬영장을 빌리고 예약을 받는 비용이 없어서 가격을 낮췄어요. 확인은 줄이지 않아요. 얼굴형과 눈매, 옷깃, 머리카락 끝까지 원본과 대 보고 통과한 사진만 보내요. 그래도 닮지 않았다면 7일 안에 1번 무료로 다시 만들어 드려요.')]
    H.append(f'''<section class="sec"><div class="w"><ul class="why">{''.join(f'<li><h2>“{q}”</h2><p>{a}</p></li>' for q,a in why)}</ul></div></section>''')
    # 11 순서
    H.append(f'''<section class="sec mist" id="how"><div class="w"><div class="sh"><h2>올리고, 고르고, 받으면 끝</h2><p class="lead">가입하지 않아도 돼요. 휴대폰으로 1분이면 맡길 수 있어요.</p></div><ol class="st"><li><div class="vw" aria-hidden="true"><div class="m-up"><div class="th">{img('w24-bs','',180,240)}{img('m26-bs','',180,240)}</div><b>{icon('check',18,3)}얼굴이 잘 보여요</b></div></div><h3>사진 올리기</h3><p>얼굴이 보이는 휴대폰 사진 1장이면 돼요. 5장까지 올릴 수 있어요.</p></li><li><div class="vw" aria-hidden="true"><div class="m-op"><b>옷</b><div class="rw">{img('cut-w24a','',510,680,cls='on')}{img('cut-w24s','',510,680)}{img('cut-w24k','',510,680)}</div><b>배경</b><div class="cl"><i style="background:#fff"></i><i class="on" style="background:#BBD7F0"></i><i style="background:#C9CFD9"></i><i style="background:#EADFCE"></i><i style="background:#F1D3D5"></i></div></div></div><h3>옷과 배경 고르기</h3><p>모르겠으면 비워 두세요. 용도에 맞게 골라 드려요.</p></li><li><div class="vw" aria-hidden="true"><div class="m-in"><span class="fr">AI휴먼</span><b>증명사진이 완성됐어요</b><ul>{''.join('<li>'+img(f'gw{i}','',330,440)+'</li>' for i in (1,3,5,6,9))}</ul><div class="at">{icon('clip',17)}증명사진 10장</div></div></div><h3>이메일로 받기</h3><p>늦어도 {HOURS}시간 안에 파일로 보내 드려요. 바로 쓰거나 인화하세요.</p></li></ol></div></section>''')
    # 12 가격
    H.append(price_block())
    # 후기 (reviews.json 에 실제 후기가 있을 때만)
    if REVIEWS:
        H.append('<section class="sec mist"><div class="w"><div class="sh"><h2>먼저 받아 본 분들의 이야기</h2></div><ul class="pr-n" style="max-width:none">' + ''.join(f'<li><b>{esc(r["who"])}</b>{esc(r["text"])}</li>' for r in REVIEWS) + '</ul></div></section>')
    # 13 안심
    safe = [('eye', '증명사진을 만드는 데만 써요', '올린 사진은 제작 담당자만 볼 수 있어요.'), ('trash', '보내고 7일 뒤에 지워요', '다시 만들어 드릴 수 있는 기간이 지나면 원본을 지워요. 더 빨리 지우고 싶으면 메일로 알려 주세요.'), ('ban', '예시나 광고에 쓰지 않아요', '이 사이트의 예시도 고객 사진이 아니라 AI로 만든 가상 인물이에요.'), ('lock', '결제 정보는 저희에게 오지 않아요', '카드 결제는 아임웹과 결제 대행사 화면에서 안전하게 처리돼요.')]
    H.append(f'''<section class="sec"><div class="w safe"><div><h2>얼굴 사진이니까<br>더 조심히 다뤄요</h2><p class="lead" style="margin-top:18px">누가 보고, 언제 지우는지 분명하게 알려 드려요.</p><p style="margin-top:22px"><a class="lk" href="/privacy/">개인정보처리방침 보기</a></p></div><ul>{''.join(f'<li>{icon(i,28,1.8)}<div><b>{t}</b><span>{d}</span></div></li>' for i,t,d in safe)}</ul></div></section>''')
    # 14 질문
    H.append(f'''<section class="sec mist" id="faq"><div class="w nar"><div class="sh"><h2>자주 묻는 질문</h2></div>{faq_html(FAQ,1)}<p class="note">찾는 답이 없으면 <a class="lk" href="mailto:{CONTACT}">{CONTACT}</a>로 물어보세요.</p></div></section>''')
    H.append(final())
    return '\n'.join(H)

def price_block(h='사진관 절반 값에<br>장수는 더 많이', sec='sec'):
    li = lambda L: '<ul>' + ''.join(f'<li>{icon("check",21,2.6)}<span>{x}</span></li>' for x in L) + '</ul>'
    return f'''<section class="{sec}" id="price"><div class="w"><div class="sh c"><h2>{h}</h2><p class="lead">추가 요금도, 구독도 없어요. 한 번 결제하면 끝이에요.</p></div><div class="pr"><div class="pk"><h3>{B['name']}</h3><p class="d">이력서에 넣을 사진이 급할 때</p><p class="p"><b>{B['price']:,}</b>원</p><p class="e">한 장에 {won(B['price']//B['n'])}꼴</p>{li([f'완성 사진 <b>{B["n"]}장 전부</b> 제공', '고른 옷과 배경으로 표정과 구도를 다르게', f'늦어도 {HOURS}시간 안에 이메일로', '닮지 않으면 1번 무료로 다시 제작'])}<a class="btn btn-l full" href="/make/?pack=basic" data-up>{B['n']}장으로 시작하기</a></div><div class="pk hot"><span class="bdg">{won(P['price']-B['price'])} 차이로 5장 더</span><h3>{P['name']}</h3><p class="d">이력서, 사원증, 프로필까지 한 번에</p><p class="p"><b>{P['price']:,}</b>원</p><p class="e">한 장에 {won(P['price']//P['n'])}꼴</p>{li([f'완성 사진 <b>{P["n"]}장 전부</b> 제공', '<b>옷 2가지 이상, 배경 3가지 이상</b>을 섞어서', f'늦어도 {HOURS}시간 안에 이메일로', '닮지 않으면 1번 무료로 다시 제작'])}<a class="btn btn-b full" href="/make/?pack=premium" data-up>{P['n']}장으로 시작하기</a></div></div>
<ul class="pr-n"><li><b>닮지 않으면 다시 만들어요</b>받은 날부터 7일 안에 메일로 알려 주시면 1번 무료로 다시 만들어 드려요.</li><li><b>추가 요금이 없어요</b>옷과 배경, 피부 보정까지 가격에 모두 들어 있어요. 표시된 가격이 전부예요.</li><li><b>간편하게 결제하세요</b>토스페이, 신용카드, 삼성페이, 계좌이체, 휴대폰 결제를 쓸 수 있어요. 가입하지 않아도 돼요.</li></ul></div></section>'''

def final(h='다음 이력서에는<br>새 사진을 붙이세요', p='지금 휴대폰에 있는 사진으로 바로 시작할 수 있어요.'):
    return f'''<section class="fin"><div class="fin-p" aria-hidden="true"><div>{''.join(img(x,'',330,440) for x in ('gw1','gm1','gm6','gw6'))}</div><div>{''.join(img(x,'',330,440) for x in ('gm3','gw3','gw9','gm8'))}</div></div><div class="w"><h2>{h}</h2><p class="lead">{p}</p><div class="cta"><a class="btn btn-b xl" href="/make/" data-up>{icon('up')}내 사진 올리고 시작하기</a></div><p class="cta-n"><b>{B['n']}장 {won(B['price'])}</b>, {P['n']}장 {won(P['price'])}. <span data-eta>늦어도 {HOURS}시간 안에 보내 드려요.</span></p></div></section>'''
