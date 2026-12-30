/* AI휴먼 첫 화면 무대
   1) 시연: 평소 사진 1장 위로 빛이 지나가면 증명사진이 되고, 얼굴은 멈춘 채 옷과 배경만 바뀌며 10장이 쌓인다
   2) 내 사진: 고른 사진을 이 기기 안에서 증명사진 틀에 맞춰 같은 흐름으로 보여 주고, 그 자리에서 맡기게 한다. 사진은 밖으로 나가지 않는다 */
(function () {
  'use strict';
  var S = document.getElementById('stg'); if (!S || !window.AH) return;
  var $ = function (s, e) { return (e || S).querySelector(s); }, $$ = function (s, e) { return Array.prototype.slice.call((e || S).querySelectorAll(s)); };
  var D = JSON.parse($('#stgD').textContent), calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var fr = $('.stg-f'), be = $('.stg-be'), lay = $('.stg-ly'), ray = $('.stg-ray'), fla = $('.stg-fl'), cap = $('.stg-cap'), same = $('.stg-same'), inI = $('.stg-in img'), inC = $('.stg-in figcaption'), num = $('.stg-n'), lab = $('.stg-c span'), slots = $$('.stg-sl li'), who = $$('.stg-who button'), offer = document.getElementById('stgO'), hero = document.getElementById('hero'), msg = $('.stg-msg');
  var run = 0, mode = 'demo', at = 0, seen = false, hold = 0, urls = [], me = null;
  var W = 540, H = 720;

  /* ---------- 공통 움직임 ---------- */
  function wait(id, ms) { return new Promise(function (ok, no) { var left = ms, t0 = performance.now(); (function tick() { if (id !== run) return no(new Error('stop')); var n = performance.now(), idle = !seen || document.hidden || performance.now() < hold; if (!idle) left -= Math.min(120, n - t0); t0 = n; if (left <= 0) ok(); else setTimeout(tick, Math.min(60, Math.max(8, left))); })(); }); }
  function sweep(id, ms, back) {
    return new Promise(function (ok, no) {
      var t0 = performance.now(), im = $$('img', lay)[0]; ray.classList.add('on');
      (function f(n) {
        if (id !== run) { ray.classList.remove('on'); return no(new Error('stop')); }
        var u = Math.min(1, Math.max(0, (n - t0) / ms)), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, x = (back ? 1 - e : e) * 100;
        ray.style.left = x + '%'; if (im) im.style.clipPath = 'inset(0 ' + (100 - x) + '% 0 0)';
        if (u < 1) requestAnimationFrame(f); else { ray.classList.remove('on'); if (im) im.style.clipPath = ''; ok(); }
      })(t0);
    });
  }
  function show(i) { $$('img', lay).forEach(function (x, k) { x.classList.toggle('on', k === i); }); slots.forEach(function (s, k) { s.classList.toggle('cur', k === i && s.classList.contains('on')); }); }
  function flash() { if (fla.animate) fla.animate([{ opacity: .9 }, { opacity: 0 }], { duration: 230, easing: 'ease-out' }); }
  function fly(i, src) {
    var li = slots[i], a = fr.getBoundingClientRect(), b = li.getBoundingClientRect(), put = function () { li.innerHTML = '<button type="button" data-i="' + i + '" aria-label="' + (i + 1) + '번 사진 크게 보기"><img src="' + src + '" alt=""></button>'; li.classList.add('on'); num.textContent = i + 1; };
    if (!fr.animate || !b.width || b.top > innerHeight + 200 || a.bottom < -200) return put();
    var g = S.getBoundingClientRect(), c = new Image(); c.src = src; c.alt = ''; c.className = 'stg-ghost'; c.style.cssText = 'left:' + (a.left - g.left) + 'px;top:' + (a.top - g.top) + 'px;width:' + a.width + 'px;height:' + a.height + 'px'; S.appendChild(c);
    var k = b.width / a.width, an = c.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (b.left - a.left) + 'px,' + (b.top - a.top) + 'px) scale(' + k + ')', opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.3,.7,.2,1)' });
    an.onfinish = an.oncancel = function () { c.remove(); put(); };
  }
  function clear() { slots.forEach(function (s) { s.innerHTML = ''; s.className = ''; }); num.textContent = '0'; S.classList.remove('end', 'did'); hero.classList.remove('got'); offer.hidden = true; pin(false); same.classList.remove('on'); cap.textContent = ''; $$('.stg-ghost').forEach(function (x) { x.remove(); }); }
  function layers(list) { lay.innerHTML = list.map(function (x) { return '<img src="' + x[0] + '" alt="" width="480" height="640">'; }).join(''); return Promise.all($$('img', lay).map(function (im) { return im.decode ? im.decode().catch(function () {}) : 0; })); }
  function finish(list) { cap.textContent = list[0][1]; same.classList.add('on'); S.classList.add('did', 'end'); }

  /* ---------- 흐름: 빛이 지나감 → 찍힐 때마다 한 장씩 쌓임 → 10장 ---------- */
  function play(id, list) {
    var gap = mode === 'me' ? 330 : 440;
    return wait(id, mode === 'me' ? 250 : 1000).then(function () { cap.textContent = ''; $$('img', lay)[0].classList.add('on'); return sweep(id, 1250); })
      .then(function () { S.classList.add('did'); same.classList.add('on'); cap.textContent = list[0][1]; return wait(id, 700); })
      .then(function () {
        var i = 0;
        return (function next() {
          if (i >= list.length) return Promise.resolve();
          if (i) { flash(); show(i); cap.textContent = list[i][1]; } fly(i, list[i][2] || list[i][0]); i++;
          return wait(id, gap).then(next);
        })();
      }).then(function () { return wait(id, 420); }).then(function () { S.classList.add('end'); if (mode === 'me') { show(1); cap.textContent = list[1][1]; } });
  }

  /* ---------- 시연 ---------- */
  function demo(k) {
    var id = ++run, p = D[k];
    who.forEach(function (b, i) { b.setAttribute('aria-pressed', i === k); });
    Promise.all([dec(p.b), dec(p.n)]).then(function () { if (id === run) start(id, k, p); });   // 사진이 준비된 다음에 바꿔서 빈 화면이 보이지 않게 한다
  }
  function dec(u) { var i = new Image(); i.src = u; return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); }
  function start(id, k, p) {
    at = k; mode = 'demo'; clear(); S.classList.remove('me', 'work'); offer.hidden = true;
    be.src = p.b; be.alt = p.t; inI.src = p.n; inI.alt = '올린 사진 예시: ' + p.t; inC.textContent = '올린 사진 1장'; lab.textContent = '받는 사진'; lay.innerHTML = '';
    if (calm) return layers(p.r).then(function () { if (id !== run) return; $$('img', lay)[0].classList.add('on'); p.r.forEach(function (x, i) { slots[i].innerHTML = '<button type="button" data-i="' + i + '" aria-label="' + (i + 1) + '번 사진 크게 보기"><img src="' + x[0] + '" alt=""></button>'; slots[i].classList.add('on'); }); num.textContent = p.r.length; finish(p.r); });
    layers(p.r).then(function () { if (id === run) return play(id, p.r); }).then(function () { return wait(id, 3600); }).then(function () { demo((k + 1) % D.length); }).catch(function () {});
    var nx = D[(k + 1) % D.length]; setTimeout(function () { if (id === run) [nx.b, nx.n].concat(nx.r.map(function (x) { return x[0]; })).forEach(function (u) { new Image().src = u; }); }, 2600);
  }
  who.forEach(function (b, i) { b.addEventListener('click', function () { demo(i); }); });
  $('.stg-sl').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var i = +b.dataset.i, L = mode === 'me' && me ? me.list : D[at].r; hold = performance.now() + 6000; show(i); cap.textContent = L[i][1]; });

  /* ---------- 내 사진 ---------- */
  var BG = [['#FCFCFD', '흰색'], ['#BBD7F0', '하늘색'], ['#C9CFD9', '회색'], ['#EADFCE', '크림'], ['#F1D3D5', '연분홍']], PLAN = [['s', 0], ['s', 1], ['s', 2], ['w', 1], ['w', 2], ['k', 3], ['k', 4], ['s', 3], ['w', 4], ['k', 0]], FIT = { s: '정장', w: '셔츠', k: '니트' };
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function box(a, w, h, r) {   // 가로세로로 나눈 평균 흐림
    var t = new Float32Array(a.length), o = new Float32Array(a.length), x, y, s, i;
    for (y = 0; y < h; y++) { s = 0; i = y * w; for (x = -r; x <= r; x++) s += a[i + Math.min(w - 1, Math.max(0, x))]; for (x = 0; x < w; x++) { t[i + x] = s / (2 * r + 1); s += a[i + Math.min(w - 1, x + r + 1)] - a[i + Math.max(0, x - r)]; } }
    for (x = 0; x < w; x++) { s = 0; for (y = -r; y <= r; y++) s += t[Math.min(h - 1, Math.max(0, y)) * w + x]; for (y = 0; y < h; y++) { o[y * w + x] = s / (2 * r + 1); s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; } }
    return o;
  }
  /* 얼굴을 증명사진 자리에 맞춰 옮기고, 배경을 지우고, 밝기와 색을 고른다 */
  function build(src, f, mask) {
    var sw = src.width, sh = src.height, ex = (f.re[0] + f.le[0]) / 2 * sw, ey = (f.re[1] + f.le[1]) / 2 * sh, mx = f.mouth[0] * sw, my = f.mouth[1] * sh, d = Math.max(4, Math.hypot(mx - ex, my - ey)), dx = (f.le[0] - f.re[0]) * sw, dy = (f.le[1] - f.re[1]) * sh;
    var ang = Math.max(-.42, Math.min(.42, Math.atan2(dy, dx))), s = Math.sqrt((.182 * H / d) * (.47 * W / Math.max(8, f.w * sw))), tx = W / 2, ty = .402 * H, cx = ex * .55 + mx * .45;
    var top = ty - ey * s; if (top > 0) ty -= Math.min(top + 4, .13 * H);     // 머리 위가 잘린 사진은 위로 붙인다
    var put = function (im) { var c = cv(W, H), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.translate(tx, ty); g.rotate(-ang); g.scale(s, s); g.drawImage(im, 0, 0, im.width, im.height, -cx, -ey, sw, sh); return g; };
    var P = put(src).getImageData(0, 0, W, H), p = P.data, n = W * H, i, L = [[], [], []];
    for (var y = Math.round(.45 * H); y < .56 * H; y += 3) for (var x = Math.round(.36 * W); x < .64 * W; x += 3) { i = (y * W + x) * 4; if (p[i + 3] > 200) { L[0].push(p[i]); L[1].push(p[i + 1]); L[2].push(p[i + 2]); } }
    var gn = [224, 186, 164].map(function (t, k) { var q = L[k].sort(function (a, b) { return a - b; }), m = q.length ? q[q.length >> 1] : t; return 1 + (Math.min(1.7, Math.max(.72, t / Math.max(1, m))) - 1) * .6; });
    var al = null;
    if (mask) {
      var M = put(mask).getImageData(0, 0, W, H).data, g = new Float32Array(n), a = new Float32Array(n), ga = new Float32Array(n), gg = new Float32Array(n), r = 7, e = 2e-4;
      for (i = 0; i < n; i++) { g[i] = (p[i * 4] * .3 + p[i * 4 + 1] * .59 + p[i * 4 + 2] * .11) / 255; a[i] = M[i * 4 + 3] ? M[i * 4] / 255 : 0; ga[i] = g[i] * a[i]; gg[i] = g[i] * g[i]; }
      var mg = box(g, W, H, r), ma = box(a, W, H, r), mga = box(ga, W, H, r), mgg = box(gg, W, H, r), A = new Float32Array(n), B = new Float32Array(n);
      for (i = 0; i < n; i++) { A[i] = (mga[i] - mg[i] * ma[i]) / (mgg[i] - mg[i] * mg[i] + e); B[i] = ma[i] - A[i] * mg[i]; }
      A = box(A, W, H, r); B = box(B, W, H, r); al = new Uint8ClampedArray(n);
      for (i = 0; i < n; i++) al[i] = Math.max(0, Math.min(1, (A[i] * g[i] + B[i] - .2) / .68)) * 255;
    }
    for (i = 0; i < n; i++) { var k = i * 4; for (var c = 0; c < 3; c++) p[k + c] = 255 * Math.pow(Math.min(1, p[k + c] / 255 * gn[c]), .97); if (al) p[k + 3] = Math.min(p[k + 3], al[i]); }
    var o = cv(W, H); o.getContext('2d').putImageData(P, 0, 0); return { cut: o, clean: !!al };
  }
  /* 옷 자리는 흐린 천으로 가려 두고, 만들 때 입힌다고 알린다 */
  function soft(fit, bg) {
    var w = 45, h = 60, c = cv(w, h), g = c.getContext('2d'), poly = function (q, col) { g.fillStyle = col; g.beginPath(); q.forEach(function (z, i) { g[i ? 'lineTo' : 'moveTo'](z[0] * w, z[1] * h); }); g.fill(); };
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    var sho = [[-.05, .86], [.12, .8], [.33, .73], [.67, .73], [.88, .8], [1.05, .86], [1.05, 1.1], [-.05, 1.1]];
    if (fit === 's') { poly(sho, '#1B2036'); poly([[.35, .7], [.65, .7], [.57, 1.05], [.43, 1.05]], '#F6F7FA'); }
    else if (fit === 'w') { poly(sho, '#F4F6FA'); poly([[.36, .72], [.5, .8], [.64, .72], [.6, .86], [.5, .82], [.4, .86]], '#DDE3EE'); }
    else { poly(sho, bg === BG[3][0] ? '#27304C' : '#E9E1D5'); }
    var d = cv(21, 28), q = d.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, 0, 0, 21, 28); for (var z = 2; d.width < W; z++) { var e = cv(d.width * 2, d.height * 2), t = e.getContext('2d'); t.imageSmoothingQuality = 'high'; t.drawImage(d, 0, 0, e.width, e.height); d = e; } return d;   // 두 배씩 키우면 매끈하게 흐려진다
  }
  function comp(cut, clean, fit, bgi, w, h) {
    var c = cv(w, h), g = c.getContext('2d'), bg = BG[bgi][0]; g.imageSmoothingQuality = 'high'; g.fillStyle = bg; g.fillRect(0, 0, w, h);
    var l = g.createRadialGradient(w / 2, h * .34, 0, w / 2, h * .34, h * .75); l.addColorStop(0, 'rgba(255,255,255,.42)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, w, h);
    g.drawImage(cut, 0, 0, w, h); if (!clean) return c;
    var v = cv(w, h), q = v.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(soft(fit, bg), 0, 0, w, h); q.fillStyle = 'rgba(255,255,255,.10)'; q.fillRect(0, 0, w, h);
    q.globalCompositeOperation = 'destination-in'; var m = q.createLinearGradient(0, h * .705, 0, h * .79); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, '#000'); q.fillStyle = m; q.fillRect(0, 0, w, h); g.drawImage(v, 0, 0); return c;
  }
  function url(c) { return new Promise(function (ok) { c.toBlob(function (b) { var u = b ? URL.createObjectURL(b) : c.toDataURL('image/jpeg', .9); urls.push(u); ok(u); }, 'image/jpeg', .92); }); }
  function say(t) { msg.textContent = t || ''; msg.hidden = !t; }
  function scanning(id) { ray.classList.add('on'); var t0 = performance.now(); (function f(n) { if (id !== run || !S.classList.contains('work')) return; var u = ((n - t0) / 1500) % 2; u = u > 1 ? 2 - u : u; ray.style.left = (u * u * (3 - 2 * u) * 100) + '%'; requestAnimationFrame(f); })(t0); }
  function mine(files) {
    var fs = Array.prototype.filter.call(files || [], AH.isPhoto).slice(0, AH.maxFiles); if (!fs.length) return;
    var id = ++run; mode = 'me'; me = null; hold = 0; clear(); urls.forEach(function (u) { try { URL.revokeObjectURL(u); } catch (e) {} }); urls = []; offer.hidden = true; lay.innerHTML = ''; S.classList.add('me', 'work'); who.forEach(function (b) { b.setAttribute('aria-pressed', false); });
    say('사진을 불러오고 있어요'); inC.textContent = '내 사진'; lab.textContent = '미리보기'; S.scrollIntoView({ block: innerHeight < 760 ? 'start' : 'center', behavior: calm ? 'auto' : 'smooth' });
    var stop = function () { if (id !== run) throw new Error('stop'); }, bm, face, list;
    AH.pack(fs).then(function (r) { stop(); AH.set('draft', { files: r, at: Date.now() }); if (r[0].raw) throw new Error('raw'); return AH.bmp(AH.blob(r[0])); }).then(function (b) {
      stop(); var k = Math.min(1, 1400 / Math.max(b.width, b.height)); bm = cv(Math.round(b.width * k), Math.round(b.height * k)); bm.getContext('2d').drawImage(b, 0, 0, bm.width, bm.height); b.close && b.close(); return url(bm);
    }).then(function (u) { stop(); inI.src = u; inI.alt = '내가 올린 사진'; be.src = u; be.alt = ''; scanning(id); say('얼굴을 찾고 있어요'); return AHFace.find(bm); }).then(function (f) {
      stop(); if (!f) throw new Error('face'); face = f; var a = build(bm, f, null).cut; return url(a).then(function (u) { stop(); be.src = u; say('배경을 정리하고 있어요'); return AHFace.mask(bm).catch(function () { return null; }); });
    }).then(function (m) {
      stop(); var r = build(bm, face, m); say('10장으로 나누고 있어요');
      return Promise.all(PLAN.map(function (q) { var c = comp(r.cut, r.clean, q[0], q[1], W, H); return url(c).then(function (u) { var t = cv(180, 240); t.getContext('2d').drawImage(c, 0, 0, 180, 240); return url(t).then(function (v) { return [u, FIT[q[0]] + ', ' + BG[q[1]][1] + ' 배경', v]; }); }); }));
    }).then(function (l) { stop(); list = l; me = { list: l }; return layers(l); }).then(function () { stop(); S.classList.remove('work'); ray.classList.remove('on'); say(''); seen = true; return calm ? (l0(list), 0) : play(id, list); }).then(function () { if (id === run) done(); }).catch(function (e) {
      if (id !== run || e.message === 'stop') return; S.classList.remove('work'); ray.classList.remove('on');
      if (e.message === 'face') { say(''); offer.querySelector('h2').textContent = '얼굴이 잘 보이지 않아요'; offer.querySelector('p').textContent = '정면을 보고 얼굴이 크게 나온 사진이면 미리 볼 수 있어요. 이 사진 그대로 맡겨도 사람이 직접 확인해요.'; offer.hidden = false; hero.classList.add('got'); return; }
      say('사진은 잘 받았어요. 맡기기 화면으로 갈게요.'); setTimeout(function () { location.href = '/make/?pack=premium'; }, 900);
    });
  }
  function l0(list) { $$('img', lay)[0].classList.add('on'); list.forEach(function (x, i) { slots[i].innerHTML = '<button type="button" data-i="' + i + '" aria-label="' + (i + 1) + '번 사진 크게 보기"><img src="' + x[2] + '" alt=""></button>'; slots[i].classList.add('on'); }); num.textContent = list.length; finish(list); }
  function done() {
    offer.querySelector('h2').textContent = '이 얼굴 그대로, 정장까지 입혀 드릴게요'; offer.querySelector('p').textContent = '지금 보신 건 배경과 구도, 밝기만 맞춘 미리보기예요. 정장과 조명, 피부 보정까지 끝낸 사진을 늦어도 ' + AH.due() + '까지 보내 드려요.';
    offer.hidden = false; hero.classList.add('got'); pin(true); var r = offer.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 60) scrollBy({ top: r.top < 60 ? r.top - 90 : Math.min(r.bottom - innerHeight + 14, Math.max(0, S.getBoundingClientRect().top - 66)), behavior: calm ? 'auto' : 'smooth' });
  }

  /* 휴대폰에서는 아래 고정 단추가 바로 이 사진으로 맡기는 단추가 된다 */
  var dk = document.getElementById('dock'), dk0 = dk ? dk.innerHTML : '';
  function pin(on) { if (!dk || dk.classList.contains('pin') === on) return; dk.classList.toggle('pin', on); if (on) { var p = AH.packs.premium; dk.innerHTML = '<p>내 얼굴 그대로 ' + p.n + '장<b>' + AH.won(p.price) + '</b></p><a class="btn btn-b" href="/make/?pack=premium">이 사진으로 받기</a>'; } else dk.innerHTML = dk0; }

  /* 사진 고르기 단추 */
  var pk = document.createElement('input'); pk.type = 'file'; pk.accept = 'image/*,.heic,.heif'; pk.multiple = true; pk.hidden = true; document.body.appendChild(pk);
  pk.addEventListener('change', function () { var f = Array.prototype.slice.call(pk.files || []); pk.value = ''; mine(f); });
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-try]'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); try { AHFace.load().catch(function () {}); AHFace.warm(); } catch (x) {} pk.click(); });
  ['dragover', 'drop'].forEach(function (n) { S.addEventListener(n, function (e) { e.preventDefault(); if (n === 'drop' && e.dataTransfer) mine(e.dataTransfer.files); }); });
  window.AHStage = { mine: mine, demo: demo };

  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: .15 }).observe(S); else seen = true;
  demo(0);
})();
