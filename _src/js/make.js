/* 오늘증명 맡기기 화면(/make/): 한 화면에 하나씩 묻고, 답할 때마다 눈앞의 증명사진이 바뀐다. 끝에 사진을 올리고 접수증을 확인한 뒤 결제(아임웹)한다.
   결제를 누르는 순간 사진과 내용이 접수 서버로 가고(운영자 메일), 같은 내용을 브라우저에도 맡겨 두었다가 결제 뒤 /order/ 에서 주문번호와 묶는다. */
(function () {
  'use strict';
  var form = document.getElementById('mk'); if (!form || !window.AH) return;
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var D = JSON.parse($('#obD').textContent), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wide = matchMedia('(min-width:1000px)'), DAY = 864e5;
  var ALL = ['when', 'hi', 'use', 'who', 'outfit', 'bg', 'skin', 'photo', 'sum'], AUTO = { when: 1, use: 1, who: 1 }, flow = ALL.slice(), cur = '', edit = '', depth = 0, came = false;
  var files = [], busy = 0, seq = 0, sent = '', at = 0, T = 0;
  var st = $('#st'), cd = $('#cd'), pv = $('#pv'), fb = $('#fb'), fl = $('#fl'), go = $('#go'), alt = $('#alt'), cap = $('#cap'), input = $('#upI'), errB = $('#mkE'), req = $('#req'), agr = $('#agr'), strip = $('#sO');
  var BG = { white: ['#FFFFFF', '#EDF2FA'], sky: ['#BBD7F0', '#DCEAF8'], gray: ['#C9CFD9', '#E3E7EE'], cream: ['#EADFCE', '#F5EEE3'], pink: ['#F1D3D5', '#FAE9EA'], any: ['#FFFFFF', '#EDF2FA'] };
  var USE = { resume: '이력서, 입사지원', badge: '사원증, 학생증', profile: '프로필, 명함', etc: '다른 곳' };
  var val = function (n) { var r = $('input[name=' + n + ']:checked', form); return r ? r.value : ''; };
  var set = function (n, v) { var r = /^\w+$/.test(v || '') && $('input[name=' + n + '][value=' + v + ']', form); if (r) r.checked = true; return !!r; };
  var later = function (ms, fn) { var t = T; setTimeout(function again() { if (t !== T) return; if (document.hidden) return setTimeout(again, 300); fn(); }, ms); };
  pv.appendChild(fb);

  /* ---- 날짜 ---- */
  var WD = '일월화수목금토', kst = function (ms) { return new Date(ms + 9 * 36e5); }, md = function (d) { return (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일'; };
  function clock(t) { var H = t.getUTCHours(), m = t.getUTCMinutes(); return (H === 0 ? '0시' : H === 12 ? '낮 12시' : (H < 12 ? '오전 ' : '오후 ') + H % 12 + '시') + (m ? ' ' + m + '분' : ''); }
  function after(min, step) { return kst(Math.ceil((Date.now() + min * 6e4) / (step * 6e4)) * step * 6e4); }      // 지금부터 min 분 뒤를 step 분 단위로 올림
  function due() { var t = after(AH.hours * 60, 10); return [md(t) + ' ' + WD.charAt(t.getUTCDay()) + '요일', clock(t)]; }
  /* 필요한 때: 낮에는 10분, 1시간(급행 요금이 붙는 상품), 하루. 밤(23시~8시)에는 빠른 완성을 받지 않고 아침까지, 점심까지, 하루를 기본 가격으로 묻는다.
     10분과 1시간은 결제가 확인된 때부터 지키는 약속이고, 넘기면 급행 요금을 돌려준다. 아침, 점심은 서두르는 목표라 약속은 AH.hours 시간이다 */
  var WHEN = { m10: ['10분 완성', 10, 5], h1: ['1시간 완성', 60, 10], am: ['아침까지', 0, 10], noon: ['점심까지', 0, 12], d1: ['하루 안에', 1440, 10] };
  function night() { var h = kst(Date.now()).getUTCHours(); return h < AH.day[0] || h >= AH.day[1]; }
  function dusk() {      // 세 칸을 밤 모양으로. 이미 10분이나 1시간을 골랐다면 아침, 점심으로 바뀐다
    if ($('.t3').classList.contains('ni')) return false;
    [['m10', 'am', '아침'], ['h1', 'noon', '점심']].forEach(function (x) { var r = $('input[name=when][value=' + x[0] + ']', form), s = r.nextElementSibling; r.value = x[1]; $('b', s).textContent = x[2]; $('em', s).dataset.w = x[1]; $('strong', s).textContent = AH.won(AH.packs.one.price); });
    $('.t3').classList.add('ni'); $('#whN').textContent = '가입 없이 1분이면 맡길 수 있어요.'; return true;
  }
  if (night()) dusk();
  function pid() { var v = val('when'); return AH.packs[v] && AH.packs[v].idx ? v : 'one'; }      // 고른 때에 맞는 상품
  function pack() { return AH.packs[pid()]; }
  function fee() { return pid() === 'one' ? '' : AH.won(pack().price - AH.packs.one.price); }      // 급행 요금
  function soon(v) {
    v = v || val('when'); var w = WHEN[v], n = kst(Date.now()), t; if (!w || v === 'd1') return null;
    if (w[1]) t = after(w[1], w[2]); else { t = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), w[2])); if (t <= n) t = new Date(+t + DAY); }      // 다음 오전 10시, 다음 낮 12시
    return [t.getUTCDate() === n.getUTCDate() ? '오늘' : '내일', clock(t)];
  }
  function tick() { $$('.t3 em').forEach(function (e) { var s = soon(e.dataset.w); e.textContent = s ? s[1] + '쯤' : '내일 이 시간'; }); }
  tick(); setInterval(function () { if (cur === 'when') tick(); }, 20000);

  /* ---- 미리보기 ---- */
  var ready = function (im) { return im.complete && im.naturalWidth ? Promise.resolve(im) : new Promise(function (r) { im.addEventListener('load', function () { r(im); }); im.addEventListener('error', function () { r(im); }); }); };
  function layer(k, src) { var im = $('img[data-k="' + k + '"]', pv); if (!im) { im = new Image(); im.alt = ''; im.dataset.k = k; im.src = '/assets/p/' + (src || k) + '.webp'; pv.appendChild(im); } return im; }
  function up(k, src, fn) { var im = layer(k, src); pv.dataset.now = k; ready(im).then(function () { if (pv.dataset.now !== k) return; $$('img[data-k]', pv).forEach(function (x) { x.classList.toggle('on', x === im); }); if (fn) fn(im); }); return im; }
  function say(t) { if (t) cap.textContent = t; cap.classList.toggle('on', !!t); }
  function paper(c) { form.style.setProperty('--s', c); }
  function cutId(n) { var o = val('outfit'), lv = n || AH.levels[val('skin')] || '1'; return (val('who') || 'w') + (o === 'keep' ? 's' : AH.cuts[o] || 'b') + (lv > 1 ? lv : ''); }
  function dress() {
    var g = val('who') || 'w', keep = val('outfit') === 'keep', p = D.who[g], raw = keep && cur === 'outfit';
    form.style.setProperty('--b', BG[val('bg') || 'white'][0]); cd.classList.toggle('raw', raw);
    if (raw) up('b-' + p, p + '-b'); else { var k = cutId(); up(k, 'cut-' + k); }
    say(cur === 'outfit' ? (keep ? '올린 사진의 옷을 그대로 둬요' : val('outfit') === 'any' ? '쓸 곳에 맞는 옷으로 골라 드려요' : '') : cur === 'bg' ? (val('bg') === 'any' ? '쓸 곳에 맞는 색으로 골라 드려요' : keep ? '옷은 올린 사진 그대로 둬요' : '') : '');
  }
  function pre(L) { L.forEach(function (s) { new Image().src = '/assets/p/' + s + '.webp'; }); }
  /* 완성 모습을 한 장으로: 얼굴 자리를 맞춰 바꿀 때 쓴다 */
  function flat(im) {
    var c = document.createElement('canvas'), x, g, b = BG[val('bg') || 'white'][0], v = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); }); c.width = 480; c.height = 640; x = c.getContext('2d');
    g = x.createRadialGradient(240, 218, 0, 240, 218, 482 * .82); g.addColorStop(0, 'rgb(' + v.map(function (n) { return Math.round(n * .56 + 255 * .44); }) + ')'); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, 480, 640); x.drawImage(im, 0, 0, 480, 640); return c;
  }
  var G, mid = 0; function pad() { if (G === undefined) G = !calm && window.AHMelt ? AHMelt() : null; return G && G.ok() ? G : null; }
  function melt(p, a, b, fn) {
    var g = pad(), d = g && AHMelt.WP[p], t = T, t0 = 0, off = false, my = ++mid;
    if (d) { try { g.load(d, a, b); g.draw(0); pv.appendChild(g.c); } catch (e) { d = null; } }
    if (!d) { cd.classList.remove('raw'); return fn(); }
    requestAnimationFrame(function f(n) {
      if (t !== T) { g.c.remove(); return; }
      if (!t0) t0 = n; var u = Math.min(1, (n - t0) / 1250), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      g.draw(e); if (!off && u > .42) { off = true; cd.classList.remove('raw'); }
      if (u < 1) return requestAnimationFrame(f);
      fn(); setTimeout(function () { if (my === mid) g.c.remove(); }, 300);
    });
  }
  /* 첫 질문 옆에서 사람들이 차례로 바뀐다 */
  var turn = 0;
  function loop() {
    var x = D.loop[turn % D.loop.length], y = D.loop[(turn + 1) % D.loop.length], p = x[0], s = wide.matches ? '-b' : '-bm', a = x[1].replace(/^(p\d+-a)m$/, wide.matches ? '$1' : '$1m');
    if (calm) { cd.classList.remove('raw'); return up(a, a); }
    cd.classList.add('raw');
    up('b-' + p, p + s, function (im) {
      var z = layer(a, a); later(turn ? 1000 : 700, function () {
        var t = T; ready(z).then(function () { if (t !== T) return; melt(p, im, z, function () { up(a, a); later(1700, function () { turn++; loop(); }); }); });
      });
      layer('b-' + y[0], y[0] + s);
    });
  }
  /* 고른 모델의 사진이 미리보기 자리로 옮겨 와 그대로 증명사진이 된다 */
  function enter(r) {
    var p = D.who[val('who')], im = layer('b-' + p, p + '-b'), k = cutId(), z = layer(k, 'cut-' + k);
    say(''); form.style.setProperty('--b', BG[val('bg') || 'white'][0]); cd.classList.add('raw'); up('b-' + p, p + '-b'); im.classList.add('on');
    if (calm || !r) return dress();
    var q = pv.getBoundingClientRect(), s = Math.max(r.width / q.width, r.height / q.height), cx = Math.max(0, 50 - r.width / q.width / s * 50), cy = Math.max(0, 50 - r.height / q.height / s * 50);
    pv.animate([{ clipPath: 'inset(' + cy + '% ' + cx + '% round 22px)' }, { clipPath: 'inset(0 0 round 22px)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.2,1)' });
    cd.animate([{ transform: 'translate(' + (r.left + r.width / 2 - q.left - q.width / 2) + 'px,' + (r.top + r.height / 2 - q.top - q.height / 2) + 'px) scale(' + s + ')' }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.3,.7,.2,1)' });
    later(620, function () { var t = T; Promise.all([ready(im), ready(z)]).then(function () { if (t !== T) return; melt(p, im, flat(z), dress); }); });
  }
  /* 고른 색이 누른 자리에서부터 번져 배경지가 된다 */
  function flood(el) {
    var c = BG[val('bg')]; dress(); if (calm || !el || !fl.animate) return paper(c[1]);
    var r = el.getBoundingClientRect(), f = fl.getBoundingClientRect(), x = r.left + r.width / 2 - f.left, y = r.top + Math.min(r.height / 2, 30) - f.top, R = Math.hypot(Math.max(x, f.width - x), Math.max(y, f.height - y)), n = fl.cloneNode(false), o = ' at ' + x + 'px ' + y + 'px)';
    n.removeAttribute('id'); n.style.background = c[1]; fl.parentNode.insertBefore(n, st); paper(c[1]);
    n.animate([{ clipPath: 'circle(0px' + o }, { clipPath: 'circle(' + R + 'px' + o }], { duration: 640, easing: 'cubic-bezier(.35,.55,.25,1)', fill: 'forwards' }).onfinish = function () { n.remove(); };
  }

  /* ---- 단계 ---- */
  function hello() {
    var v = val('when');
    if (v === 'm10') return ['10분 안에 필요하시군요', '가장 먼저 만들게요', '결제가 확인된 때부터 10분 안에 이메일로 보내 드려요. 10분을 넘기면 급행 요금 ' + fee() + '을 돌려드려요.'];
    if (v === 'h1') return ['1시간 안에 필요하시군요', '서둘러 만들게요', '결제가 확인된 때부터 1시간 안에 이메일로 보내 드려요. 1시간을 넘기면 급행 요금 ' + fee() + '을 돌려드려요.'];
    if (v === 'am') return ['아침까지 필요하시군요', '맡겨 두고 주무세요', '아침에 가장 먼저 만들어 이메일로 보내 드려요. 주문이 몰리면 조금 늦어질 수 있어요.'];
    if (v === 'noon') return ['점심까지 필요하시군요', '맡겨 두고 주무세요', '오전에 만들어 이메일로 보내 드려요. 주문이 몰리면 조금 늦어질 수 있어요.'];
    return ['하루 안에 필요하시군요', '시간은 충분해요', '늦어도 ' + AH.hours + '시간 안에 이메일로 도착해요.'];
  }
  var OFT = { resume: '이력서에는 검정이나 남색 정장이 무난해요.', badge: '사원증에는 재킷이나 셔츠가 잘 어울려요.', profile: '프로필에는 셔츠나 니트도 좋아요.' };
  function bar() {
    var b = $('#obP'), i = Math.max(0, flow.indexOf(cur)), n = flow.length; if (edit) return;
    if (b.children.length !== n) b.innerHTML = new Array(n + 1).join('<i></i>');
    $$('i', b).forEach(function (x, j) { x.classList.toggle('on', j <= i); }); b.setAttribute('aria-valuemax', n); b.setAttribute('aria-valuenow', i + 1); $('#obS').textContent = n + '단계 중 ' + (i + 1) + '단계';
  }
  function btn() {
    var t = { when: val('when') ? '다음' : '', hi: '나머지 칸 채우기', use: val('use') ? '다음' : '', who: val('who') ? '다음' : '', outfit: '이 옷으로 할게요', bg: '이 색으로 할게요', skin: '이 정도로 할게요', photo: !files.length ? '사진 고르기' : busy ? '사진을 살펴보고 있어요' : '이 사진으로 할게요', sum: AH.won(pack().price) + ' 결제하고 맡기기' }[cur];
    if (/outfit|bg/.test(cur) && val(cur) === 'any') t = '알아서 골라 주세요'; if (edit === cur && t && !(cur === 'photo' && (busy || !files.length))) t = '이대로 바꾸기';
    go.textContent = t || ''; go.hidden = !t; go.disabled = cur === 'photo' && !!busy;
    alt.textContent = came ? '처음부터 다시 고르기' : cur === 'when' && !files.length ? '사진부터 올릴게요' : ''; alt.hidden = !alt.textContent;
  }
  function show(q, dir, r) {
    var from = cur; cur = q; T++; var c = BG[val('bg') || 'white'][1], dressy = /^(outfit|bg|skin)$/.test(q);
    if (G && G.c.parentNode) G.c.remove();
    form.dataset.q = q; $$('.q').forEach(function (s) { s.classList.toggle('on', s.dataset.q === q); });
    $('#obB').hidden = !edit && flow.indexOf(q) <= 0; paper(dressy ? c : wide.matches ? (q === 'sum' ? c : '#EDF2FA') : '#FFFFFF'); bar(); btn(); say('');
    cd.classList.toggle('has', false); $$('.mi,.nm', pv).forEach(function (x) { x.remove(); }); fb.className = 'fb'; pv.classList.remove('scan');
    if (q === 'when') loop();
    else if (q === 'use' || q === 'who') { if (wide.matches) loop(); pre([D.who.w + '-b', D.who.m + '-b', 'cut-wb', 'cut-mb']); }
    else if (q === 'hi') { var h = hello(), d = due(), w = soon(); $('#hiE').textContent = h[0]; $('#hiT').textContent = h[1]; $('#hiP').textContent = h[2]; var fa = fee(); $('#spL').textContent = w && !fa ? '받고 싶은 때' : '받는 때'; $('#spD').textContent = fa ? '결제하고 ' + pack().t + ' 안에' : w ? w[0] + ' ' + w[1] : d[0]; $('#spT').textContent = fa ? '지금 맡기면 ' + w[1] + '쯤' : w ? '쯤 받도록 서둘러요' : d[1] + '까지'; $('#spN').hidden = !w; $('#spN span').textContent = fa ? '시간을 넘기면' : '늦어도'; if (w) $('#spN b').textContent = fa ? fa + ' 돌려드려요' : d[0].replace(/ .요일$/, '') + ' ' + d[1] + '까지'; }
    else if (dressy) {
      if (!val('who')) set('who', 'w'); if (q === 'outfit') { $('#ofP').textContent = OFT[val('use')] || (wide.matches ? '눌러서 바꿔 보세요.' : '옆으로 넘기면서 골라 보세요.'); faces(); center(false); }
      if (q === 'skin') { note(); if (window.AHFace) AHFace.load().catch(function () {}); }
      if (q === 'outfit' && from === 'who' && dir > 0) enter(r); else dress();
      if (q === 'bg') pre([1, 2, 3].map(function (n) { return 'cut-' + cutId(n); }));
    }
    else if (q === 'photo') { cd.classList.add('raw'); render(); }
    else if (q === 'sum') receipt();
    if (!calm && from && form.animate) $$('.q.on .qt,.q.on .qc').concat(go.parentNode).forEach(function (el, i) { el.animate([{ opacity: 0, transform: 'translateX(' + (i === 2 ? 0 : 26 * (dir || 1)) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: i * 45, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' }); });
    if (from) { scrollTo(0, 0); var t = $('.q.on .qt>*'); if (t) t.focus({ preventScroll: true }); }
    AH.ls('ah:ob', JSON.stringify({ t: Date.now(), q: edit ? 'sum' : q })); keep();
  }
  function push(q, dir, r) { depth++; history.pushState({ q: q, n: depth, f: flow.join(), e: edit }, ''); show(q, dir, r); }
  function next(r) {
    came = false; if (edit) { edit = ''; return history.back(); }
    var i = flow.indexOf(cur), q = flow[i + 1]; if (q) push(q, 1, r);
  }
  function back() {
    if (history.state && history.state.n > 0) return history.back();
    var q = flow[flow.indexOf(cur) - 1]; came = false; if (q) { history.replaceState({ q: q, n: 0, f: flow.join(), e: '' }, ''); show(q, -1); }
  }
  addEventListener('popstate', function (e) {
    var s = e.state; if (!s || !s.q) return; var was = ALL.indexOf(cur); came = false; depth = s.n || 0; edit = s.e || ''; if (s.f) flow = s.f.split(','); if (edit && s.q !== edit) edit = '';
    show(s.q === 'sum' && !files.length ? 'photo' : s.q, ALL.indexOf(s.q) >= was ? 1 : -1); if (cur !== s.q) history.replaceState({ q: cur, n: depth, f: flow.join(), e: '' }, '');
  });
  $('#obB').addEventListener('click', back);
  function buzz() { try { if (!calm && navigator.vibrate) navigator.vibrate(7); } catch (e) {} }

  /* 누르면 바로 다음으로. 글쇠로 고를 때는 아래 단추로 넘어간다 */
  form.addEventListener('click', function (e) {
    var lb = e.target.closest('label'), r = lb && $('input[type=radio]', lb); if (!r || e.target === r) return;
    if (r.name === 'outfit') setTimeout(function () { center(true); }, 0);
    if (!AUTO[r.name] || form.dataset.w) return;
    form.dataset.w = '1';
    setTimeout(function () {
      delete form.dataset.w; if (!r.checked) { r.checked = true; changed(r.name, r); }
      if (r.value === 'id') return modal($('#dId')); var im = r.name === 'who' && $('img', lb);
      next(im ? im.getBoundingClientRect() : null);
    }, calm ? 0 : 240);
  });
  form.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.type === 'radio') { e.preventDefault(); go.click(); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('change', function (e) { if (e.target.type === 'radio') changed(e.target.name, e.target); });
  function changed(n, el) {
    sent = ''; keep(); buzz(); btn();
    if (n === 'bg') flood(el && el.nextElementSibling && ($('i', el.nextElementSibling) || el.nextElementSibling)); else if (n === 'outfit' || n === 'skin') { T++; if (G && G.c.parentNode) G.c.remove(); dress(); }
    if (n === 'skin') note(); if (n === 'who') ['n', 'g', 's', 'c', 'k'].forEach(function (k) { layer(val('who') + k, 'cut-' + val('who') + k); });
  }
  function keep() { AH.ls('ah:opt', JSON.stringify({ when: val('when'), use: val('use'), who: val('who'), outfit: val('outfit'), bg: val('bg'), skin: val('skin'), req: req.value.slice(0, 1000) })); if (val('who')) AH.ls('ah:who', val('who')); }
  function note() { var n = $('#skN'), d = JSON.parse(n.dataset.d); n.innerHTML = '<b>' + d[val('skin')] + '</b><br>' + (val('skin') === 'bright' ? '실제 모습과 조금 달라 보일 수 있어요.' : '이력서에 잘 맞아요.'); }
  function faces() { var g = val('who') || 'w'; $$('img', strip).forEach(function (im) { var s = im.dataset.k === 'keep' ? D.who[g] + '-bs' : 'o-' + g + im.dataset.k; s = '/assets/p/' + s + '.webp'; if (im.getAttribute('src') !== s) im.src = s; }); }

  /* 옷: 필터를 넘기듯 가운데 온 것을 고른다 */
  var lock = 0, fr = 0;
  function center(smooth) { var r = $('input:checked', strip), l = r && r.closest('label'); if (!l || strip.scrollWidth <= strip.clientWidth + 2) return; lock = Date.now() + (smooth && !calm ? 480 : 90); strip.scrollTo({ left: l.offsetLeft - (strip.clientWidth - l.offsetWidth) / 2, behavior: smooth && !calm ? 'smooth' : 'auto' }); }
  strip.addEventListener('scroll', function () {
    if (fr || Date.now() < lock || cur !== 'outfit') return;
    fr = requestAnimationFrame(function () {
      fr = 0; var c = strip.scrollLeft + strip.clientWidth / 2, b = null, m = 1e9; $$('label', strip).forEach(function (l) { var d = Math.abs(l.offsetLeft + l.offsetWidth / 2 - c); if (d < m) { m = d; b = l; } });
      var r = b && $('input', b); if (r && !r.checked) { r.checked = true; changed('outfit', r); }
    });
  }, { passive: true });
  strip.addEventListener('change', function () { center(true); });

  /* ---- 사진 ---- */
  var CK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg>', WN = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.500v5.500M12 16.400v.1"/></svg>';
  function checks(f) {
    if (f.raw) return [['ok', '잘 받았어요'], ['al', '여기서 미리 볼 수 없는 형식이지만 그대로 접수돼요.']];
    var is = issue(f), L = [], put = function (ok, a, b) { L.push([ok ? 'ok' : 'wn', ok ? a : b]); }, twin = files.some(function (x) { return x !== f && alike(x, f); });
    if (is === 'none') return [['wn', '얼굴이 잘 안 보여요'], ['al', TIP.none]];
    put(!FACE[is], f.face ? '얼굴이 잘 보여요' : '잘 받았어요', FACE[is]); put(!f.dark, '밝기가 좋아요', '조금 어두워요'); put(!f.blur, '또렷해요', '조금 흔들렸어요');
    if (is === 'size') put(false, '', '사진 크기가 작아요'); else if (f.lm) put(is !== 'side', aside(f) ? '옆을 봐도 괜찮아요' : '정면을 보고 있어요', '옆모습이에요');
    /* 지금 가장 도움이 되는 한 가지만 권한다 */
    L.push(['al', is ? (files.some(function (x) { return x !== f && !x.busy && !issue(x); }) ? '다른 사진이 잘 나와서 이대로 맡기셔도 돼요.' : TIP[is]) : twin ? '비슷한 사진이 또 있어요. 다른 날 찍은 사진으로 바꾸면 더 닮게 나와요.' : f.lm && files.every(function (x) { return !x.lm || aside(x); }) ? '정면을 본 사진도 한 장 올려 주시면 더 닮게 나와요.' : files.length < 2 ? '이 사진이면 충분해요. 한두 장 더 올리면 더 닮게 나와요.' : '좋아요. 이 사진들로 만들게요.']); return L;
  }
  /* 사진마다 가장 먼저 고칠 것 하나. 없으면 빈 글자 */
  var FACE = { many: '여러 명이 보여요', cut: '얼굴이 잘렸어요', small: '얼굴이 작게 나왔어요', eye: '눈이 가려졌어요' };
  var TIP = {
    none: '얼굴이 크고 또렷하게 나온 사진으로 바꿔 주시면 더 닮게 만들 수 있어요.', many: '본인만 남게 자른 사진이 좋아요. 어느 쪽이 본인인지 요청사항에 적어 주셔도 돼요.',
    cut: '이마부터 턱까지 다 나온 사진도 올려 주시면 더 닮게 나와요.', small: '얼굴이 더 크게 나온 사진도 올려 주시면 더 닮게 나와요.', eye: '두 눈이 잘 보이는 사진도 올려 주시면 더 닮게 나와요.', side: '정면을 본 사진도 올려 주시면 더 닮게 나와요.',
    dark: '이대로도 맡길 수 있어요. 밝은 곳에서 찍은 사진을 더 올리면 더 닮게 나와요.', blur: '이대로도 맡길 수 있어요. 또렷한 사진을 더 올리면 더 닮게 나와요.', size: '이대로도 맡길 수 있어요. 원본 사진을 올리면 더 또렷하게 나와요.'
  };
  function issue(f) {
    if (f.raw || f.busy) return ''; if (f.face === 0) return 'none'; var m = f.lm;
    return m && m.n > 1 ? 'many' : f.cut ? 'cut' : f.face && f.face < .13 ? 'small' : f.eye ? 'eye' : m && aside(f) > .9 ? 'side' : f.dark ? 'dark' : f.blur ? 'blur' : Math.max(f.w, f.h) < 640 ? 'size' : '';
  }
  function aside(f) { var m = f.lm, t = m ? Math.abs(m.nose[0] - (m.re[0] + m.le[0]) / 2) / Math.max(.001, Math.abs(m.le[0] - m.re[0])) : 0; return t > .3 ? t : 0; }      // 고개를 옆으로 돌린 정도. 정면이면 0
  function alike(a, b) { if (!a.sig || !b.sig) return false; for (var i = 0, n = 0; i < 64; i++) if (a.sig[i] !== b.sig[i]) n++; return n < 9; }      // 연달아 찍어 구도와 표정이 거의 같은 사진
  /* 3:4 칸에서 얼굴이 가운데 오도록 놓을 자리(%) */
  function fit(f, L) {
    var k = Math.max(3 / f.w, 4 / f.h), cx = .5, cy = .45, cl = function (v, a) { return Math.min(0, Math.max(a, v)); };
    if (L) { cx = (L.re[0] + L.le[0]) / 4 + L.nose[0] / 2; cy = ((L.re[1] + L.le[1]) / 2 + L.mouth[1]) / 2; k = Math.max(k, Math.min(k * 2.8, 1.28 / (L.w * f.w))); }
    var w = f.w * k, h = f.h * k, x = cl(1.5 - cx * w, 3 - w), y = cl(1.84 - cy * h, 4 - h), b = L ? L.w * w * 1.16 : 0, H = b * 1.26;
    return { im: 'left:' + x / 3 * 100 + '%;top:' + y / 4 * 100 + '%;width:' + w / 3 * 100 + '%;height:' + h / 4 * 100 + '%', fb: 'left:' + (x + cx * w - b / 2) / 3 * 100 + '%;top:' + (y + cy * h - H * .54) / 4 * 100 + '%;width:' + b / 3 * 100 + '%;height:' + H / 4 * 100 + '%;right:auto;bottom:auto;transition:left .7s,top .7s,width .7s,height .7s,opacity .3s' };
  }
  function mine() {
    var f = files[at]; cd.classList.toggle('has', !!f); pv.classList.toggle('scan', !!(f && f.busy && f.url && !calm)); if (!f) { $$('.mi,.nm', pv).forEach(function (x) { x.remove(); }); fb.className = 'fb'; return; }
    var im = $('.mi', pv), nm = $('.nm', pv); if (nm) nm.remove();
    if (!f.url) { if (im) im.remove(); fb.className = 'fb'; nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = f.busy ? '사진을 불러오고 있어요' : f.name; pv.appendChild(nm); return; }
    if (!im || im.dataset.i !== String(f.id)) { if (im) im.remove(); im = new Image(); im.className = 'mi'; im.alt = ''; im.dataset.i = f.id; im.src = f.url; im.style.cssText = fit(f).im; pv.appendChild(im); fb.className = 'fb'; fb.style.cssText = 'left:8%;top:7%;width:84%;height:84%;right:auto;bottom:auto'; void im.offsetWidth; }
    var z = fit(f, f.busy ? null : f.lm); im.style.cssText = z.im; if (!f.busy && f.lm) { fb.style.cssText = z.fb; fb.className = 'fb on'; } else fb.className = 'fb';
  }
  var tips = false;      // 사진을 올린 뒤에도 가이드를 펼쳐 둘지
  function render() {
    if (at >= files.length) at = Math.max(0, files.length - 1);
    if (cur === 'photo') {
      mine(); var f = files[at], n = files.length, want = n === 1 ? ['남이 찍어 준 사진', '다른 날 찍은 사진'] : n === 2 ? ['다른 날 찍은 사진'] : ['']; form.classList.toggle('mt', !n); if (!n) tips = false;
      $('#okW').hidden = n > 0 && !tips; $('#gdB').hidden = !n; $('#gdB').setAttribute('aria-expanded', tips); $('#gdB').textContent = tips ? '안내 접기' : '좋은 사진과 피할 사진 보기'; $('#ths').hidden = !n; $('#chk').hidden = !n;
      $('#phT').textContent = files.length ? (busy ? '사진을 살펴볼게요' : files.every(issue) ? '사진을 확인했어요' : '사진이 준비됐어요') : '이제 내 사진만 올려 주세요'; $('#phP').textContent = files.length ? (busy ? '이 기기 안에서만 확인해요.' : '다른 사진으로 바꾸거나 5장까지 더할 수 있어요.') : '셀카도 괜찮아요. 두세 장이면 더 닮아요.';
      if (f) $('#chk').innerHTML = f.busy ? '<li class="al">얼굴과 밝기를 확인하고 있어요.</li>' : checks(f).map(function (c) { return '<li class="' + c[0] + '">' + (c[0] === 'al' ? '' : c[0] === 'ok' ? CK : WN) + '<span>' + c[1] + '</span></li>'; }).join('');
      $('#ths').innerHTML = files.map(function (x, i) { return '<li><button type="button" class="t' + (issue(x) ? ' q' : '') + '" data-t="' + i + '" aria-pressed="' + (i === at) + '" aria-label="' + (i + 1) + '번 사진 보기">' + (x.url ? '<img src="' + x.url + '" alt="">' : AH.esc(x.name)) + '</button><button type="button" class="rm" data-rm="' + i + '" aria-label="' + (i + 1) + '번 사진 빼기">×</button></li>'; }).join('') + (n < AH.maxFiles ? want.map(function (w) { return '<li' + (w ? ' class="tip"' : '') + '><button type="button" class="add"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' + (w || '더하기') + '</button></li>'; }).join('') : '');
    }
    btn(); if (cur === 'sum') receipt();
  }
  /* 밝기와 흔들림을 작게 줄여서 본다 */
  function measure(it, src) {
    var W = 200, H = Math.max(1, Math.round(W * src.height / src.width)), c = document.createElement('canvas'), x, d, g, i, n = W * H, s = 0;
    c.width = W; c.height = H; x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, W, H); d = x.getImageData(0, 0, W, H).data; g = new Float32Array(n);
    for (i = 0; i < n; i++) { g[i] = .3 * d[i * 4] + .59 * d[i * 4 + 1] + .11 * d[i * 4 + 2]; s += g[i]; }
    var m = 0, v = 0, k = 0, L = [];
    for (var y = 1; y < H - 1; y++) for (var q = 1; q < W - 1; q++) { i = y * W + q; L.push(4 * g[i] - g[i - 1] - g[i + 1] - g[i - W] - g[i + W]); }
    k = L.length; for (i = 0; i < k; i++) m += L[i]; m /= k; for (i = 0; i < k; i++) v += (L[i] - m) * (L[i] - m);
    it.dark = s / n < 62; it.blur = v / k < 38;
    c.width = 9; c.height = 8; x.drawImage(src, 0, 0, 9, 8); d = x.getImageData(0, 0, 9, 8).data; L = []; for (i = 0; i < 72; i++) if (i % 9 < 8) L.push(d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2] > d[i * 4 + 4] + d[i * 4 + 5] + d[i * 4 + 6] ? 1 : 0); it.sig = L;
  }
  /* 얼굴 둘레만 잘라 밝기, 흔들림, 눈 가림, 잘림을 다시 본다. 기준값은 실제 사진으로 재서 정했다 (work/met.py) */
  function closer(it, src) {
    var m = it.lm, W = it.w, H = it.h, S = 160, c = document.createElement('canvas'), x, D, g = new Float32Array(S * S), i, n = 0, a = 0, b = 0, s = 0, s2 = 0;
    var ex = (m.re[0] + m.le[0]) / 2 * W, ey = (m.re[1] + m.le[1]) / 2 * H, mx = m.mouth[0] * W, my = m.mouth[1] * H, d = Math.max(4, Math.hypot(mx - ex, my - ey), Math.hypot((m.le[0] - m.re[0]) * W, (m.le[1] - m.re[1]) * H) * .98), k = S / 3 / d;
    c.width = c.height = S; x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(src, S / 2 - ex * k, S * .4 - ey * k, W * k, H * k); D = x.getImageData(0, 0, S, S).data;
    for (i = 0; i < S * S; i++) g[i] = .3 * D[i * 4] + .59 * D[i * 4 + 1] + .11 * D[i * 4 + 2];
    for (var yy = Math.round(S * .24); yy < S * .86; yy++) for (var xx = Math.round(S * .2); xx < S * .8; xx++) { i = yy * S + xx; var l = 4 * g[i] - g[i - 1] - g[i + 1] - g[i - S] - g[i + S]; a += l; b += l * l; s += g[i]; s2 += g[i] * g[i]; n++; }
    it.dark = s / n < 66; it.blur = (b / n - a / n * (a / n)) / Math.max(1, s2 / n - s / n * (s / n)) < .044;
    function at_(px, py, r) { var t = 0, q = 0; for (var v = Math.round(py - r); v <= py + r; v++) for (var u = Math.round(px - r); u <= px + r; u++) if (u >= 0 && v >= 0 && u < S && v < S) { t += g[v * S + u]; q++; } return q ? t / q : 0; }
    var lid = [m.re, m.le].map(function (e) { var ux = S / 2 + (e[0] * W - ex) * k, uy = S * .4 + (e[1] * H - ey) * k, ox = S / 2 + (mx - ex) * k, oy = S * .4 + (my - ey) * k; return at_(ux, uy, S * .0567) / Math.max(1, at_(ux * .72 + ox * .28 + (ux - S / 2) * .12, uy * .42 + oy * .58, S * .0453)); });
    it.eye = !it.dark && lid[0] < .42 && lid[1] < .42;      // 두 눈 둘레가 볼보다 훨씬 어두우면 선글라스나 짙은 그늘
    it.cut = ey - d < 0 || ey + d * 1.72 > H || Math.min(m.re[0], m.le[0]) * W < d * .35 || Math.max(m.re[0], m.le[0]) * W > W - d * .35;
  }
  function take(it, blob) {
    try { if (it.url) URL.revokeObjectURL(it.url); } catch (e) {}
    it.url = it.raw ? '' : URL.createObjectURL(blob);
    if (it.raw) return Promise.resolve();
    render();
    return AH.bmp(blob).then(function (b) {
      if (!it.w) { it.w = b.width || b.naturalWidth; it.h = b.height || b.naturalHeight; }
      try { measure(it, b); } catch (e) {}
      return AHFace.find(b).then(function (r) { it.face = r ? r.w : 0; it.lm = r; try { if (r) closer(it, b); } catch (e) {} }, function () {}).then(function () { b.close && b.close(); });
    }).catch(function () {});
  }
  function save() { return AH.set('draft', { files: files.filter(function (f) { return f.buf; }).map(function (f) { return { name: f.name, type: f.type, size: f.size, w: f.w, h: f.h, raw: f.raw, buf: f.buf }; }), at: Date.now() }); }
  function err(m, el) { errB.textContent = m || ''; errB.hidden = !m; if (m && cur !== 'sum') { $('#phP').textContent = m; errB.hidden = true; return; } if (m) try { (el || errB).scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
  function add(list) {
    var room = AH.maxFiles - files.length, over = 0, bad = 0, n0 = files.length;
    Array.prototype.forEach.call(list || [], function (file) {
      if (!AH.isPhoto(file)) { bad++; return; }
      var key = file.name + ':' + file.size; if (files.some(function (f) { return f.key === key; })) return;
      if (room <= 0) { over++; return; } room--;
      var it = { id: ++seq, key: key, name: file.name || 'photo', size: file.size, busy: true, url: '' }; files.push(it); busy++;
      AH.pack([file]).then(function (r) { r = r[0]; it.name = r.name; it.type = r.type; it.size = r.size; it.w = r.w; it.h = r.h; it.raw = r.raw; it.buf = r.buf; return take(it, AH.blob(r)); })
        .catch(function () { files = files.filter(function (f) { return f !== it; }); setTimeout(function () { err('이 사진은 열 수 없어요. 다른 사진을 올려 주세요.'); }, 0); })
        .then(function () { it.busy = false; busy--; sent = ''; render(); save(); });
    });
    if (files.length > n0) at = n0; render();
    if (bad) err('사진 파일만 올릴 수 있어요(JPG, PNG, HEIC).'); else if (over) err('사진은 ' + AH.maxFiles + '장까지 올릴 수 있어요. 잘 나온 사진을 골라 주세요.');
  }
  function drop(i) { var f = files.splice(i, 1)[0]; try { URL.revokeObjectURL(f.url); } catch (x) {} if (at > i || at >= files.length) at = Math.max(0, at - 1); sent = ''; render(); save(); }
  input.addEventListener('change', function () { add(input.files); input.value = ''; });
  $('#upC').addEventListener('change', function () { add(this.files); this.value = ''; });
  $('#s3').addEventListener('click', function () { input.click(); });
  $('#gdB').addEventListener('click', function () { tips = !tips; render(); });
  $('#shB').addEventListener('click', function () { modal($('#dSh')); });
  $('#shG').addEventListener('click', function () { shut($('#dSh')); $('#upC').click(); });
  $('#shA').addEventListener('click', function () { shut($('#dSh')); input.click(); });
  $$('[data-nx]').forEach(function (b) { b.addEventListener('click', function () { var u = b.parentNode.nextElementSibling, end = u.scrollLeft + u.clientWidth > u.scrollWidth - 6; u.scrollTo({ left: end ? 0 : u.scrollLeft + u.clientWidth * .8, behavior: calm ? 'auto' : 'smooth' }); }); });
  /* PC 에서 고른 그대로 휴대폰에서 사진만 올리게. 주소에는 고른 값만 들어가고 사진이나 요청사항은 넣지 않는다 */
  $('#qrB').addEventListener('click', function () {
    var u = location.origin + '/make/?go=photo' + ['when', 'use', 'who', 'outfit', 'bg', 'skin'].map(function (n) { return val(n) ? '&' + n + '=' + val(n) : ''; }).join(''), box = $('#qrC'), draw = function () { var r = window.qrcode(0, 'L'); r.addData(u); r.make(); box.innerHTML = r.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); box.dataset.u = u; };
    modal($('#dQr')); if (window.qrcode) return draw();
    var s = document.createElement('script'); s.src = '/assets/vendor/qrcode.min.js'; s.onload = draw; s.onerror = function () { box.textContent = '휴대폰에서 aihuman.ai.kr 을 열어 주세요.'; }; document.head.appendChild(s);
  });
  $('#ths').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.classList.contains('add')) return input.click(); if (b.dataset.rm) return drop(+b.dataset.rm); at = +b.dataset.t; render(); });
  ['dragenter', 'dragover'].forEach(function (n) { addEventListener(n, function (e) { if (cur !== 'photo') return; e.preventDefault(); form.classList.add('over'); }); });
  ['dragleave', 'dragend', 'drop'].forEach(function (n) { addEventListener(n, function (e) { form.classList.remove('over'); if (n === 'drop' && cur === 'photo') { e.preventDefault(); if (e.dataTransfer) add(e.dataTransfer.files); } }); });
  addEventListener('paste', function (e) { var fs = e.clipboardData && e.clipboardData.files; if (cur === 'photo' && fs && fs.length) add(fs); });

  /* ---- 접수증 ---- */
  function receipt() {
    var d = due(), f = files.filter(function (x) { return x.url; })[0], m = $('#prM'), v = $('#prV'), k = cutId(), im = $('img', v) || v.appendChild(new Image());
    $('#rF').textContent = files.length + '장'; $('#rU').textContent = USE[val('use')] || '고르지 않았어요'; $('#rO').textContent = val('outfit') === 'any' ? '알아서 골라 주세요' : AH.outfits[val('outfit')]; $('#rG').textContent = AH.bgs[val('bg')]; $('#rK').textContent = AH.skins[val('skin')]; $('#rD').textContent = fee() ? '결제하고 ' + pack().t + ' 안에' : '늦어도 ' + d[0].replace(/ .요일$/, '') + ' ' + d[1] + '까지';
    $('#rX').hidden = $('#prF').hidden = !fee(); $('#rP').textContent = AH.won(pack().price); if (fee()) { $('#rX b').textContent = AH.won(AH.packs.one.price) + ' + 급행 ' + fee(); $('#prF span').textContent = pack().t + '을 넘기면 급행 요금 ' + fee() + '을 돌려드려요'; }
    m.innerHTML = ''; if (f) { var a = new Image(); a.src = f.url; a.alt = ''; a.style.cssText = fit(f, f.lm).im; m.appendChild(a); }
    form.style.setProperty('--b', BG[val('bg') || 'white'][0]); im.className = 'on'; im.alt = ''; im.src = '/assets/p/cut-' + k + '.webp';
    var w = WHEN[val('when')], n = soon(); $('#rW').textContent = w ? w[0] + (n && !fee() ? ' (' + n[0] + ' ' + n[1] + '쯤)' : '') : '고르지 않았어요';
  }
  $('.rcp').addEventListener('click', function (e) { var b = e.target.closest('[data-ed]'); if (!b) return; edit = b.dataset.ed; push(edit, -1); });
  req.addEventListener('input', function () { sent = ''; keep(); });
  $$('[data-chip]').forEach(function (b) { b.addEventListener('click', function () { var v = req.value.replace(/\s+$/, ''), t = b.dataset.chip; if (v.indexOf(t) < 0) req.value = (v ? v + '\n' : '') + t; sent = ''; keep(); }); });

  /* ---- 아래 단추 ---- */
  go.addEventListener('click', function () {
    if (cur === 'photo' && !files.length) return input.click();
    if (cur === 'sum') return pay();
    if (cur === 'use' && val('use') === 'id') return modal($('#dId'));
    var l = cur === 'who' && $('input[name=who]:checked', form); next(l ? $('img', l.closest('label')).getBoundingClientRect() : null);
  });
  alt.addEventListener('click', function () {
    if (came) { came = false; edit = ''; flow = files.length ? ALL.filter(function (x) { return !/^(when|hi|photo)$/.test(x); }) : ALL.slice(); history.replaceState({ q: flow[0], n: 0, f: flow.join(), e: '' }, ''); depth = 0; return show(flow[0], -1); }
    flow = ['photo', 'use', 'who', 'outfit', 'bg', 'skin', 'sum']; push('photo', 1); input.click();
  });
  /* 아래에서 올라오는 안내. dialog 를 모르는 브라우저에서는 모양만 흉내 낸다 */
  function modal(d) { if (d.showModal) { if (!d.open) d.showModal(); } else d.classList.add('old'); }
  function shut(d) { if (d.close) d.close(); else { d.classList.remove('old'); d.dispatchEvent(new Event('close')); } }
  $$('dialog').forEach(function (d) { d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-x]')) shut(d); }); });
  $('#dId').addEventListener('close', function () { var r = $('input[name=use]:checked', form); if (r && r.value === 'id') { r.checked = false; keep(); btn(); } });

  /* ---- 보내고 결제로 ---- */
  function veil(t, s) { var v = $('#veil'); v.hidden = !t; if (t) { $('#veilT').textContent = t; $('#veilS').textContent = s || ''; } }
  function gauge(sec) { var b = $('#veilB'), t0 = Date.now(), h = setInterval(function () { b.style.width = Math.round(4 + 90 * (1 - Math.exp(-(Date.now() - t0) / 1000 / sec))) + '%'; }, 200); return function () { clearInterval(h); b.style.width = '100%'; }; }
  $('#agY').addEventListener('click', function () { agr.checked = true; shut($('#dAg')); pay(); });
  function pay() {
    if (busy) return err('사진을 살펴보고 있어요. 잠시 뒤 다시 눌러 주세요.');
    if (!files.length) { edit = 'photo'; return push('photo', -1); }
    var tot = files.reduce(function (n, f) { return n + (f.size || 0); }, 0);
    if (tot > AH.maxBytes) return err('사진이 모두 합쳐 ' + Math.round(AH.maxBytes / 1048576) + 'MB를 넘어요. 한두 장을 빼 주세요.');
    if (night() && dusk()) { receipt(); btn(); keep(); return err('밤 11시부터 아침 8시까지는 10분과 1시간 완성을 받지 않아요. 필요한 때를 바꿔 두었으니 확인하고 다시 눌러 주세요.'); }
    if (!pack().idx) return err('결제 준비가 아직 끝나지 않았어요. ' + AH.contact + '로 사진을 보내 주시면 안내해 드릴게요.');
    if (!agr.checked) return modal($('#dAg'));
    err(''); keep(); go.disabled = true;
    var w = WHEN[val('when')], n = soon(), need = w ? w[0] + (n && !fee() ? ' (' + n[0] + ' ' + n[1] + '쯤)' : '') : '', o = { v: 1, receipt: '', pack: pid(), when: need, use: val('use') || 'etc', outfit: val('outfit'), bg: val('bg'), skin: val('skin'), req: req.value.trim().slice(0, 1000), email: '', at: Date.now(), up: false };
    var out = function () { AH.ls('ah:pend', JSON.stringify(o)); location.href = AH.shop + AH.packs[o.pack].idx + AH.buy; };
    if (sent) { o = sent; return out(); }
    o.receipt = AH.receipt();
    veil('사진을 보내고 있어요', '창을 닫지 말고 잠시만 기다려 주세요.'); var fin = gauge(3 + tot / 1.2e6);
    save().then(function () { AH.ls('ah:pend', JSON.stringify(o)); return AHSend('up', o, files); }).then(function (r) {
      fin();
      /* 서버가 사진을 받지 않으면 결제로 넘기지 않는다. 연결이 끊긴 경우는 결제 뒤 /order/ 에서 다시 보낸다 */
      if (r.st === 'skip') { AH.ls('ah:pend', null); veil(''); go.disabled = false; return err('사진을 접수하지 못했어요. 결제는 되지 않았어요. 잠시 뒤 다시 눌러 주시거나 ' + AH.contact + '로 사진을 보내 주세요.'); }
      o.up = !!r.ok; sent = o; $('#veilT').textContent = '이제 결제만 하면 돼요'; $('#veilS').textContent = '결제 화면으로 이동해요.'; setTimeout(out, 450);
    });
  }
  addEventListener('pageshow', function () { veil(''); btn(); });

  /* ---- 처음 상태: 다른 화면에서 고른 것, 올려 둔 사진, 하다 만 자리 ---- */
  var q = new URLSearchParams(location.search), sv = {}, ob = {}, given = {};
  try { sv = JSON.parse(AH.ls('ah:opt') || '{}') || {}; } catch (e) {} try { ob = JSON.parse(AH.ls('ah:ob') || '{}') || {}; } catch (e) {}
  ['when', 'use', 'who', 'outfit', 'bg', 'skin'].forEach(function (n) { if (sv[n] !== 'id') set(n, sv[n]); if (set(n, q.get(n))) given[n] = 1; });
  if (sv.req) req.value = sv.req;
  AH.get('draft').then(function (d) {
    if (d && d.files && d.files.length && Date.now() - d.at < 7 * DAY) d.files.slice(0, AH.maxFiles).forEach(function (r) { var it = { id: ++seq, key: r.name + ':' + r.size, name: r.name, type: r.type, size: r.size, w: r.w, h: r.h, raw: r.raw, buf: r.buf, busy: true, url: '' }; files.push(it); busy++; take(it, AH.blob(r)).then(function () { it.busy = false; busy--; render(); }); });
  }).catch(function () {}).then(function () {
    var h = history.state, up_ = false, s; try { up_ = sessionStorage.getItem('ah:up') === '1'; sessionStorage.removeItem('ah:up'); } catch (e) {}
    if (given.outfit && given.bg && given.skin) given.who = 1;      // 첫 화면에서 옷과 배경, 보정을 다 골라 왔으면 모델도 묻지 않는다
    flow = ALL.filter(function (x) { return !(files.length && /^(when|hi|photo)$/.test(x)) && !given[x]; });
    if (q.get('go') === 'photo') flow = ['photo'].concat(ALL.filter(function (x) { return !/^(when|hi|photo)$/.test(x) && !given[x]; }));      // PC 화면의 QR 코드로 열었을 때
    if (h && h.q && ALL.indexOf(h.q) >= 0) { s = h.q; depth = h.n || 0; if (h.f) flow = h.f.split(','); edit = h.e || ''; if (edit && edit !== s) edit = ''; }
    else if (!up_ && !Object.keys(given).length && ob.q && Date.now() - ob.t < 7 * DAY && ALL.indexOf(ob.q) > 1) { s = ob.q; flow = files.length ? flow : ALL.slice(); if (flow.indexOf(s) < 0) s = files.length ? 'sum' : 'when'; came = s !== flow[0]; }
    else s = flow[0];
    if (s === 'sum' && !files.length) s = 'photo'; if (flow.indexOf(s) < 0 && !edit) flow = ALL.slice();
    history.replaceState({ q: s, n: depth, f: flow.join(), e: edit }, ''); document.documentElement.classList.remove('wait'); show(s, 0);
  });
  wide.addEventListener && wide.addEventListener('change', function () { if (cur) show(cur, 0); });
})();
