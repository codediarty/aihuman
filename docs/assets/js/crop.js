/* AI휴먼 규격 맞추기: 사진을 기기 안에서 자르고 크기와 용량을 맞춘다. 서버로 보내지 않는다 */
(function () {
  'use strict';
  var T = document.getElementById('tool'); if (!T) return;
  var $ = function (s, e) { return (e || document).querySelector(s); }, SP = JSON.parse($('#toolD').textContent), sel = $('#tSel'), cv = $('#tCv'), cx = cv.getContext('2d'), box = $('#tC'), zo = $('#tZ'), ro = $('#tR');
  var im = null, IW = 0, IH = 0, sc = 1, ox = 0, oy = 0, rot = 0, face = null, name = 'photo', sp = SP[0], PV = 700;
  function pick() { return sel ? SP[+sel.value || 0] : SP[0]; }
  function mn() { return Math.max(PV / IW, cv.height / IH); }
  function clamp() { var w = IW * sc, h = IH * sc; if (!rot) { ox = Math.min(0, Math.max(cv.width - w, ox)); oy = Math.min(0, Math.max(cv.height - h, oy)); } }
  function paint(c, W, H) { var k = W / PV; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.save(); c.imageSmoothingQuality = 'high'; c.translate(W / 2, H / 2); c.rotate(rot * Math.PI / 180); c.translate(-W / 2, -H / 2); c.drawImage(im, ox * k, oy * k, IW * sc * k, IH * sc * k); c.restore(); }
  function draw() { if (!im) return; clamp(); paint(cx, cv.width, cv.height); }
  function guide() {
    var g = $('#tG'); if (!sp.head) { g.innerHTML = ''; return; }
    var H = sp.mm[1], top = sp.top, a = top / H * 100, b1 = (top + sp.head[0]) / H * 100, b2 = (top + sp.head[1]) / H * 100;
    g.innerHTML = '<i style="top:' + a + '%"></i><span style="top:' + a + '%">정수리</span><i style="top:' + b1 + '%"></i><i style="top:' + b2 + '%"></i><span style="top:' + (b1 + b2) / 2 + '%">턱은 이 사이</span>';
  }
  /* 두 눈과 입의 위치로 정수리와 턱을 어림해 자동으로 맞춘다 */
  function auto() {
    sc = mn(); rot = 0; ro.value = 0; ox = (cv.width - IW * sc) / 2; oy = (cv.height - IH * sc) / 2;
    if (face) {
      var ex = (face.re[0] + face.le[0]) / 2 * IW, ey = (face.re[1] + face.le[1]) / 2 * IH, my = face.mouth[1] * IH, d = Math.max(8, my - ey, Math.hypot((face.le[0] - face.re[0]) * IW, (face.le[1] - face.re[1]) * IH) * .98), up = d * 1.78, dn = d * 1.72, hd = up + dn;
      var mmH = sp.mm[1], head = sp.head ? (sp.head[0] + sp.head[1]) / 2 : mmH * .66, top = sp.head ? sp.top : mmH * .11, px = cv.height / mmH; sc = Math.max(mn(), head * px / hd); ox = cv.width / 2 - ex * sc; oy = top * px - (ey - up) * sc;
    }
    zo.min = 0; zo.max = 100; zo.value = z2v(); draw();
  }
  function z2v() { return Math.max(0, Math.min(100, Math.log(sc / mn()) / Math.log(6) * 100)); }
  function zoom(v, px, py) { var n = mn() * Math.pow(6, v / 100), k = n / sc; px = px == null ? cv.width / 2 : px; py = py == null ? cv.height * .42 : py; ox = px - (px - ox) * k; oy = py - (py - oy) * k; sc = n; draw(); }
  function setSpec() { sp = pick(); cv.width = PV; cv.height = Math.round(PV * sp.px[1] / sp.px[0]); $('#tI').innerHTML = sp.info; guide(); if (im) auto(); var o = $('#tO'); if (o) o.textContent = sp.px[0] + 'x' + sp.px[1] + 'px, ' + sp.kb + 'KB 이하 JPG'; }
  function open(f) {
    if (!f) return; name = String(f.name || 'photo').replace(/\.[^.]+$/, ''); $('#tE').hidden = true;
    AH.bmp(f).then(function (b) {
      var W = b.width || b.naturalWidth, H = b.height || b.naturalHeight, k = Math.min(1, 3200 / Math.max(W, H)), c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); im = c; IW = c.width; IH = c.height; face = null;
      $('#tP').hidden = true; box.hidden = false; $('#tS').hidden = false; auto(); $('#tM').textContent = '얼굴을 찾고 있어요.';
      return AHFace.find(c).then(function (r) { face = r; auto(); $('#tM').textContent = r ? '얼굴에 맞춰 자동으로 잘랐어요. 끌어서 옮기거나 크기를 조절해 보세요.' : '얼굴을 찾지 못했어요. 직접 끌어서 맞춰 주세요.'; }, function () { $('#tM').textContent = '직접 끌어서 맞춰 주세요.'; });
    }).catch(function () { $('#tE').textContent = '이 사진은 열 수 없어요. JPG나 PNG로 저장해서 다시 올려 주세요.'; $('#tE').hidden = false; });
  }
  $('#tB').addEventListener('click', function () { $('#tF').click(); }); $('#tN').addEventListener('click', function () { $('#tF').click(); });
  $('#tF').addEventListener('change', function () { open(this.files[0]); this.value = ''; });
  var V = $('.tl-v', T); ['dragover', 'drop'].forEach(function (n) { V.addEventListener(n, function (e) { e.preventDefault(); if (n === 'drop' && e.dataTransfer.files[0]) open(e.dataTransfer.files[0]); }); });
  if (sel) sel.addEventListener('change', setSpec);
  zo.addEventListener('input', function () { zoom(+zo.value); }); ro.addEventListener('input', function () { rot = +ro.value; draw(); });
  var pt = {}, last = null, pd = 0;
  box.addEventListener('pointerdown', function (e) { box.setPointerCapture(e.pointerId); pt[e.pointerId] = [e.clientX, e.clientY]; last = null; pd = 0; });
  box.addEventListener('pointermove', function (e) {
    if (!pt[e.pointerId]) return; pt[e.pointerId] = [e.clientX, e.clientY]; var k = Object.keys(pt), r = box.getBoundingClientRect(), f = cv.width / r.width;
    if (k.length >= 2) { var a = pt[k[0]], b = pt[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) { sc = Math.max(mn(), Math.min(mn() * 6, sc)); var v = z2v() + Math.log(d / pd) / Math.log(6) * 100; v = Math.max(0, Math.min(100, v)); zoom(v, ((a[0] + b[0]) / 2 - r.left) * f, ((a[1] + b[1]) / 2 - r.top) * f); zo.value = v; } pd = d; last = null; return; }
    if (last) { ox += (e.clientX - last[0]) * f; oy += (e.clientY - last[1]) * f; draw(); } last = [e.clientX, e.clientY];
  });
  ['pointerup', 'pointercancel'].forEach(function (n) { box.addEventListener(n, function (e) { delete pt[e.pointerId]; last = null; pd = 0; }); });
  box.addEventListener('wheel', function (e) { e.preventDefault(); var v = Math.max(0, Math.min(100, z2v() - e.deltaY / 12)); zo.value = v; zoom(v); }, { passive: false });
  function blob(c, q) { return new Promise(function (r) { c.toBlob(r, 'image/jpeg', q); }); }
  /* JPG 파일에 인화 해상도(300dpi)를 적는다 */
  function dpi(b, n) { return b.arrayBuffer().then(function (a) { var u = new Uint8Array(a); if (u[2] === 0xFF && u[3] === 0xE0 && u[6] === 0x4A) { u[13] = 1; u[14] = n >> 8; u[15] = n & 255; u[16] = n >> 8; u[17] = n & 255; } return new Blob([u], { type: 'image/jpeg' }); }); }
  function save(b, n) { var a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 20000); }
  function out() { var c = document.createElement('canvas'); c.width = sp.px[0]; c.height = sp.px[1]; paint(c.getContext('2d'), c.width, c.height); return c; }
  $('#tD').addEventListener('click', function () {
    var c = sp.sheet ? sheet() : out(), lim = sp.kb * 1024, q = .95, m = $('#tM');
    (function next() { return blob(c, q).then(function (b) { return dpi(b, sp.dpi || 300); }).then(function (b) { if (b.size > lim && q > .32) { q -= .05; return next(); } save(b, (sp.file || '증명사진') + '_' + c.width + 'x' + c.height + '.jpg'); m.textContent = '저장했어요. ' + c.width + 'x' + c.height + 'px, ' + Math.max(1, Math.round(b.size / 1024)) + 'KB예요.' + (IW * sc && 1 / (sc * PV / sp.px[0]) && sp.px[0] / PV * sc > 1.25 ? ' 원본이 작아 조금 흐릴 수 있어요.' : ''); $('#tU').hidden = false; }); })();
  });
  /* 4x6 인화지(300dpi, 1200x1800)에 여러 장 배치 */
  function sheet() {
    var one = out(), c = document.createElement('canvas'), x = c.getContext('2d'), land = sp.land; c.width = land ? 1800 : 1200; c.height = land ? 1200 : 1800; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
    var g = 26, nx = Math.floor((c.width - 50 + g) / (one.width + g)), ny = Math.floor((c.height - 50 + g) / (one.height + g)), mx = (c.width - nx * one.width - (nx - 1) * g) / 2, my = (c.height - ny * one.height - (ny - 1) * g) / 2; x.strokeStyle = '#B9C2D3'; x.lineWidth = 1;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) { var px = Math.round(mx + i * (one.width + g)), py = Math.round(my + j * (one.height + g)); x.drawImage(one, px, py); x.strokeRect(px - .5, py - .5, one.width + 1, one.height + 1); }
    return c;
  }
  setSpec();
})();
