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

  /* 옷과 배경, 피부 보정 */
  var sty = $('#style');
  if (sty) {
    var g = 'w', o = 'a', bg = 'sky', rt = '1', v = $('.sty-v', sty), OUT = { a: 'suit', s: 'shirt', k: 'knit' }, SK = { 0: 'raw', 1: 'natural', 2: 'smooth' };
    var layer = function (id, src, cls) {
      var im = v.querySelector('img[data-k="' + id + '"]');
      if (!im) { im = new Image(600, 800); im.dataset.k = id; im.alt = cls ? '' : '고른 옷과 배경으로 만든 증명사진'; if (cls) im.className = cls; im.src = src; v.appendChild(im); }
      return im;
    };
    var paint = function () {
      var id = g + o, L = [layer(id, '/assets/p/cut-' + id + '.webp', '')], tag = id + bg + rt;
      if (rt !== '0') L.push(layer('rt' + rt + '-' + id, '/assets/p/rt' + rt + '-' + id + '.webp', 'rt'));
      v.dataset.now = tag;
      Promise.all(L.map(function (x) { return x.complete ? 1 : new Promise(function (r) { x.onload = x.onerror = r; }); })).then(function () { if (v.dataset.now === tag) $$('img', v).forEach(function (x) { x.classList.toggle('on', L.indexOf(x) >= 0); }); });
      $('#styGo').href = '/make/?outfit=' + OUT[o] + '&bg=' + bg + '&skin=' + SK[rt];
    };
    group($$('[data-o]', sty), function (b) { o = b.dataset.o; paint(); });
    group($$('[data-b]', sty), function (b) { bg = b.dataset.b; v.style.setProperty('--b', b.dataset.c); $('#style').style.setProperty('--b', b.dataset.c); paint(); });   // 구역 전체가 고른 배경지 색이 된다
    group($$('[data-r]', sty), function (b) { rt = b.dataset.r; paint(); });
    group($$('[data-g]', sty), function (b) { g = b.dataset.g; $$('[data-o] img', sty).forEach(function (i) { i.src = i.dataset[g]; }); paint(); });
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
    if (!d || !d.files || !d.files.length || Date.now() - d.at > 7 * 864e5 || sessionStorage.getItem('ah:x')) return;
    var f = d.files.filter(function (x) { return !x.raw; })[0], u = f ? URL.createObjectURL(AH.blob(f)) : '', el = document.createElement('div');
    el.className = 'resume-bar'; el.setAttribute('role', 'status');
    el.innerHTML = (u ? '<img src="' + u + '" alt="">' : '') + '<span>올려 둔 사진 ' + d.files.length + '장이 있어요</span><a class="btn btn-b" href="/make/">이어서 맡기기</a><button type="button" class="x" aria-label="닫기">×</button>';
    document.body.appendChild(el);
    $('.x', el).addEventListener('click', function () { el.remove(); try { sessionStorage.setItem('ah:x', '1'); } catch (e) {} });
  });
})();
