# 맡기기 화면(/make/): 한 화면에 하나씩 묻고, 답할 때마다 눈앞의 증명사진이 바뀐다.
# 단계: when 언제 > hi 받는 때 > use 쓸 곳 > who 예시 모델 > outfit 옷 > bg 배경 > skin 보정 > photo 내 사진 > sum 접수증과 결제
# 움직임은 js/make.js, 모양은 css/ob.css
from core import *
from home import PEOPLE, ORDER, ALT, NEW, MODEL, AVOID, _V

BGS = [('white', '흰색', '#FFFFFF'), ('sky', '하늘색', '#BBD7F0'), ('gray', '회색', '#C9CFD9'), ('cream', '크림', '#EADFCE'), ('pink', '연분홍', '#F1D3D5')]
WHO = {'w': 'p05', 'm': 'p01'}      # 옷과 배경을 입혀 보는 예시 모델. cut-w?, cut-m? 사진이 이 두 사람이고 얼굴 자리도 같다
# 지금 찍기 안내에 쓰는 선 그림: 창문 빛, 눈높이와 거리, 담을 범위
_L = lambda d: f'<svg viewBox="0 0 88 88" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
SHOOT = [(_L('<rect x="11" y="18" width="24" height="34" rx="2.500"/><path d="M23 18v34M11 35h24" opacity=".55"/><path d="M42 27l7 3M42 38h8M42 49l7-3" opacity=".55"/><path d="M66 24c6.500 0 10.500 4.700 10.500 11.500S72 49 66 49s-10.500-6.700-10.500-13.500S59.500 24 66 24z"/><path d="M45 74c2-10 9-14 17-15.500V49M87 74c-2-10-9-14-17-15.500V49"/>'), '창문을 바라보고 서요', '천장 조명만 켜면 눈 밑이 어두워져요.'),
         (_L('<rect x="8" y="22" width="15" height="28" rx="3"/><path d="M14 45h3" opacity=".7"/><path d="M29 35.500h21" stroke-dasharray="1.500 6"/><path d="M65 22c6.500 0 10.500 4.700 10.500 11.500S71 47 65 47s-10.500-6.700-10.500-13.500S58.500 22 65 22z"/><path d="M44 74c2-10 9-15 17-16.500V47M86 74c-2-10-9-15-17-16.500V47"/><path d="M15.500 54c1 9 12 15 30 13" opacity=".55"/>'), '팔을 쭉 뻗어 눈높이에서 찍어요', '가까이 찍으면 코가 커 보여요.'),
         (_L('<path d="M12 22V12h10M66 12h10v10M12 66v10h10M66 76h10V66"/><path d="M44 21c7.500 0 12 5.500 12 13.200S51 50 44 50s-12-8-12-15.800S36.500 21 44 21z"/><path d="M21 71c1.500-9 9-13 18-14.500V49M67 71c-1.500-9-9-13-18-14.500V49"/>'), '머리끝부터 어깨까지 담아요', '정면을 보고, 필터는 꺼 주세요.')]
CHIPS = ('점은 지우지 말아 주세요', '안경 반사를 없애 주세요', '잔머리를 정리해 주세요', '넥타이는 빼 주세요', '살짝 웃는 표정으로', '이마가 보이게')

def q(name, h, p, c, cls=''):
    t = 'h1' if name == 'when' else 'h2'
    return f'''<section class="q{" on" if name == "when" else ""}{" " + cls if cls else ""}" data-q="{name}"><div class="qt"><{t} tabindex="-1">{h}</{t}>{f'<p>{p}</p>' if p else ''}</div><div class="qc">{c}</div></section>'''

def make():
    ra = lambda n, v, h, c=False, k='': f'<label{k}><input type="radio" name="{n}" value="{v}"{" checked" if c else ""}><span>{h}</span></label>'
    # 1 언제
    when = '<div class="t3" role="radiogroup" aria-label="필요한 때">' + ''.join(ra('when', v, f'<b>{n}<small>{u}</small></b><strong>{won(PACKS.get(v, PACKS["one"])["price"])}</strong><em data-w="{v}">안에</em>') for v, n, u in (('m10', '10', '분'), ('h1', '1', '시간'), ('d1', '하루', ''))) + '</div><p class="qn" id="whN">약속한 시간을 넘기면 급행 요금을 돌려드려요.</p>'      # 몇 시까지인지는 make.js 가 지금 시각으로 채운다
    # 2 받는 때
    exs = ''.join(f'<li><div class="ba2">{img(p + "-bm", PEOPLE[p][1] + ", 만들기 전", 480, 640)}{img(p + "-am", PEOPLE[p][1] + "으로 만든 증명사진", 480, 640)}</div><b>{PEOPLE[p][1]}</b></li>' for p in NEW)
    hi = f'<p class="ex-h">이런 사진이 이렇게 바뀌어요</p><ul class="exs">{exs}</ul><p class="qn">{MODEL}</p>'
    # 3 쓸 곳
    ph = lambda n: f'<img src="/assets/p/{n}.webp" alt="" width="180" height="240">'
    mock = {
        'resume': f'<i class="mm"><i class="m-r">{ph("p05-as")}<u></u><u></u><u></u><u></u><u></u></i></i>',
        'badge': f'<i class="mm"><i class="m-b">{ph("p01-as")}<u></u><u></u></i></i>',
        'profile': f'<i class="mm"><i class="m-p">{ph("p03-as")}<u></u><u></u></i></i>',
        'id': '<i class="mm"><i class="m-i"><u></u><u></u></i></i>',
    }
    use = '<div class="ug" role="radiogroup" aria-label="쓸 곳">' + ''.join(ra('use', v, mock[v] + f'<b>{t}</b>') for v, t in (('resume', '이력서, 입사지원'), ('badge', '사원증, 학생증'), ('profile', '프로필, 명함'), ('id', '여권, 신분증'))) + ra('use', 'etc', '다른 곳에 쓸 거예요', k=' class="wd"') + '</div>'
    # 4 예시 모델
    who = '<div class="wg" role="radiogroup" aria-label="예시 모델">' + ''.join(ra('who', g, f'<img src="/assets/p/{WHO[g]}-b.webp" alt="{t} 모델의 평소 사진" width="720" height="960"><b>{t}</b>') for g, t in (('w', '여성'), ('m', '남성'))) + f'</div><p class="qn">{MODEL}</p>'
    # 5 옷
    o = ''.join(ra('outfit', v, f'<img src="/assets/p/o-w{k}.webp" data-k="{k}" alt="" width="255" height="340"><b>{t}</b>', i == 0) for i, (v, k, t) in enumerate(OUTFITS))
    o += ra('outfit', 'keep', f'<img src="/assets/p/{WHO["w"]}-bs.webp" data-k="keep" alt="" width="180" height="240"><b>입은 옷 그대로</b>') + ra('outfit', 'any', f'<i class="ic">{icon("hang", 34, 1.7)}</i><b>알아서</b>')
    outfit = f'<div class="strip" id="sO" role="radiogroup" aria-label="옷">{o}</div>'
    # 6 배경
    bg = '<div class="bgc5" role="radiogroup" aria-label="배경색">' + ''.join(ra('bg', v, f'<i style="--c:{c}"></i>{t}', i == 0) for i, (v, t, c) in enumerate(BGS)) + ra('bg', 'any', '어울리는 색으로 골라 주세요', k=' class="wd"') + '</div>'
    # 7 보정
    skin = '<div class="lv3" role="radiogroup" aria-label="보정 단계">' + ''.join(ra('skin', v, f'<small>{n}단계</small><b>{t}</b>', n == '1') for v, n, t, d in LEVELS) + f'</div><p class="qn" id="skN" data-d=\'{json.dumps({v: d for v, n, t, d in LEVELS}, ensure_ascii=False)}\' aria-live="polite"></p>'
    # 8 내 사진
    th = lambda s, t, w, h_, i: f'<li><div>{img(s, "", w, h_)}<i>{icon(i, 15, 3.6)}</i></div><span>{t}</span></li>'
    row_ = lambda t, L, c='': f'<div class="okh"><p class="ex-h">{t}</p><button type="button" class="nx" data-nx aria-label="{t}, 더 보기">{icon("back", 20, 2.6)}</button></div><ul class="okr{c}">{L}</ul>'
    guide = row_('이런 사진도 괜찮아요', ''.join(th(p + '-ns', _V[p]['ok'][0], 180, 240, 'check') for p in [k for k in NEW if _V[k].get('ok')][:8])) + row_('이런 사진은 피해 주세요', ''.join(th(f'x-{k}-s', t, 192, 256, 'x') for k, t, d in AVOID), ' no')
    photo = f'''<ul class="chk" id="chk" aria-live="polite" hidden></ul><ul class="ths2" id="ths" hidden></ul><button type="button" class="gdb" id="gdB" aria-controls="okW" aria-expanded="false" hidden>좋은 사진과 피할 사진 보기</button>
<div id="okW"><p class="sr">정면을 본 사진 한 장은 꼭 필요해요. 남이 찍어 준 사진이나 다른 날 찍은 사진을 더하면 더 닮게 만들 수 있어요.</p><button type="button" class="hlp cam" id="shB">{icon('cam', 26, 2)}<span><b>마땅한 사진이 없나요?</b>찍는 법을 보고 지금 찍기</span>{icon('back', 20, 2.4)}</button><button type="button" class="hlp mob" id="qrB">{icon('phone', 26, 2)}<span><b>사진이 휴대폰에 있나요?</b>QR 코드로 휴대폰에서 이어서 하기</span>{icon('back', 20, 2.4)}</button>{guide}<p class="qn"><a href="/guide/pick-photo/" target="_blank" rel="noopener">사진 고르는 법 자세히 보기</a></p></div><input type="file" id="upI" accept="image/*,.heic,.heif" multiple hidden><input type="file" id="upC" accept="image/*" capture="user" hidden>
<p class="lockl">{icon('lock', 20, 2.2)}<span>올린 사진은 증명사진을 만드는 데만 쓰고, 보내 드린 뒤 7일이 지나면 지워요. 광고나 AI 학습에 쓰지 않아요. <a href="/privacy/" target="_blank" rel="noopener">자세히 보기</a></span></p>'''
    # 9 접수증
    row = lambda k, t, i: f'<button type="button" data-ed="{k}"><span>{t}</span><b id="{i}"></b><i>고치기</i></button>'
    summ = f'''<div class="rcp"><div class="rc-h"><b>증명사진 접수증</b><span>결제하면 접수돼요</span></div>{row('when', '필요한 때', 'rW')}{row('photo', '사진', 'rF')}{row('use', '쓸 곳', 'rU')}{row('outfit', '옷', 'rO')}{row('bg', '배경', 'rG')}{row('skin', '보정', 'rK')}<div class="rc-r"><span>받는 때</span><b id="rD"></b></div><div class="rc-r"><span>받는 방법</span><b>이메일로 JPG 1장</b></div><div class="rc-r" id="rX" hidden><span>가격</span><b></b></div><div class="rc-t"><span>합계</span><b id="rP">{PRICE}</b></div></div>
<details class="rq" id="rq"><summary>요청사항 적기</summary><textarea class="tx" id="req" maxlength="1000" aria-label="요청사항" placeholder="예) 넥타이는 빼 주세요. 왼쪽 볼의 점은 그대로 두세요."></textarea><div class="chips">{''.join(f'<button type="button" data-chip="{c}">{c}</button>' for c in CHIPS)}</div></details>
<label class="agr"><input type="checkbox" id="agr"><span>제 사진이거나 사용을 허락받은 사진이에요. 제작을 위해 사진을 처리하고 국외의 접수 서버와 생성형 AI 서비스로 보내는 데 동의해요. <a class="lk" href="/privacy/" target="_blank" rel="noopener">자세히 보기</a></span></label><p class="err" id="mkE" role="alert" hidden></p>
<ul class="prm"><li id="prF" hidden>{icon('check', 20, 2.6)}<span></span></li><li>{icon('check', 20, 2.6)}보내기 전에 사람이 원본과 대 보고 확인해요</li><li>{icon('check', 20, 2.6)}닮지 않으면 다시 만들어 드려요</li><li>{icon('check', 20, 2.6)}만들기 전에 취소하면 전액 돌려드려요</li></ul>
<p class="qn">결제는 저희 스토어(성균관컨설팅, skkc.co.kr) 화면에서 하고, 완성 사진은 주문서에 적은 이메일로 보내요. 결제하지 않으면 올린 사진은 7일 안에 지워요. <a href="/terms/" target="_blank" rel="noopener">이용약관</a>, <a href="/refund/" target="_blank" rel="noopener">환불 정책</a></p>'''

    loop = [[p, ALT[p] if ALT[p] and i % 2 else p + '-am'] for i, p in enumerate(ORDER)]
    slip = '<li class="nd" id="spN" hidden><span>늦어도</span><b></b></li>' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ('쓸 곳', '옷', '배경', '보정', '사진'))
    stage = f'''<i class="fl" id="fl"></i><div class="ob-s" id="st" aria-hidden="true">
<div class="cd" id="cd"><div class="pv" id="pv"><i class="bk"></i></div><div class="fb" id="fb"></div><em class="dm a">3cm</em><em class="dm b">4cm</em></div>
<div class="slip" id="slip"><div class="rc-h"><b>증명사진 접수증</b><span>쓰는 중</span></div><div class="sp-d"><span id="spL">받는 때</span><b id="spD"></b><strong id="spT"></strong></div><ul>{slip}</ul></div>
<div class="pr2" id="pr2"><figure class="me"><div id="prM"></div><figcaption>내 사진</figcaption></figure><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">{core_path('arrow')}</svg><figure class="go"><div class="pv" id="prV"><i class="bk"></i></div><figcaption>고른 옷과 배경 (예시 모델)</figcaption></figure></div>
<div class="s3" id="s3"><button type="button" class="s3-a" tabindex="-1"><svg viewBox="0 0 96 100" fill="none" aria-hidden="true"><path d="M48 20c12.500 0 19.500 8.300 19.500 20.500 0 9.500-3.700 17.300-9 21.600v5.400c12.800 2.500 24 9.300 26.500 24.500.5 3-1.300 5-4 5H15c-2.700 0-4.500-2-4-5 2.500-15.200 13.700-22 26.500-24.500v-5.400c-5.300-4.300-9-12.100-9-21.600C28.500 28.300 35.500 20 48 20z" fill="#A9C5FF"/><path d="M19 21V9h12M65 9h12v12M19 60v12h12M65 72h12V60" stroke="#1560FF" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></svg><b>정면 사진</b><span>한 장이면 돼요</span></button><button type="button" class="s3-b" tabindex="-1"><i>{icon('plus', 20, 2.8)}</i><b>남이 찍어 준 사진</b><span>셀카보다 얼굴형이 정확해요</span></button><button type="button" class="s3-b" tabindex="-1"><i>{icon('plus', 20, 2.8)}</i><b>다른 날 찍은 사진</b><span>피부색을 맞추기 쉬워요</span></button></div>
<p class="cap" id="cap"></p></div>'''
    P = json.dumps({'loop': loop, 'who': WHO, 'name': {p: PEOPLE[p][1] for p in ORDER}}, ensure_ascii=False, separators=(',', ':'))
    early = "<script>(function(){try{var s=history.state;if(s&&s.q&&s.q!=='when'||location.search||sessionStorage.getItem('ah:up')||localStorage.getItem('ah:ob')){var c=document.documentElement.classList;c.add('wait');setTimeout(function(){c.remove('wait')},1800)}}catch(e){}})()</script>"      # 하다 만 자리로 바로 갈 사람에게 첫 질문이 번쩍이지 않게
    return early + f'''<form class="ob" id="mk" data-q="when" novalidate><div class="ob-h"><button type="button" class="ob-b" id="obB" aria-label="이전 질문으로" hidden>{icon('back', 26, 2.3)}</button><a class="logo" href="/" aria-label="오늘증명 처음 화면"><img src="/assets/img/logo-today.png" width="446" height="120" alt="오늘증명"></a><div class="ob-p" id="obP" role="progressbar" aria-label="진행 정도" aria-valuemin="1" aria-valuemax="9" aria-valuenow="1">{'<i></i>' * 9}</div><a class="ob-x" href="/" aria-label="그만두고 처음 화면으로">{icon('x', 24, 2.2)}</a></div>
<div class="ob-g">{stage}
{q('when', '증명사진,<br>언제까지 필요하세요?', '', when)}
{q('hi', '<em id="hiE"></em><span id="hiT"></span>', '<span id="hiP"></span>', hi)}
{q('use', '어디에 쓸 사진인가요?', '쓰는 곳에 맞는 표정과 구도로 만들어요.', use)}
{q('who', '누구에게 입혀 볼까요?', '모델을 누르면 평소 사진이 증명사진으로 바뀌어요. 내 사진은 마지막에 올려요.', who)}
{q('outfit', '어떤 옷이 좋으세요?', '<span id="ofP">옆으로 넘기면서 골라 보세요.</span>', outfit)}
{q('bg', '배경은 어떤 색이 좋으세요?', '정해진 색이 없다면 흰색이나 하늘색이 무난해요.', bg)}
{q('skin', '보정은 어디까지 할까요?', '', skin)}
{q('photo', '<span id="phT">이제 내 사진만 올려 주세요</span>', '<span id="phP">셀카도 괜찮아요. 두세 장이면 더 닮아요.</span>', photo)}
{q('sum', '이대로 만들어 드릴게요', '고치고 싶은 칸을 누르면 돌아가서 바꿀 수 있어요.', summ)}
<div class="ob-f" id="obF"><button type="button" class="btn btn-b xl full" id="go">다음</button><button type="button" class="ob-l" id="alt"></button></div></div>
<p class="sr" id="obS" aria-live="polite"></p></form>
<dialog class="sh-d" id="dId" aria-labelledby="dIdT"><div><h2 id="dIdT">여권과 신분증에는<br>쓸 수 없어요</h2><p>여권, 주민등록증, 운전면허증처럼 신분을 확인하는 사진은 AI로 만들거나 고치면 접수되지 않아요. 직접 찍은 사진을 규격에 맞게 자르는 일은 무료로 도와드려요.</p><div class="sh-g"><a class="btn btn-l" href="/passport/">여권 사진 맞추기</a><a class="btn btn-l" href="/resident-id/">주민등록증 사진 맞추기</a><a class="btn btn-l" href="/driver-license/">운전면허 사진 맞추기</a></div><button type="button" class="btn btn-b full" data-x>다른 곳에 쓸 사진 만들기</button></div></dialog>
<dialog class="sh-d" id="dSh" aria-labelledby="dShT"><div><h2 id="dShT">지금 찍는다면<br>세 가지만 지켜 주세요</h2><ol class="sht">{''.join(f'<li>{s}<div><b>{t}</b><span>{d}</span></div></li>' for s, t, d in SHOOT)}</ol><button type="button" class="btn btn-b xl full" id="shG">카메라 열기</button><button type="button" class="ob-l" id="shA">앨범에서 고를게요</button></div></dialog>
<dialog class="sh-d" id="dQr" aria-labelledby="dQrT"><div><h2 id="dQrT">휴대폰에서<br>이어서 할 수 있어요</h2><p>휴대폰 카메라로 아래 코드를 비춰 주세요. 지금까지 고른 그대로 사진 올리는 화면이 열려요.</p><div class="qrc" id="qrC" role="img" aria-label="휴대폰에서 이어서 하는 QR 코드"></div><button type="button" class="ob-l" data-x>이 컴퓨터에서 올릴게요</button></div></dialog>
<dialog class="sh-d" id="dAg" aria-labelledby="dAgT"><div><h2 id="dAgT">사진을 맡기기 전에<br>확인해 주세요</h2><p>제 사진이거나 사용을 허락받은 사진이에요. 제작을 위해 사진을 처리하고 국외의 접수 서버와 생성형 AI 서비스로 보내는 데 동의해요. <a class="lk" href="/privacy/" target="_blank" rel="noopener">자세히 보기</a></p><button type="button" class="btn btn-b xl full" id="agY">동의하고 결제하기</button><button type="button" class="ob-l" data-x>돌아가기</button></div></dialog>
<div class="veil" id="veil" role="status" hidden><div><h2 id="veilT">사진을 보내고 있어요</h2><p id="veilS"></p><div class="bar"><i id="veilB"></i></div></div></div>
<noscript><div class="w nar" style="padding:40px 20px"><p class="lead">이 화면은 자바스크립트를 켜야 쓸 수 있어요. {CONTACT}로 사진을 보내 주시면 안내해 드려요.</p></div></noscript>
<script type="application/json" id="obD">{P}</script>'''

def core_path(n):
    import core
    return core._I[n]
