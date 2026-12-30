/* 오늘증명 첫 화면: 사람들이 한 줄로 서 있고, 가운데로 온 사람이 그 자리에서 부드럽게 증명사진으로 바뀐다.
   선이나 번쩍임 없이, 눈코입 자리를 맞춘 채 고개가 정면으로 돌아오며 스며든다. 두 얼굴이 겹쳐 보이는 순간이 없다 */
(function () {
  'use strict';
  var L = document.getElementById('line'); if (!L) return;
  var T = L.querySelector('.ln-t'), C = Array.prototype.slice.call(T.children), N = +L.dataset.n, k = +L.dataset.k, seen = true, calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var MOVE = 900, LOOK = 360, MELT = 1300, REST = 1150, SOFT = 60, WP = __WARP__;
  function mask(el, m) { var a = el.querySelector('.a'); if (!a) return; var g = m == null ? '' : 'linear-gradient(100deg,#000 ' + m + '%,transparent ' + (m + SOFT) + '%)'; a.style.webkitMaskImage = g; a.style.maskImage = g; }
  /* 전 사진의 눈코입과 머리선을 완성본 자리로 옮기면서 같은 속도로 섞는다. 칸마다 옮길 거리는 WP 에 있다 */
  var G = !calm && (function () {
    var c = document.createElement('canvas'), W = c.width = 480, H = c.height = 640, X = 16, Y = 21, g, P, uw, vb, tx = [], i, x, y, ix = [], dead = false;
    c.className = 'mx-c';
    try {
      g = c.getContext('webgl', { alpha: false, depth: false, stencil: false, antialias: false }); if (!g) return null;
      var pr = 'precision ' + (g.getShaderPrecisionFormat(g.FRAGMENT_SHADER, g.HIGH_FLOAT).precision ? 'highp' : 'mediump') + ' float;', sh = function (t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); g.attachShader(P, o); };
      P = g.createProgram();
      sh(g.VERTEX_SHADER, 'attribute vec2 p,q;uniform float w;varying vec2 a,b;varying float k;void main(){a=p;b=q;vec2 m=(p+q)*.5;k=clamp((w*2.1-(m.x+m.y*.18)/1.18)/1.1,0.,1.);k=k*k*(3.-2.*k);vec2 s=mix(p,q,k);gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0.,1.);}');
      sh(g.FRAGMENT_SHADER, pr + 'uniform sampler2D A,B;varying vec2 a,b;varying float k;void main(){vec3 x=texture2D(A,a).rgb,y=texture2D(B,b).rgb;gl_FragColor=vec4(pow(mix(pow(x,vec3(2.2)),pow(y,vec3(2.2)),k),vec3(.4545)),1.);}');
      g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) return null; g.useProgram(P); uw = g.getUniformLocation(P, 'w');
      for (y = 0; y < Y; y++) for (x = 0; x < X; x++) { i = y * (X + 1) + x; ix.push(i, i + 1, i + X + 1, i + 1, i + X + 2, i + X + 1); }
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), g.STATIC_DRAW); vb = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, vb);
      ['p', 'q'].forEach(function (n, j) { var l = g.getAttribLocation(P, n); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 16, j * 8); });
      for (i = 0; i < 2; i++) { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tx[i] = g.createTexture()); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.uniform1i(g.getUniformLocation(P, 'AB'.charAt(i)), i); }
    } catch (e) { return null; }
    c.addEventListener('webglcontextlost', function () { dead = true; });
    return {
      c: c, ok: function () { return !dead && !g.isContextLost(); },
      load: function (d, a, b) {
        for (var v = [], n = 0, y = 0; y <= Y; y++) for (var x = 0; x <= X; x++, n += 2) v.push(x / X, y / Y, x / X + d[n] / W, y / Y + d[n + 1] / H);
        g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW);
        [a, b].forEach(function (im, j) { g.activeTexture(g.TEXTURE0 + j); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); });
      },
      draw: function (w) { g.uniform1f(uw, w); g.drawElements(g.TRIANGLES, ix.length, g.UNSIGNED_SHORT, 0); }
    };
  })();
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
