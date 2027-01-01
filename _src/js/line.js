/* 오늘증명 첫 화면: 사람들이 한 줄로 서 있고, 가운데로 온 사람이 그 자리에서 부드럽게 증명사진으로 바뀐다.
   선이나 번쩍임 없이, 눈코입 자리를 맞춘 채 고개가 정면으로 돌아오며 스며든다. 두 얼굴이 겹쳐 보이는 순간이 없다 */
(function () {
  'use strict';
  var L = document.getElementById('line'); if (!L) return;
  var T = L.querySelector('.ln-t'), C = Array.prototype.slice.call(T.children), N = +L.dataset.n, k = +L.dataset.k, seen = true, calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var MOVE = 900, LOOK = 360, MELT = 1300, REST = 1150, SOFT = 60, WP = window.AHMelt ? AHMelt.WP : {};
  function mask(el, m) { var a = el.querySelector('.a'); if (!a) return; var g = m == null ? '' : 'linear-gradient(100deg,#000 ' + m + '%,transparent ' + (m + SOFT) + '%)'; a.style.webkitMaskImage = g; a.style.maskImage = g; }
  var G = !calm && window.AHMelt && AHMelt();   // 얼굴 자리를 맞춰 가며 바꾸는 그림판 (melt.js)
  function pics(el) { return Array.prototype.slice.call(el.querySelectorAll('.b img,.a img')); }
  function ready(el) { pics(el).forEach(function (im) { if (im.decode) im.decode().catch(function () {}); }); }
  function put(slide) {
    L.classList.toggle('jump', !slide); T.style.setProperty('--k', k);
    C.forEach(function (c, i) { c.classList.toggle('now', i === k); c.classList.toggle('done', i < k); c.classList.toggle('end', i < k); });
    if (!slide) { void L.offsetWidth; L.classList.remove('jump'); }
  }
  /* 화면 밖이거나 다른 탭이면 기다린다 */
  function wait(ms, fn) { setTimeout(function again() { if (!seen || document.hidden) return setTimeout(again, 260); fn(); }, ms); }
  function melt(el, fn) {
    var t0, d = G && G.ok() && WP[el.dataset.p], p = pics(el), r = 0;
    if (d && p.length === 2 && p[0].naturalWidth && p[1].naturalWidth) { try { G.load(d, p[0], p[1]); G.draw(0); r = parseFloat(getComputedStyle(p[0].parentNode).borderTopLeftRadius) || 0; el.appendChild(G.c); el.classList.add('mx'); } catch (e) { d = null; } } else d = null;
    if (!d) mask(el, -SOFT);
    el.classList.add('done'); setTimeout(function () { L.classList.add('on'); }, MELT * .42); t0 = performance.now();
    (function f(n) {
      var u = Math.min(1, Math.max(0, (n - t0) / MELT)), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      if (d && G.ok()) { G.draw(e); G.c.style.borderRadius = (r + (2 - r) * e) + 'px'; } else if (!d) mask(el, -SOFT + (100 + SOFT) * e);
      if (u < 1) return requestAnimationFrame(f);
      el.classList.add('end'); if (d) { el.classList.remove('mx'); requestAnimationFrame(function () { requestAnimationFrame(function () { if (G.c.parentNode === el) el.removeChild(G.c); }); }); } else mask(el, null);
      fn();
    })(t0);
  }
  function turn() {
    melt(C[k], function () {
      wait(REST, function () {
        if (k >= 2 * N) { k -= N; put(false); C[k].classList.add('done', 'end'); void L.offsetWidth; }     // 한 바퀴 돌면 똑같은 모습의 앞자리로 조용히 돌아간다
        k++; L.classList.remove('on'); put(true); ready(C[k]); wait(MOVE + LOOK, turn);
      });
    });
  }
  put(false); if (calm) { C[k].classList.add('done', 'end'); L.classList.add('on'); return; }
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: .15 }).observe(L);
  ready(C[k]); wait(700, turn);
})();
