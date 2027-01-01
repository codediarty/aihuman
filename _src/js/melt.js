/* 오늘증명: 전 사진의 눈코입과 머리선을 완성본 자리로 옮기면서 같은 속도로 섞는 그림판. 첫 화면(line.js)과 맡기기 화면(make.js)이 함께 쓴다.
   칸마다 옮길 거리는 WP 에 있다. 되지 않는 기기에서는 null 을 돌려준다 */
(function () {
  'use strict';
  window.AHMelt = function () {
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
  };
  window.AHMelt.WP = __WARP__;
})();
