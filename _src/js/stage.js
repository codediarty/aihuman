/* 오늘증명 첫 화면: 폰으로 찍은 사진 한 장 위로 빛이 지나가면 증명사진으로 싹 바뀐다. 얼굴 자리는 그대로여서 옷과 배경, 빛만 바뀌는 것이 보인다 */
(function () {
  'use strict';
  var S = document.getElementById('stg'); if (!S) return;
  var $ = function (s) { return S.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(S.querySelectorAll(s)); };
  var D = JSON.parse($('#stgD').textContent), calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var F = $('#stgF'), be = $('.be'), af = $('.af'), who = $$('.stg-who button'), ks = $$('.stg-k li'), run = 0, at = 0, seen = true;
  function set(x) {
    F.style.setProperty('--x', x + '%'); F.dataset.s = x < 14 ? 'b' : x > 86 ? 'a' : 'm';
    ks.forEach(function (k, i) { k.classList.toggle('on', x >= 26 + i * 22); });
  }
  /* 화면 밖이거나 다른 탭이면 시간이 멈춘다 */
  function wait(id, ms) { return new Promise(function (ok, no) { var t0 = performance.now(); (function tick() { if (id !== run) return no(); var n = performance.now(); if (seen && !document.hidden) ms -= Math.min(150, n - t0); t0 = n; if (ms <= 0) ok(); else setTimeout(tick, Math.min(80, Math.max(8, ms))); })(); }); }
  function sweep(id, from, ms) {
    return new Promise(function (ok, no) {
      var t0 = performance.now(); F.classList.add('go');
      (function f(n) {
        if (id !== run) { F.classList.remove('go'); return no(); }
        var u = Math.min(1, Math.max(0, (n - t0) / ms)), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; set(from + (100 - from) * e);
        if (u < 1) return requestAnimationFrame(f);
        F.classList.remove('go'); if (F.animate) F.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.022)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' }); ok();
      })(t0);
    });
  }
  function ready(u) { var i = new Image(); i.src = u; return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); }
  function put(k, x) { be.src = D[k].b; af.src = D[k].a; be.alt = '전 사진: ' + D[k].t; set(x); return Promise.all([be, af].map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })); }
  function go(k, first) {
    var id = ++run, nx = (k + 1) % D.length; at = k; who.forEach(function (b, i) { b.setAttribute('aria-pressed', i === k); });
    if (calm) return Promise.all([ready(D[k].b), ready(D[k].a)]).then(function () { if (id === run) { put(k, 50); ks.forEach(function (x) { x.classList.add('on'); }); } });
    /* 처음에는 반반으로 보이던 화면에서 이어서 지나가고, 다음부터는 전 사진에서 시작한다 */
    (first ? wait(id, 900) : Promise.all([ready(D[k].b), ready(D[k].a)]).then(function () {
      if (id !== run) throw 0; var o = F.animate ? F.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' }) : null;
      return wait(id, 150).then(function () { return put(k, 0); }).then(function () { if (o) { o.cancel(); F.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 }); } return wait(id, 1150); });
    })).then(function () { return sweep(id, first ? 50 : 0, first ? 760 : 1180); }).then(function () { ready(D[nx].b); ready(D[nx].a); return wait(id, 3000); }).then(function () { go(nx); }).catch(function () {});
  }
  who.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
  F.addEventListener('click', function () { go(at); });
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: .2 }).observe(F);
  window.AHStage = { go: go };
  Promise.all([be, af].map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })).then(function () { if (!run) go(0, true); });
})();
