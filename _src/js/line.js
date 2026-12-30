/* 오늘증명 첫 화면: 사람들이 한 줄로 서 있고, 가운데로 온 사람이 그 자리에서 부드럽게 증명사진으로 바뀐다.
   선이나 번쩍임 없이 넓게 번지는 가장자리로 스며들게 하고, 얼굴 위치가 같아서 옷과 배경, 빛만 달라져 보인다 */
(function () {
  'use strict';
  var L = document.getElementById('line'); if (!L) return;
  var T = L.querySelector('.ln-t'), C = Array.prototype.slice.call(T.children), N = +L.dataset.n, k = +L.dataset.k, seen = true, calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var MOVE = 900, LOOK = 360, MELT = 1150, REST = 1150, SOFT = 60;
  function mask(el, m) { var a = el.querySelector('.a'); if (!a) return; var g = m == null ? '' : 'linear-gradient(100deg,#000 ' + m + '%,transparent ' + (m + SOFT) + '%)'; a.style.webkitMaskImage = g; a.style.maskImage = g; }
  function put(slide) {
    L.classList.toggle('jump', !slide); T.style.setProperty('--k', k);
    C.forEach(function (c, i) { c.classList.toggle('now', i === k); c.classList.toggle('done', i < k); c.classList.toggle('end', i < k); });
    if (!slide) { void L.offsetWidth; L.classList.remove('jump'); }
  }
  /* 화면 밖이거나 다른 탭이면 기다린다 */
  function wait(ms, fn) { setTimeout(function again() { if (!seen || document.hidden) return setTimeout(again, 260); fn(); }, ms); }
  function melt(el, fn) {
    var t0 = performance.now(); mask(el, -SOFT); el.classList.add('done'); setTimeout(function () { L.classList.add('on'); }, MELT * .42);
    (function f(n) {
      var u = Math.min(1, Math.max(0, (n - t0) / MELT)), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; mask(el, -SOFT + (100 + SOFT) * e);
      if (u < 1) requestAnimationFrame(f); else { mask(el, null); el.classList.add('end'); fn(); }
    })(t0);
  }
  function turn() {
    melt(C[k], function () {
      wait(REST, function () {
        if (k >= 2 * N) { k -= N; put(false); C[k].classList.add('done', 'end'); void L.offsetWidth; }     // 한 바퀴 돌면 똑같은 모습의 앞자리로 조용히 돌아간다
        k++; L.classList.remove('on'); put(true); wait(MOVE + LOOK, turn);
      });
    });
  }
  put(false); if (calm) { C[k].classList.add('done', 'end'); L.classList.add('on'); return; }
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: .15 }).observe(L);
  wait(700, turn);
})();
