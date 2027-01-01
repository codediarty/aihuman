# 아임웹(성균관컨설팅) 상품 자료 만들기: python3 _src/imweb.py -> _src/imweb.json  (상품명, 요약, 상세 설명, SEO, 결제 완료 연결 코드)
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from core import *
INK, INK2, MUTE, BLUE, MIST = '#0A1330', '#38435E', '#66718C', '#1560FF', '#F4F7FB'
F = "font-family:'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif;"
def h(t): return f'<h3 style="margin:44px 0 14px;font-size:23px;line-height:1.45;font-weight:800;color:{INK};letter-spacing:-.03em;">{t}</h3>'
def one(k):
    p = PACKS[k]; n, pr = p['n'], won(p['price']); F_ = p.get('fast'); T_ = p.get('t'); u = SITE + '/make/' + (f'?when={k}' if F_ else '')
    by = f'{T_} 안에' if F_ else f'늦어도 {HOURS}시간 안에'
    steps = [('사진 올리기', f'<a href="{u}" style="color:{BLUE};font-weight:700;">오늘증명(aihuman.ai.kr)</a>에서 얼굴이 보이는 휴대폰 사진을 올리고 옷과 배경, 보정 단계를 골라요. 사진은 5장까지 올릴 수 있어요.'), ('결제하기', '이 화면에서 결제하면 자동으로 오늘증명으로 돌아가 접수가 끝나요.'), ('이메일로 받기', f'결제가 확인된 {"때부터" if F_ else "뒤"} {by} 가장 자연스럽게 나온 1장을 주문서에 적은 이메일로 보내 드려요.')]
    st = ''.join(f'<li style="margin:0 0 10px;padding:16px 20px;background:{MIST};border-radius:14px;list-style:none;"><b style="display:block;font-size:17px;color:{INK};">{i+1}. {a}</b><span style="font-size:16px;line-height:1.7;color:{INK2};">{b}</span></li>' for i, (a, b) in enumerate(steps))
    notes = ([('빠른 완성', f'결제가 확인된 때부터 {T_} 안에 보내 드리는 상품이에요. {T_}을 넘기면 급행 요금 {fee(k)}을 돌려드리고 사진은 그대로 보내 드려요. 가상계좌는 입금이 확인된 때부터 세요. 빠른 완성은 {DAYT} 받아요. 급하지 않다면 <a href="{SITE}/make/" style="color:{INK2};">{PRICE} 상품</a>으로도 같은 사진을 받을 수 있어요.')] if F_ else []) + [('받는 사진', '세로 3:4 비율의 JPG 파일 1장. 고른 옷과 배경, 보정으로 만든 사진 가운데 가장 닮고 자연스러운 한 장을 사람이 골라 보내 드려요. 다른 옷이나 배경도 필요하면 따로 주문해 주세요.'),
             ('고를 수 있는 것', '옷은 검정 정장, 남색 정장, 회색 재킷, 흰 셔츠, 하늘색 셔츠, 니트, 입은 옷 그대로 가운데 하나. 배경은 흰색, 하늘색, 회색, 크림, 연분홍 가운데 하나. 보정은 1단계 자연스럽게(본래의 모습 최대한 유지), 2단계 깔끔하게(피부와 얼굴 윤곽을 자연스럽게 보정), 3단계 화사하게(이목구비와 얼굴형까지 적극적으로 보정) 가운데 하나예요. 무엇을 골라도 가격은 같아요.'),
             ('다시 만들기', '얼굴이 고른 보정 단계보다 더 다르게 보이면 받은 날부터 7일 안에 받은 메일에 답장으로 알려 주세요. 1번 다시 만들어 드려요.'),
             ('환불', f'제작을 시작하기 전에는 전액, 시작한 뒤 받기 전에는 결제 금액의 50%를 돌려드려요. 고객 사진으로 하나씩 만드는 용역이라 결과물을 받은 뒤에는 환불되지 않아요(<a href="{SITE}/refund/" style="color:{INK2};">환불 정책</a>).'),
             ('쓸 수 없는 곳', '여권, 주민등록증, 운전면허증처럼 신분을 확인하는 사진에는 쓸 수 없어요. 채용공고에 AI 사진 제한이 있는지도 확인해 주세요.'),
             ('AI 사용 안내', '결과물은 생성형 AI로 만들고 사람이 확인한 이미지예요. 예시는 고객 사진이 아니라 사용 허락을 받은 모델 사진으로 만들었어요.'),
             ('사진 보호', f'보내 주신 사진은 제작에만 쓰고 결과물을 보낸 뒤 7일이 지나면 지워요. 광고나 예시, AI 학습에 쓰지 않아요(<a href="{SITE}/privacy/" style="color:{INK2};">개인정보처리방침</a>).')]
    nt = ''.join(f'<li style="margin:0 0 11px;"><b style="color:{INK};">{a}</b> {b}</li>' for a, b in notes)
    body = (f'<div style="max-width:780px;margin:0 auto;padding:8px 4px 30px;{F}font-size:16px;line-height:1.75;color:{INK2};word-break:keep-all;">'
        f'<img src="{SITE}/assets/shop/{k}.jpg?v={VERI}" alt="오늘증명 증명사진 {n}장{', ' + F_ if F_ else ''}" style="display:block;width:100%;max-width:640px;height:auto;margin:0 auto 34px;border-radius:18px;">'
        f'<h2 style="margin:0 0 12px;font-size:29px;line-height:1.38;font-weight:800;color:{INK};letter-spacing:-.035em;">가장 자연스러운 증명사진, 폰 사진 한 장이면 돼요</h2>'
        f'<p style="margin:0 0 10px;">옷과 배경, 보정 단계를 고른 그대로 만든 증명사진 <b style="color:{INK};">1장</b>을 {f'결제하고 {T_} 안에 ' if F_ else ''}이메일로 받는 상품이에요. 이력서, 사원증, 학생증, 프로필에 쓸 수 있어요.</p>'
        f'<p style="margin:18px 0 0;padding:16px 20px;border:1px solid #CBD4E3;border-radius:14px;">아직 사진을 올리지 않았다면 <a href="{u}" style="color:{BLUE};font-weight:700;">오늘증명에서 사진부터 올려 주세요</a>. 결제를 먼저 했다면 <a href="{SITE}/order/" style="color:{BLUE};font-weight:700;">접수 화면</a>에서 주문번호와 함께 사진을 보내면 돼요.</p>'
        + h('이렇게 진행돼요') + f'<ol style="margin:0;padding:0;">{st}</ol>' + h('꼭 확인해 주세요') + f'<ul style="margin:0;padding-left:20px;font-size:16px;">{nt}</ul><p style="margin:26px 0 0;font-size:14px;color:{MUTE};">문의 {CONTACT}</p></div>')
    return dict(name='[오늘증명] AI 티 안 나는 증명사진 1장' + (f' ({F_})' if F_ else ''), price=p['price'], summary=f'오늘증명 | 1장 {pr} | 가장 자연스러운 한 장을 사람이 골라요 | 옷, 배경, 보정 3단계 선택 | 결제 후 {by} 이메일로 | ' + (f'{T_}을 넘기면 급행 요금 환불' if F_ else '닮지 않으면 다시 제작'),
        seo_title=(f'증명사진 {F_} {pr} | 오늘증명' if F_ else f'증명사진 1장 {pr}, AI 티 안 나게 | 오늘증명'), seo_desc=f'휴대폰 사진으로 만든 가장 자연스러운 증명사진 {n}장. 옷과 배경, 보정 3단계를 고르면 사람이 한 장을 골라 {by} 보내 드려요.', seo_key='오늘증명, AI 증명사진, 증명사진, 취업사진, 이력서 사진, 증명사진 정장 합성', html=body)
VERI = '0101a'
RET = '''<script>
/* 오늘증명(aihuman.ai.kr): 오늘증명 상품을 결제하면 결제 완료 화면에서 오늘증명 접수 화면(/order/)으로 돌려보낸다. 다른 상품 결제에는 아무 일도 하지 않는다. 2026.12.30 추가 */
(function () {
  var MAP = __MAP__, KEY = 'aihuman_pay', SITE = 'https://aihuman.ai.kr';
  function q(k) { try { return new URLSearchParams(location.search).get(k) || ''; } catch (e) { return ''; } }
  function read() { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function start() {
    var path = location.pathname;
    if (path.indexOf('/shop_payment_complete') === 0) {
      var o = read(), code = q('order_code'), no = q('order_no');
      if (!o || Date.now() - o.t > 6 * 3600 * 1000) return;
      if (!((code && o.code === code) || (!code && no && o.no === no))) return;
      try { sessionStorage.removeItem(KEY); } catch (e) {}
      var oc = code || o.code || '', url = SITE + '/order/?no=' + encodeURIComponent(no || o.no || '') + '&p=' + o.p + (oc ? '&c=' + encodeURIComponent(oc) : '') + '&from=pay', waited = 0;
      var t = setInterval(function () {
        waited += 300;
        var txt = document.body ? document.body.innerText : '', ready = /주문번호|결제 ?금액|결제 ?완료|주문 ?완료/.test(txt);
        if (!ready && waited < 6000) return;
        clearInterval(t);
        var deposit = /가상계좌|입금 ?계좌|입금 ?기한|무통장/.test(txt), bar = document.createElement('div');
        bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:center;padding:16px 20px calc(16px + env(safe-area-inset-bottom));background:#0A1330;color:#fff;font:600 15px/1.5 Pretendard,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;box-shadow:0 -10px 30px rgba(10,19,48,.3)';
        bar.innerHTML = '<span>' + (deposit ? '입금 계좌를 확인한 뒤 눌러 주세요. 올려 둔 사진이 접수되고, 입금이 확인되면 바로 제작을 시작해요.' : '결제가 끝났어요. 올려 둔 사진을 접수하고 있어요.') + '</span><a href="' + url + '" style="padding:10px 18px;border-radius:10px;background:#1560FF;color:#fff;font-weight:800;text-decoration:none">사진 접수하기</a>';
        document.body.appendChild(bar);
        if (!deposit) setTimeout(function () { location.replace(url); }, 1200);
      }, 300);
      return;
    }
    if (path.indexOf('/shop_payment') === 0) {
      var tries = 0, timer = setInterval(function () {
        var links = document.querySelectorAll('a[href*="shop_view"]'), p = '';
        for (var i = 0; i < links.length; i++) { var m = (links[i].getAttribute('href') || '').match(/idx=(\\d+)/); if (m && MAP[m[1]]) { p = MAP[m[1]]; break; } }
        if (p) { clearInterval(timer); try { sessionStorage.setItem(KEY, JSON.stringify({ p: p, code: q('order_code'), no: q('order_no'), t: Date.now() })); } catch (e) {} }
        else if (++tries > 40) clearInterval(timer);
      }, 250);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
</script>'''
if __name__ == '__main__':
    pid = json.load(open(HERE + '/products.json')); d = {k: one(k) for k in PACKS}
    d['return'] = RET.replace('__MAP__', json.dumps({pid[k]: f"ah-{PACKS[k]['price']}" for k in PACKS if pid.get(k)}))
    json.dump(d, open(HERE + '/imweb.json', 'w'), ensure_ascii=False, indent=1); print({k: len(v['html']) if isinstance(v, dict) else len(v) for k, v in d.items()})
