/* 오늘증명: 메뉴, 사진 올리기 단추, 전후 비교, 옷과 배경 바꾸기 */
(function () {
  'use strict';
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var hd = $('#hd'), hb = $('#hb'), mn = $('#mnav'), dock = $('#dock'), calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  function onScroll() { if (hd) hd.classList.toggle('on', scrollY > 8); if (dock && !('keep' in dock.dataset)) dock.classList.toggle('on', scrollY > 520); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (hb) {
    var menu = function (on) { mn.classList.toggle('on', on); hb.setAttribute('aria-expanded', on); hb.setAttribute('aria-label', on ? '메뉴 닫기' : '메뉴 열기'); document.body.style.overflow = on ? 'hidden' : ''; };
    hb.addEventListener('click', function () { menu(!mn.classList.contains('on')); });
    mn.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
  }
  $$('[data-eta]').forEach(function (el) { el.textContent = '지금 맡기면 늦어도 ' + AH.due() + '까지 보내 드려요.'; });

  /* 사진 올리기 단추: 파일 창을 바로 열고, 고른 사진을 들고 접수 화면으로 간다 */
  var picker = null, goUrl = '/make/';
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-up]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || location.pathname === '/make/') return;
    e.preventDefault(); goUrl = a.getAttribute('href') || '/make/';
    if (!picker) {
      picker = document.createElement('input'); picker.type = 'file'; picker.accept = 'image/*,.heic,.heif'; picker.multiple = true; picker.hidden = true; document.body.appendChild(picker);
      picker.addEventListener('change', function () {
        var fs = Array.prototype.filter.call(picker.files || [], AH.isPhoto).slice(0, AH.maxFiles); picker.value = '';
        if (!fs.length) return;
        var v = document.createElement('div'); v.className = 'veil'; v.setAttribute('role', 'status'); v.innerHTML = '<div><h2>사진을 불러오고 있어요</h2><div class="bar"><i></i></div></div>'; document.body.appendChild(v);
        setTimeout(function () { v.querySelector('i').style.width = '86%'; }, 30);
        try { sessionStorage.setItem('ah:up', '1'); } catch (e) {}
        AH.pack(fs).then(function (list) { return AH.set('draft', { files: list, at: Date.now() }); }).then(function () { location.href = goUrl; }, function () { location.href = goUrl; });
      });
      picker.addEventListener('cancel', function () {});
    }
    picker.click();
  });

  /* 밀어서 비교 */
  function slide(sl) {
    var r = $('input', sl); if (!r) return;
    var set = function () { sl.style.setProperty('--x', r.value + '%'); };
    r.addEventListener('input', function () { sl.dataset.t = '1'; set(); }); set();
    if (calm || !window.IntersectionObserver) return;
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; io.disconnect();
      var t0 = performance.now(), K = [[0, 50], [700, 82], [1700, 18], [2500, 50]];
      (function step(t) {
        if (sl.dataset.t) return;
        var d = t - t0, i = 0; while (i < K.length - 1 && d > K[i + 1][0]) i++;
        if (i >= K.length - 1) { r.value = 50; set(); return; }
        var a = K[i], b = K[i + 1], u = Math.max(0, (d - a[0]) / (b[0] - a[0])); u = u * u * (3 - 2 * u); r.value = a[1] + (b[1] - a[1]) * u; set(); requestAnimationFrame(step);
      })(t0);
    }, { threshold: .55 });
    io.observe(sl);
  }
  $$('[data-sl]').forEach(slide);
  var cd = $('#cpD');
  if (cd) {
    var D = JSON.parse(cd.textContent), box = $('#compare .sl');
    $$('.cmp-t button').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.p, d = D[k]; box.dataset.t = '1';
        $$('.cmp-t button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        var be = $('.be', box), af = $('.af', box); be.src = '/assets/p/' + k + '-b.webp'; af.src = '/assets/p/' + k + '-a.webp'; be.alt = d[0] + ' 전 사진: ' + d[1]; af.alt = d[0] + ' 결과: 증명사진';
        $('#cpT').textContent = d[1]; $('#cpC').textContent = d[2]; $('#cpK').textContent = d[3];
        var r = $('input', box); r.value = 50; r.setAttribute('aria-label', d[0] + ' 전후 비교, 좌우로 밀기'); box.style.setProperty('--x', '50%');
      });
    });
  }

  function group(btns, fn) { btns.forEach(function (b) { b.addEventListener('click', function () { btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); fn(b); }); }); }

  /* 옷과 배경, 보정 단계 */
  var sty = $('#style');
  if (sty) {
    var g = 'w', o = 'b', bg = 'sky', rt = '1', ov = 'black', rv = 'natural', v = $('.sty-v', sty);
    var layer = function (id) {
      var im = v.querySelector('img[data-k="' + id + '"]');
      if (!im) { im = new Image(600, 800); im.dataset.k = id; im.alt = '고른 옷과 배경, 보정으로 만든 증명사진'; im.src = '/assets/p/cut-' + id + '.webp'; v.appendChild(im); }
      return im;
    };
    var paint = function () {
      var id = g + o + (rt > 1 ? rt : ''), im = layer(id); v.dataset.now = id;
      (im.complete ? Promise.resolve() : new Promise(function (r) { im.onload = im.onerror = r; })).then(function () { if (v.dataset.now === id) requestAnimationFrame(function () { $$('img', v).forEach(function (x) { x.classList.toggle('on', x === im); }); }); });
      $('#styGo').href = '/make/?outfit=' + ov + '&bg=' + bg + '&skin=' + rv + '&who=' + g;
    };
    group($$('[data-o]', sty), function (b) { o = b.dataset.o; ov = b.dataset.v; paint(); });
    group($$('[data-b]', sty), function (b) { bg = b.dataset.b; v.style.setProperty('--b', b.dataset.c); $('#style').style.setProperty('--b', b.dataset.c); paint(); });   // 구역 전체가 고른 배경지 색이 된다
    group($$('[data-r]', sty), function (b) { rt = b.dataset.r; rv = b.dataset.v; paint(); });
    group($$('[data-g]', sty), function (b) { g = b.dataset.g; $$('[data-o] img,[data-r] img', sty).forEach(function (i) { i.src = i.dataset[g]; }); paint(); });
  }

  /* 돋보기 */
  $$('[data-loupe]').forEach(function (b) {
    var gl = document.createElement('span'), im = $('img', b), Z = 2.3; gl.className = 'gl'; b.appendChild(gl);
    function mv(e) {
      var r = im.getBoundingClientRect(), bw = parseFloat(getComputedStyle(im).borderLeftWidth) || 0, x = e.clientX - r.left, y = e.clientY - r.top, w = r.width - bw * 2, h = r.height - bw * 2;
      if (x < 0 || y < 0 || x > r.width || y > r.height) { b.classList.remove('on'); return; }
      gl.style.backgroundImage = 'url(' + b.dataset.loupe + ')'; gl.style.backgroundSize = w * Z + 'px ' + h * Z + 'px'; gl.style.left = x + 'px'; gl.style.top = y + 'px'; gl.style.backgroundPosition = -((x - bw) * Z - 84) + 'px ' + -((y - bw) * Z - 84) + 'px'; b.classList.add('on');
    }
    b.addEventListener('pointermove', mv); b.addEventListener('pointerdown', mv);
    b.addEventListener('pointerleave', function () { b.classList.remove('on'); });
  });

  /* 얼굴 특징을 하나씩 짚는다 */
  var lk = $('#lk');
  if (lk) {
    var li = $$('.like-l li', lk), all = $$('g[data-k]', lk), at = -1, tm = 0;
    var go = function () {
      at++;
      if (at >= li.length) { all.forEach(function (x) { x.classList.add('on'); x.classList.remove('cur'); }); tm = setTimeout(function () { at = -1; all.forEach(function (x) { x.classList.remove('on'); }); li.forEach(function (x) { x.classList.remove('on'); }); go(); }, 4200); return; }
      var k = li[at].dataset.k; li[at].classList.add('on');
      all.forEach(function (x) { x.classList.toggle('cur', x.dataset.k === k); if (x.dataset.k === k) x.classList.add('on'); });
      tm = setTimeout(go, 1500);
    };
    if (calm || !window.IntersectionObserver) { li.concat(all).forEach(function (x) { x.classList.add('on'); }); }
    else new IntersectionObserver(function (es) { if (es[0].isIntersecting) { if (!tm) go(); } else { clearTimeout(tm); tm = 0; at = -1; li.concat(all).forEach(function (x) { x.classList.remove('on', 'cur'); }); } }, { threshold: .3 }).observe(lk);
  }

  /* 올려 둔 사진이 있으면 이어서 맡기기 */
  if (!/^\/(make|order)\//.test(location.pathname)) AH.get('draft').then(function (d) {
    var ob = {}; try { ob = JSON.parse(AH.ls('ah:ob') || '{}') || {}; if (sessionStorage.getItem('ah:x')) return; } catch (e) {}
    var n = d && d.files && Date.now() - d.at < 7 * 864e5 ? d.files.length : 0, mid = /^(outfit|bg|skin|photo|sum)$/.test(ob.q) && Date.now() - ob.t < 7 * 864e5; if (!n && !mid) return;      // 사진을 올려 두었거나, 옷을 고르던 중이면
    var f = n ? d.files.filter(function (x) { return !x.raw; })[0] : 0, u = f ? URL.createObjectURL(AH.blob(f)) : '', el = document.createElement('div');
    el.className = 'resume-bar'; el.setAttribute('role', 'status');
    el.innerHTML = (u ? '<img src="' + u + '" alt="">' : '') + '<span>' + (n ? '올려 둔 사진 ' + n + '장이 있어요' : '고르던 증명사진이 있어요') + '</span><a class="btn btn-b" href="/make/">' + (n ? '이어서 맡기기' : '이어서 고르기') + '</a><button type="button" class="x" aria-label="닫기">×</button>';
    document.body.appendChild(el);
    $('.x', el).addEventListener('click', function () { el.remove(); try { sessionStorage.setItem('ah:x', '1'); } catch (e) {} });
  });
})();

/* 방문 통계: 들어옴, 보는 동안 30초마다 머묾, 나감. 이 브라우저의 무작위 번호와 본 쪽 주소(물음표 뒤는 뺌), 들어온 사이트 이름만 보낸다.
   사진, 이름, 메일, 주문번호는 보내지 않는다. 대표의 실시간 현황판(aimarker.kr/live)이 읽으며, 실패해도 화면에는 영향이 없다 */
(function () {
  try {
    if (window.__lvOn) return; window.__lvOn = 1;
    var U = 'https://script.google.com/macros/s/AKfycbynqa4gSpMjYlnOHPH6xaM3d2vys7aVMJHLuxQL_9osna0026p-Z6uywH2d4d0fzUbK_w/exec';
    var d = document, l = location, nav = navigator, S = null, host = l.hostname.replace(/^www\./, '');
    if (host !== 'aihuman.ai.kr' || nav.webdriver || /bot|crawl|spider|slurp|lighthouse|headless|facebookexternalhit|yeti|daumoa/i.test(nav.userAgent || '')) return;
    try { S = window.localStorage; } catch (e) { S = null; }
    var gt = function (k) { try { return S ? S.getItem(k) : null; } catch (e) { return null; } }, st = function (k, v) { try { if (S) S.setItem(k, v); } catch (e) { /* 무시 */ } };
    var v = gt('lv_id'), f = 0; if (!v) { v = (Math.random().toString(36).slice(2, 10) + Date.now().toString(36)).slice(0, 16); f = 1; }
    var day = new Date(Date.now() + 324e5).toISOString().slice(0, 10), n = gt('lv_day') !== day ? 1 : 0, rf = '';
    try { rf = d.referrer ? new URL(d.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) { rf = ''; } if (rf === host) rf = '';
    var send = function (t, x) {
      var q = U + '?a=h&t=' + t + '&s=' + encodeURIComponent(host) + '&v=' + v + '&p=' + encodeURIComponent(l.pathname.slice(0, 80)) + (x || '');
      try { if (nav.sendBeacon && nav.sendBeacon(q)) return; } catch (e) { /* 아래로 */ }
      try { fetch(q, { method: 'POST', mode: 'no-cors', keepalive: true }); } catch (e) { /* 무시 */ }
    };
    var c = 0, timer = 0, on = false;
    var beat = function () { if (d.visibilityState !== 'visible') return; if (++c > 120) { clearInterval(timer); return; } send('h'); };
    var start = function () { if (on) return; on = true; if (f) st('lv_id', v); if (n) st('lv_day', day); send('v', '&n=' + n + '&f=' + f + '&r=' + encodeURIComponent(rf)); timer = setInterval(beat, 30000); };
    d.addEventListener('visibilitychange', function () { if (on) send(d.visibilityState === 'visible' ? 'h' : 'x'); });
    addEventListener('pagehide', function () { if (!on && !d.prerendering) start(); if (on) send('x'); });
    var go = function () { setTimeout(start, 300); }, ready = function () { if (d.prerendering) d.addEventListener('prerenderingchange', go, { once: true }); else go(); };
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ready); else ready();
  } catch (e) { /* 통계 실패는 무시 */ }
})();
