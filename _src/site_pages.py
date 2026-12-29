from core import *
import home, json
from home import PEOPLE, slider, faq_html, price_block, final, FAQ
B, P = PACKS['basic'], PACKS['premium']
H0 = ('/', 'AI휴먼')
NEWS = 'https://news.nate.com/view/20260306n06752'
def a(u, t): return f'<a href="{u}">{t}</a>'
def ext(u, t): return f'<a href="{u}" rel="nofollow noopener" target="_blank">{t}</a>'
def cta(t='내 사진 올리고 시작하기', u='/make/'): return f'<div class="cta"><a class="btn btn-b xl" href="{u}" data-up>{icon("up")}{t}</a></div><p class="cta-n" style="margin-top:14px"><b>{B["n"]}장 {won(B["price"])}</b>부터. <span data-eta>늦어도 {HOURS}시간 안에 보내 드려요.</span></p>'
def duo(p, l='폰으로 찍은 사진', r='AI휴먼 증명사진'): return f'<div class="duo"><figure>{img(p+"-b", PEOPLE.get(p, ("예시",))[0]+" 전 사진", lazy=False)}<span class="tag l">{l}</span></figure><figure>{img(p+"-a", PEOPLE.get(p, ("예시",))[0]+" 증명사진", lazy=False)}<span class="tag r">{r}</span></figure></div>'
def ins(p, who): return f'<div class="ins">{img(p+"-a", who+" 증명사진")}<span class="me">{img(p+"-b", who+" 전 사진")}</span><span class="tag r">후</span></div>'
def tbl(head, rows, cls=''): return '<div class="tbw"><table class="' + cls + '"><thead><tr>' + ''.join(f'<th scope="col">{h}</th>' for h in head) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join((f'<th scope="row">{c}</th>' if i == 0 else f'<td>{c}</td>') for i, c in enumerate(r)) + '</tr>' for r in rows) + '</tbody></table></div>'
def cards(L, c2=False): return f'<ul class="cards{" c2" if c2 else ""}">' + ''.join(f'<li><a href="{u}"><b>{t}</b><span>{d}</span></a></li>' for u, t, d in L) + '</ul>'
def band(t='정장도, 사진관 예약도 필요 없어요', p='휴대폰 사진 한 장이면 증명사진을 이메일로 받아요.', b='사진 올리기', u='/make/'): return f'<div class="band"><div><b>{t}</b><p>{p}</p></div><a class="btn btn-b" href="{u}" data-up>{icon("up",20)}{b}</a></div>'
def bgcut(k, c, t, d): return f'<figure><div style="position:relative;aspect-ratio:3/4;border:5px solid #fff;box-shadow:0 0 0 1px #E0E6F0;overflow:hidden;background:radial-gradient(circle at 50% 34%,color-mix(in srgb,{c} 56%,#fff) 0,{c} 82%)"><img src="/assets/p/cut-{k}.webp" alt="{t} 배경 증명사진 예시" width="510" height="680" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0;border-radius:0"></div><figcaption><b>{t}</b>{d}</figcaption></figure>'
def pic(n, t, d, w=330, h=440): return f'<figure>{img(n, t+" 증명사진 예시", w, h)}<figcaption><b>{t}</b>{d}</figcaption></figure>'
PAGE = {}
def land(add, path, title, desc, h1, lead, visual, body, qa, name, og='og', cta_u='/make/', ld_extra=None):
    bc = [H0, (path, name)]
    html_ = bc_html(bc) + f'<section class="ph"><div class="w g"><div><h1>{h1}</h1><p class="lead">{lead}</p>{cta(u=cta_u)}</div><div>{visual}</div></div></section><div class="w nar art">{body}<h2>자주 묻는 질문</h2>{faq_html(qa)}</div><div class="w nar" style="padding-top:64px;padding-bottom:110px">{band()}</div>'
    ld = [ORG, WEB, SERVICE, {'@type': 'WebPage', 'url': SITE + path, 'name': title, 'description': desc, 'isPartOf': {'@id': SITE + '/#web'}, 'about': {'@id': SITE + '/#service'}, 'inLanguage': 'ko-KR', 'datePublished': PUB, 'dateModified': PUB}, crumbs(bc), faq_ld(qa)] + (ld_extra or [])
    add(path, title, desc, html_, og=og, ld=ld)

def build(add):
    # ---------------- 서비스 쪽 ----------------
    land(add, '/job-photo/', '취업사진, 이력서 사진 온라인으로 준비하기 | AI휴먼', f'사진관 예약 없이 휴대폰 사진으로 취업용 증명사진을 준비하세요. 업종별 옷과 배경 추천, 이력서 사진 규격과 주의할 점까지. {B["n"]}장 {won(B["price"])}.',
        '사진관 예약 없이<br>취업사진 준비하세요', f'서류 마감이 다가오는데 사진이 없다면 지금 휴대폰에 있는 사진을 올리세요. 정장을 입은 증명사진으로 만들어 늦어도 {HOURS}시간 안에 보내 드려요.', duo('m33'),
        f'''<h2>업종에 따라 어울리는 옷과 배경</h2><p>정해진 답은 없지만, 지원하는 곳의 분위기에 맞추면 사진이 튀지 않아요. 고르기 어려우면 아래 조합부터 시작하세요.</p>
{tbl(['지원하는 곳','옷','배경','표정'],[['금융, 대기업, 사무직','남색이나 검정 정장, 흰 셔츠','흰색, 밝은 회색','입을 다문 단정한 표정'],['IT, 스타트업, 연구직','셔츠나 단색 니트, 재킷만 걸친 차림','밝은 회색, 흰색','입꼬리만 살짝'],['교육, 상담, 서비스','밝은 셔츠나 블라우스, 재킷','하늘색, 크림','부드러운 미소'],['디자인, 콘텐츠','목이 답답하지 않은 단색 상의','회색, 크림','편안한 표정']])}
<div class="pics p4">{pic('gm2','금융, 대기업','남색 정장과 흰 배경')}{pic('gw1','병원, 사무직','검정 재킷과 밝은 배경')}{pic('gm5','IT, 스타트업','니트와 셔츠 깃')}{pic('gw4','서비스, 교육','흰 셔츠와 하늘색')}</div>
<h2>이력서 사진 규격</h2><p>종이 이력서는 3x4cm(반명함판)가 가장 흔해요. 온라인 지원 화면은 회사마다 크기와 용량이 달라서, 지원서에 적힌 숫자를 먼저 보고 맞추는 것이 안전해요. 파일이 너무 크면 {a('/size/','무료 증명사진 사이즈 맞추기')}에서 줄이세요.</p>
<h2>AI로 만든 사진을 내도 괜찮을까요?</h2><p>대부분의 채용공고는 사진을 어떻게 만들었는지 묻지 않아요. 다만 {ext(NEWS,'AI로 만든 사진을 받지 않겠다고 공고에 적은 회사')}도 나오고 있어요. 지원 전에 사진 규정을 확인하고, 규정이 있으면 직접 찍은 사진을 내세요.</p><p>규정이 없더라도 면접장에서 만난 사람이 사진과 달라 보이면 인상이 나빠져요. 그래서 AI휴먼은 얼굴형과 이목구비를 바꾸지 않고 옷과 배경, 빛만 정리해요. 자세한 내용은 {a('/guide/ai-photo-resume/','AI 증명사진을 이력서에 써도 될까요?')}에 정리했어요.</p>
<h2>제출하기 전에 확인할 것</h2><ul><li>최근 6개월 안에 찍은 모습인가요? 머리 색이나 길이가 많이 달라졌다면 새 사진이 좋아요.</li><li>작은 크기로 줄였을 때도 얼굴이 또렷한가요?</li><li>파일 이름이 이름_증명사진.jpg처럼 알아보기 쉬운가요?</li><li>공고에 사진 규격이나 제출 금지 규정이 있나요?</li></ul>''',
        [('취업사진은 정면만 되나요?', '정면이 가장 무난해요. 어깨를 아주 조금 돌리고 얼굴은 정면을 보는 구도도 이력서에 많이 써요.'), ('오늘 저녁에 필요한데 받을 수 있나요?', f'빠르면 1시간 만에도 보내 드리지만, 약속드리는 시간은 결제 확인 후 {HOURS}시간이에요. 급하면 요청사항에 필요한 시각을 적어 주세요.'), ('사진을 받지 않는 회사도 있나요?', '네. 공공기관을 비롯해 블라인드 채용을 하는 곳은 사진을 받지 않아요. 지원서에 사진 칸이 없으면 붙이지 마세요.')], '취업·이력서 사진', cta_u='/make/?use=resume')

    land(add, '/suit/', '증명사진 정장 합성, 티 안 나게 | AI휴먼', f'정장이 없어도 티셔츠 차림 사진을 정장 증명사진으로 바꿔 드려요. 합성 티가 나는 이유와 자연스러운 정장 합성에 필요한 사진을 알려 드려요. {B["n"]}장 {won(B["price"])}.',
        '정장이 없어도<br>정장 입은 증명사진', '후드티를 입고 찍은 사진이어도 괜찮아요. 옷만 오려 붙이지 않고 목선과 어깨, 빛까지 맞춰 만들어요.', duo('m26'),
        f'''<h2>정장 합성이 티 나는 세 가지 이유</h2><p>옷만 바꾼 사진이 어색해 보이는 데는 이유가 있어요.</p>
<div class="pics p3">{pic('bad-paste','옷만 붙인 사진','얼굴과 몸의 크기, 색이 달라요',390,520)}{pic('m26-a','AI휴먼','목선과 그림자가 이어져요',480,640)}{pic('gm6','AI휴먼','넥타이와 깃도 자연스러워요')}</div>
<ul><li><b>빛이 달라요.</b> 얼굴은 노란 형광등인데 옷은 흰 조명이면 바로 눈에 띄어요.</li><li><b>크기가 달라요.</b> 얼굴이 어깨에 비해 크거나 작으면 인형처럼 보여요.</li><li><b>목선이 끊겨요.</b> 셔츠 깃과 목 사이에 그림자가 없으면 붙인 티가 나요.</li></ul><p>AI휴먼은 옷만 얹지 않고 얼굴에 맞는 빛과 어깨 너비로 상반신을 다시 만든 뒤, 사람이 이 세 가지를 확인해요.</p>
<h2>고를 수 있는 옷</h2><div class="pics p3">{pic('cut-w24a','정장','재킷과 블라우스, 셔츠',510,680)}{pic('cut-w24s','셔츠','깔끔한 흰 셔츠',510,680)}{pic('cut-w24k','니트','단정한 단색 니트',510,680)}</div><p>남색이나 회색 정장, 넥타이 색, 블라우스 모양처럼 원하는 것이 있으면 요청사항에 적어 주세요.</p>
<h2>이런 사진을 올리면 더 자연스러워요</h2><ul><li>목이 보이는 옷을 입은 사진. 목도리나 터틀넥은 목선을 알기 어려워요.</li><li>어깨까지 나온 사진. 얼굴만 잘린 사진보다 체형에 맞게 만들 수 있어요.</li><li>머리카락이 옷깃을 많이 덮지 않은 사진.</li></ul>''',
        [('넥타이를 뺄 수 있나요?', '네. 요청사항에 넥타이 없이라고 적어 주세요. 색도 정할 수 있어요.'), ('내가 가진 정장으로 바꿀 수 있나요?', '정장 사진을 함께 올리면 색과 깃 모양을 비슷하게 맞춰 드려요. 똑같은 옷으로 만드는 것은 어려워요.'), ('여권 사진도 정장으로 바꿔 주나요?', '아니요. 여권과 신분증 사진은 합성하거나 AI로 고친 사진을 쓸 수 없어요.')], '정장 합성', cta_u='/make/?outfit=suit')

    bgs = [('#FFFFFF', '흰색', '이력서, 자격증, 가장 무난'), ('#BBD7F0', '하늘색', '이력서, 사원증, 밝은 인상'), ('#C9CFD9', '회색', '프로필, 차분한 인상'), ('#EADFCE', '크림', '프로필, 부드러운 인상'), ('#F1D3D5', '연분홍', '학생증, 화사한 인상')]
    land(add, '/background/', '증명사진 배경 바꾸기, 흰색부터 하늘색까지 | AI휴먼', '증명사진 배경을 흰색, 하늘색, 회색, 크림으로 바꾸는 법과 용도별 추천 색, 배경을 바꾸면 안 되는 사진을 알려 드려요.',
        '증명사진 배경,<br>색만 바꿔도 인상이 달라져요', '방에서 찍은 사진도 사진관 배경으로 바꿔 드려요. 머리카락 끝까지 자연스럽게 정리해요.', duo('w29'),
        f'''<h2>용도별로 어울리는 배경색</h2><div class="pics">{''.join(bgcut('w24a' if i%2==0 else 'm26a', c, t, d) for i,(c,t,d) in enumerate(bgs))}</div><p>검은 머리와 어두운 정장에는 밝은 배경이 윤곽을 살려 줘요. 흰 셔츠만 입는다면 흰색보다 하늘색이나 회색이 옷과 배경을 구분해 줘요.</p>
<h2>배경을 바꾸면 안 되는 사진</h2><div class="box w"><p><b>여권 사진은 흰 배경에서 직접 찍어야 해요.</b></p><p>배경을 지우거나 색을 바꾼 여권 사진은 반려될 수 있어요. 주민등록증과 운전면허증 사진도 원본을 고치지 않은 사진으로 준비하세요. 크기와 용량은 {a('/passport/','여권 사진 규격 맞추기')}에서 무료로 맞출 수 있어요.</p></div>
<h2>배경만 바꾸면 어색한 이유</h2><p>방 조명 아래에서 찍은 얼굴에 흰 배경만 넣으면 얼굴이 누렇게 떠 보여요. 머리카락 사이로 원래 배경색이 남는 일도 많아요. AI휴먼은 배경과 함께 얼굴의 빛과 색을 맞추고, 머리카락 가장자리를 사람이 확인해요.</p>''',
        [('배경이 다른 사진을 여러 장 받을 수 있나요?', f'{P["name"]} {P["n"]}장을 고르면 배경 3가지 이상을 섞어서 만들어요. {B["name"]} {B["n"]}장은 고른 배경 한 가지로 만들어요.'), ('회사 지정 색으로도 되나요?', '네. 요청사항에 색 이름이나 색상 코드를 적어 주세요.'), ('배경이 투명한 파일도 받을 수 있나요?', '기본으로 보내 드리는 파일은 JPG예요. 투명 배경이 필요하면 요청사항에 적어 주세요. 가능한지 확인해서 알려 드려요.')], '배경 바꾸기', cta_u='/make/')

    land(add, '/selfie/', '셀카로 증명사진 만들기 | AI휴먼', '집에서 찍은 셀카로 증명사진을 만드는 법. 잘 나오는 셀카 찍는 요령과 피해야 할 사진, 전후 예시를 보여 드려요.',
        '셀카 한 장이면<br>증명사진이 돼요', '새로 찍지 않아도 돼요. 앨범에 있는 사진 가운데 얼굴이 가장 잘 보이는 사진을 올리세요.', duo('w24'),
        f'''<h2>새로 찍는다면 이렇게</h2><ol><li><b>창가를 보고 서세요.</b> 창문을 등지면 얼굴이 어두워져요. 낮에 창문을 마주 보면 그림자가 부드러워요.</li><li><b>휴대폰을 눈높이에 두세요.</b> 위나 아래에서 찍으면 얼굴형이 달라 보여요.</li><li><b>팔을 뻗은 거리보다 조금 더 멀리 두세요.</b> 너무 가까우면 코가 커 보여요. 책장에 세워 두고 타이머를 쓰면 좋아요.</li><li><b>필터와 뷰티 효과를 끄세요.</b> 원래 얼굴을 알아야 닮게 만들 수 있어요.</li><li><b>표정을 바꿔 3장 찍으세요.</b> 무표정, 살짝 웃는 표정, 조금 더 웃는 표정이면 충분해요.</li></ol><p>더 자세한 방법은 {a('/guide/home-id-photo/','집에서 증명사진 찍는 법')}에 있어요.</p>
<h2>이런 사진도 괜찮아요</h2><div class="pics p4">{pic('m26-b','친구가 찍어 준 사진','플래시가 터져도 돼요',480,640)}{pic('m45-b','사무실에서 찍은 사진','형광등 그늘도 정리해요',480,640)}{pic('m63-b','야외에서 찍은 사진','등산복이어도 괜찮아요',480,640)}{pic('w24-b','가까이 찍은 셀카','구도를 다시 맞춰요',480,640)}</div>
<h2>이런 사진은 피해 주세요</h2><ul><li>마스크, 모자, 선글라스로 얼굴이 가려진 사진</li><li>보정 앱으로 눈과 턱을 바꾼 사진</li><li>옆모습이나 고개를 많이 숙인 사진만 있는 경우</li><li>얼굴이 엄지손톱보다 작게 나온 단체 사진</li></ul>''',
        [('여러 장을 올리면 더 좋은가요?', '네. 각도와 표정이 다른 사진 2~3장이 있으면 얼굴을 더 정확하게 알 수 있어요. 5장까지 올릴 수 있어요.'), ('몇 년 전 사진이어도 되나요?', '가능하지만 결과도 그때 모습으로 나와요. 이력서에 쓴다면 최근 6개월 안에 찍은 사진을 올려 주세요.'), ('안경을 쓴 사진이어도 되나요?', '네. 안경은 그대로 두고 렌즈 반사만 정리해요. 안경을 빼고 싶으면 안경을 벗은 사진도 함께 올려 주세요.')], '셀카로 만들기')

    land(add, '/employee-card/', '사원증 사진, 학생증 사진 만들기 | AI휴먼', '사원증과 학생증에 넣을 증명사진을 휴대폰 사진으로 만들어 드려요. 사원증 사진 크기와 옷차림, 여러 명을 한 번에 맡기는 방법을 안내해요.',
        '사원증 사진,<br>출근 전에 준비하세요', '입사 서류와 함께 내야 하는 사진, 매일 목에 걸고 다닐 사진을 한 번에 준비하세요.', f'<div class="use" style="grid-template-columns:1fr"><li style="background:var(--cream);min-height:440px;list-style:none;align-items:center"><div class="idc" style="margin-top:78px"><div>{img("gm5","사원증 예시 사진",330,440,lazy=False)}<b>박준영</b><span>디자인팀</span><em></em></div></div></li></div>',
        f'''<h2>사원증 사진은 이력서 사진과 조금 달라요</h2><p>사원증은 몇 년 동안 매일 보여 주는 사진이에요. 너무 굳은 표정보다 살짝 웃는 표정이 오래 봐도 편해요. 카드에 작게 인쇄되기 때문에 얼굴이 크게 나오고 배경과 옷의 색이 구분되는 사진이 좋아요.</p>
<div class="pics p4">{pic('gm5','니트와 셔츠','부드러운 인상')}{pic('gw4','흰 셔츠','밝고 또렷한 인상')}{pic('gm3','노타이 정장','단정하지만 편안하게')}{pic('gw7','단색 니트','차분한 인상')}</div>
<h2>제출하기 전에 회사에 물어볼 것</h2><ul><li>사진 크기: 3x4cm나 3.5x4.5cm를 많이 써요. 픽셀이나 용량을 정해 둔 곳도 있어요.</li><li>배경색: 회사 색으로 통일하는 곳이 있어요.</li><li>옷차림: 정장을 요구하는지, 단정한 옷이면 되는지 확인하세요.</li></ul><p>받은 사진의 크기를 바꿔야 하면 {a('/size/','무료 사이즈 맞추기')}를 쓰세요.</p>
<h2>여러 명을 한 번에 맡기려면</h2><p>신입사원이나 팀 전체의 사진을 같은 배경과 구도로 맞춰야 한다면 {a('mailto:'+CONTACT,CONTACT)}로 인원과 필요한 날짜를 알려 주세요. 방법과 견적을 답장으로 보내 드려요.</p>''',
        [('학생증 사진도 되나요?', '학교에서 정한 사진 규정이 있으면 먼저 확인해 주세요. 신분증처럼 원본 사진만 받는 학교가 있을 수 있어요.'), ('회사에서 정한 배경색으로 맞출 수 있나요?', '네. 요청사항에 색 이름이나 색상 코드를 적어 주세요.')], '사원증·학생증 사진', cta_u='/make/?use=badge')

    land(add, '/profile-photo/', '프로필 사진 만들기, 링크드인과 강사 소개용 | AI휴먼', '링크드인, 채용 플랫폼, 강사 소개에 쓸 프로필 사진을 휴대폰 사진으로 만들어 드려요. 증명사진과 다른 점, 옷과 배경 고르는 법을 안내해요.',
        '소개 페이지에 올릴<br>프로필 사진', '여행 사진을 잘라 쓰고 있다면 바꿀 때예요. 딱딱하지 않으면서 믿음이 가는 사진으로 만들어 드려요.', duo('w36'),
        f'''<h2>증명사진과 프로필 사진은 어떻게 다를까요?</h2>{tbl(['','증명사진','프로필 사진'],[['쓰는 곳','이력서, 자격증, 사원증','링크드인, 채용 플랫폼, 강사 소개, 메신저'],['구도','정면, 어깨까지','어깨를 살짝 돌려도 좋음'],['표정','단정한 표정','편안한 미소'],['배경','흰색, 하늘색','회색, 크림처럼 부드러운 색'],['옷','정장','셔츠, 니트, 노타이 재킷']])}
<div class="pics p4">{pic('gw5','크림 배경, 재킷','부드럽고 믿음직하게')}{pic('gm9','노타이 재킷','편안한 전문가')}{pic('gw9','검정 터틀넥','또렷하고 간결하게')}{pic('gm7','터틀넥과 재킷','세련된 인상')}</div>
<h2>동그랗게 잘려도 괜찮은 사진</h2><p>채용 플랫폼과 메신저는 사진을 원으로 잘라 보여 줘요. 얼굴이 한가운데 있고 머리 위에 여백이 조금 있어야 잘리지 않아요. AI휴먼 사진은 이 여백을 두고 만들어요.</p>
<h2>요청사항은 이렇게 적어 보세요</h2><ul><li>링크드인에 쓸 거예요. 넥타이 없이 회색 재킷, 살짝 웃는 표정으로요.</li><li>강의 소개용이에요. 크림 배경에 밝은 표정으로 부탁해요.</li><li>병원 홈페이지에 올릴 사진이에요. 흰 가운을 입은 모습으로 가능할까요?</li></ul>''',
        [('가로 사진도 받을 수 있나요?', '기본은 세로 3:4 사진이에요. 정사각형이나 가로 사진이 필요하면 요청사항에 적어 주세요.'), ('가운이나 유니폼으로도 바꿔 주나요?', '본인의 직업과 맞는 옷이면 가능해요. 자격이 없는 직업으로 보이게 하는 사진은 만들지 않아요.')], '프로필 사진', cta_u='/make/?use=profile&amp;outfit=knit')

    # ---------------- 가격, 예시 ----------------
    bc = [H0, ('/price/', '가격')]
    pq = [('추가 비용이 있나요?', '없어요. 정장, 배경, 피부 보정이 모두 들어 있는 가격이에요. 구독이나 자동 결제도 없어요.'), ('5장과 10장 중 무엇이 좋을까요?', f'이력서 한 곳에만 쓸 거라면 {B["n"]}장이면 충분해요. 회사마다 다른 분위기의 사진을 내거나 사원증과 프로필까지 쓰려면 {P["n"]}장이 나아요. 가격 차이는 {won(P["price"]-B["price"])}이에요.'), ('왜 사진관보다 싼가요?', '촬영장과 예약 관리에 드는 비용이 없고, 보내 주신 사진으로 바로 작업하기 때문이에요. 사람이 원본과 비교해 확인하는 과정은 그대로 있어요.'), ('현금영수증이나 세금계산서를 받을 수 있나요?', f'주문번호와 함께 {CONTACT}로 요청해 주세요.')]
    add('/price/', f'증명사진 가격, {B["n"]}장 {won(B["price"])} | AI휴먼', f'AI휴먼 증명사진 가격은 {B["n"]}장 {won(B["price"])}, {P["n"]}장 {won(P["price"])}이에요. 사진관, 무인 사진기, 보정 앱과 비용을 비교하고 포함된 것을 확인하세요.',
        bc_html(bc) + price_block('증명사진 가격', 'sec').replace('<h2>증명사진 가격</h2>', '<h1 style="font-size:clamp(34px,4.6vw,56px)">증명사진 가격</h1>').replace('class="sec" id="price"', 'class="sec" id="price" style="padding-top:44px"') + f'''<section class="sec mist" style="padding-top:96px"><div class="w nar art"><h2 style="margin-top:0">다른 방법과 비교하면</h2>{tbl(['방법','비용','드는 시간','받는 것'],[['동네 사진관','2~3만원대, 취업사진 패키지 10만원 안팎','예약, 이동, 촬영, 보정까지 반나절에서 하루','고른 1~2컷'],['무인 사진기','기기마다 다름','바로','보정과 옷 변경이 어려운 사진'],['보정 앱','무료부터 구독까지','직접 만지는 시간','얼굴이 달라지기 쉬운 사진'],['AI휴먼',f'{B["n"]}장 {won(B["price"])}, {P["n"]}장 {won(P["price"])}',f'올리는 데 1분, 늦어도 {HOURS}시간 안에 도착',f'옷과 배경을 갖춘 {B["n"]}장 또는 {P["n"]}장 전부']])}<p class="note">사진관 비용은 {ext('https://v.daum.net/v/20251206070111325','2025년 12월 아시아경제 보도')}를 참고했어요. 지역과 사진관마다 달라요.</p><h2>자주 묻는 질문</h2>{faq_html(pq)}</div></section>''' + final(), og='set', ld=[ORG, WEB, SERVICE, crumbs(bc), faq_ld(pq)])

    bc = [H0, ('/examples/', '전후 비교')]
    li = ''.join(f'<li>{slider(p)}<b>{PEOPLE[p][1]}</b><span>{PEOPLE[p][0]}. 바꾼 것: {PEOPLE[p][2]}</span></li>' for p in home.ORDER)
    li += f'<li>{ins("m26","26세 남성")}<b>식당에서 친구가 찍어 준 사진</b><span>26세 남성. 바꾼 것: 기운 고개와 플래시, 배경, 옷</span></li><li>{ins("w24","24세 여성")}<b>방에서 가까이 찍은 셀카</b><span>24세 여성. 바꾼 것: 가까워서 생긴 왜곡, 잔머리, 배경, 옷</span></li>'
    st = lambda pre, p: ''.join(f'<figure>{img(n, "증명사진 스타일 예시", w, h)}</figure>' for n, w, h in [(p + '-a', 480, 640)] + [(f'{pre}{i}', 330, 440) for i in range(1, 10)])
    add('/examples/', '증명사진 전후 비교 예시 | AI휴먼', '식당, 사무실, 산, 공원에서 찍은 휴대폰 사진이 증명사진으로 바뀌는 전후 예시를 직접 밀어서 비교해 보세요. 20대부터 60대까지.',
        bc_html(bc) + f'''<section class="ph t"><div class="w"><h1>전후 비교</h1><p class="lead">사진을 좌우로 밀어서 비교해 보세요. 예시 속 인물은 모두 AI로 만든 가상 인물이에요.</p></div></section><section class="w" style="padding-top:26px;padding-bottom:110px"><ul class="exg">{li}</ul></section><section class="sec mist"><div class="w"><div class="sh"><h2>사진 한 장으로 받는 열 장</h2><p class="lead">같은 사람을 옷과 배경, 표정을 바꿔 만들어요. {P["name"]}을 고르면 이렇게 받아요.</p></div><div class="art" style="font-size:inherit"><div class="pics">{st('gw','w24')}</div><div class="pics" style="margin-top:34px">{st('gm','m26')}</div></div></div></section>''' + final('내 사진은<br>어떻게 바뀔까요?', '앨범에 있는 사진 한 장이면 시작할 수 있어요.'), og='set', ld=[ORG, WEB, crumbs(bc), {'@type': 'ImageGallery', 'name': '증명사진 전후 비교 예시', 'url': SITE + '/examples/', 'inLanguage': 'ko-KR'}])
    import tools, guides, policy
    tools.build(add); guides.build(add); policy.build(add)
