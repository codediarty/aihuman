/* AI휴먼 접수 화면(/make/): 사진 → 고르기 → 이메일 → 결제(아임웹)
   누르는 순간 사진과 내용이 접수 서버로 가고(운영자 메일), 같은 내용을 브라우저에도 맡겨 두었다가 결제 뒤 /order/ 에서 주문번호와 묶는다. */
(function () {
  'use strict';
  var form = document.getElementById('mk'); if (!form || !window.AH) return;
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var files = [], busy = 0, seq = 0, sent = '', drop = $('#drop'), input = $('#upI'), errB = $('#mkE'), pay = $('#pay'), req = $('#req'), mail = $('#mail'), agr = $('#agr');
  var val = function (n) { var r = $('input[name=' + n + ']:checked', form); return r ? r.value : ''; };
  var packId = function () { return AH.packs[val('pack')] ? val('pack') : 'premium'; };

  function err(m, el) { errB.textContent = m || ''; errB.hidden = !m; if (m) try { (el || errB).scrollIntoView({ block: 'center', behavior: 'smooth' }); if (el && el.focus) el.focus({ preventScroll: true }); } catch (e) {} }

  /* ---- 사진 ---- */
  function look(f) {
    if (f.busy) return ['', '사진을 살펴보고 있어요'];
    if (f.raw) return ['ok', '잘 받았어요'];
    if (Math.max(f.w, f.h) < 640) return ['wn', '사진이 작아요. 원본이면 더 좋아요'];
    if (f.face === 0) return ['wn', '얼굴이 잘 안 보여요'];
    if (f.dark) return ['wn', '조금 어두워요. 밝은 사진도 함께 올려 주세요'];
    if (f.blur) return ['wn', '조금 흔들렸어요. 또렷한 사진도 함께 올려 주세요'];
    if (f.face && f.face < .13) return ['wn', '얼굴이 작게 나왔어요'];
    return ['ok', f.face ? '얼굴이 잘 보여요' : '좋아요'];
  }
  function render() {
    drop.classList.toggle('has', files.length > 0); drop.classList.remove('bad');
    $('#dropE').hidden = files.length > 0; $('#ths').hidden = !files.length;
    $('#ths').innerHTML = files.map(function (f, i) {
      var c = look(f);
      return '<li><div class="im">' + (f.url ? '<img src="' + f.url + '" alt="올린 사진 ' + (i + 1) + '">' : '<span class="nm">' + AH.esc(f.name) + '</span>') + '<button type="button" class="rm" data-rm="' + i + '" aria-label="' + (i + 1) + '번 사진 빼기">×</button></div><span class="ck ' + c[0] + '">' + c[1] + '</span></li>';
    }).join('') + (files.length < AH.maxFiles ? '<li class="add"><button type="button" id="more">사진 더하기<br>(' + files.length + '/' + AH.maxFiles + ')</button></li>' : '');
    var f = files.filter(function (x) { return x.url; })[0], me = $('#sumMe');
    me.innerHTML = f ? '<img src="' + f.url + '" alt="내가 올린 사진"><span class="tag l">내 사진</span>' : '<div class="em">여기에<br>내 사진이<br>보여요</div>';
    if (f) $('#keepI').src = f.url;
    update();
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
  }
  function take(it, blob) {
    try { if (it.url) URL.revokeObjectURL(it.url); } catch (e) {}
    it.url = it.raw ? '' : URL.createObjectURL(blob);
    if (it.raw) return Promise.resolve();
    return AH.bmp(blob).then(function (b) {
      try { measure(it, b); } catch (e) {}
      return AHFace.find(b).then(function (r) { it.face = r ? r.w : 0; }, function () {}).then(function () { b.close && b.close(); });
    }).catch(function () {});
  }
  function save() { return AH.set('draft', { files: files.filter(function (f) { return f.buf; }).map(function (f) { return { name: f.name, type: f.type, size: f.size, w: f.w, h: f.h, raw: f.raw, buf: f.buf }; }), at: Date.now() }); }
  function add(list) {
    err(''); var room = AH.maxFiles - files.length, over = 0, bad = 0;
    Array.prototype.forEach.call(list || [], function (file) {
      if (!AH.isPhoto(file)) { bad++; return; }
      var key = file.name + ':' + file.size; if (files.some(function (f) { return f.key === key; })) return;
      if (room <= 0) { over++; return; } room--;
      var it = { id: ++seq, key: key, name: file.name || 'photo', size: file.size, busy: true, url: '' }; files.push(it); busy++;
      AH.pack([file]).then(function (r) { r = r[0]; it.name = r.name; it.type = r.type; it.size = r.size; it.w = r.w; it.h = r.h; it.raw = r.raw; it.buf = r.buf; render(); return take(it, AH.blob(r)); })
        .catch(function () { files = files.filter(function (f) { return f !== it; }); err('이 사진은 열 수 없어요. 다른 사진을 올려 주세요.'); })
        .then(function () { it.busy = false; busy--; sent = ''; render(); save(); });
    });
    if (bad) err('사진 파일만 올릴 수 있어요(JPG, PNG, HEIC).'); else if (over) err('사진은 ' + AH.maxFiles + '장까지 올릴 수 있어요. 가장 잘 나온 사진을 골라 주세요.');
    render();
  }
  $('#pick').addEventListener('click', function () { input.click(); });
  document.addEventListener('click', function (e) { if (e.target.closest('a[data-up]')) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); input.click(); } });
  input.addEventListener('change', function () { add(input.files); input.value = ''; });
  drop.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rm]');
    if (b) { var f = files.splice(+b.dataset.rm, 1)[0]; try { URL.revokeObjectURL(f.url); } catch (x) {} sent = ''; render(); save(); return; }
    if (e.target.closest('#more')) input.click();
  });
  ['dragenter', 'dragover'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'dragend', 'drop'].forEach(function (n) { drop.addEventListener(n, function () { drop.classList.remove('over'); }); });
  drop.addEventListener('drop', function (e) { e.preventDefault(); if (e.dataTransfer) add(e.dataTransfer.files); });
  addEventListener('paste', function (e) { var fs = e.clipboardData && e.clipboardData.files; if (fs && fs.length) add(fs); });

  /* ---- 고르기 ---- */
  var who = AH.ls('ah:who') === 'm26' ? 'm26' : 'w24';
  function whoT() { $('#sumX').textContent = who === 'w24' ? '남성 예시로 보기' : '여성 예시로 보기'; }
  $('#sumX').addEventListener('click', function () { who = who === 'w24' ? 'm26' : 'w24'; AH.ls('ah:who', who); whoT(); update(); }); whoT();
  var BG = { white: '#FFFFFF', sky: '#BBD7F0', gray: '#C9CFD9', cream: '#EADFCE', pink: '#F1D3D5', any: '#BBD7F0' }, CUT = { suit: 'a', shirt: 's', knit: 'k', keep: 'a', any: 'a' };
  function update() {
    var p = AH.packs[packId()], o = val('outfit') || 'suit', b = val('bg') || 'any';
    $('#sumB').style.setProperty('--b', BG[b] || BG.sky);
    var im = $('#sumV img'), src = '/assets/p/cut-' + who + (CUT[o] || 'a') + '.webp'; if (im && im.getAttribute('src') !== src) im.src = src;
    $('#sumO').textContent = AH.outfits[o]; $('#sumG').textContent = AH.bgs[b]; $('#sumN').textContent = '완성 사진 ' + p.n + '장'; $('#sumF').textContent = files.length ? files.length + '장' : '아직 없어요';
    $('#sumK').textContent = AH.skins[val('skin')] || AH.skins.natural; $('#sumT').textContent = AH.won(p.price); $('#sumD').textContent = AH.due() + '까지';
    pay.textContent = AH.won(p.price) + ' 결제하고 맡기기'; $$('[data-pay2]').forEach(function (x) { x.textContent = pay.textContent; });
    var d = $('#dockP'); if (d) d.innerHTML = p.name + ' ' + p.n + '장<b>' + AH.won(p.price) + '</b>';
    $('#nudge').hidden = packId() !== 'basic';
  }
  form.addEventListener('change', function (e) { if (e.target.name) { sent = ''; keep(); update(); } });
  function keep() { AH.ls('ah:opt', JSON.stringify({ use: val('use'), outfit: val('outfit'), bg: val('bg'), skin: val('skin'), pack: packId(), req: req.value.slice(0, 1000), mail: mail.value.slice(0, 120) })); }
  req.addEventListener('input', function () { sent = ''; keep(); });
  $$('[data-chip]').forEach(function (b) { b.addEventListener('click', function () { var v = req.value.replace(/\s+$/, ''), t = b.dataset.chip; if (v.indexOf(t) < 0) req.value = (v ? v + '\n' : '') + t; sent = ''; keep(); }); });
  $('#nudgeB').addEventListener('click', function () { $('input[name=pack][value=premium]').checked = true; keep(); update(); });

  /* 자주 틀리는 이메일 주소를 짚어 준다 */
  var DOM = { 'naver.con': 'naver.com', 'naver.co': 'naver.com', 'naver.comm': 'naver.com', 'nave.com': 'naver.com', 'naver.cm': 'naver.com', 'gmial.com': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.co': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.cm': 'gmail.com', 'hanmail.com': 'hanmail.net', 'hanmail.ent': 'hanmail.net', 'daum.com': 'daum.net', 'kakao.con': 'kakao.com', 'nate.con': 'nate.com' };
  var MH = $('#mailH'), mh0 = MH.innerHTML;
  function mailOk(v) { return /^[^\s@,;<>"']+@[^\s@,;<>"']+\.[A-Za-z]{2,}$/.test(v); }
  mail.addEventListener('input', function () {
    sent = ''; keep(); var v = mail.value.trim(), dm = v.split('@')[1], fix = dm && DOM[dm.toLowerCase()];
    if (fix) { var g = v.split('@')[0] + '@' + fix; MH.className = 'hint wn'; MH.innerHTML = '혹시 <button type="button" class="lk" style="border:0;background:none;padding:0">' + AH.esc(g) + '</button> 인가요?'; $('button', MH).onclick = function () { mail.value = g; MH.className = 'hint'; MH.innerHTML = mh0; keep(); }; }
    else { MH.className = 'hint'; MH.innerHTML = mh0; }
  });

  /* ---- 보내고 결제로 ---- */
  function veil(t, s) { var v = $('#veil'); v.hidden = !t; if (t) { $('#veilT').textContent = t; $('#veilS').textContent = s || ''; } }
  function bar(sec) { var b = $('#veilB'), t0 = Date.now(), h = setInterval(function () { b.style.width = Math.round(4 + 90 * (1 - Math.exp(-(Date.now() - t0) / 1000 / sec))) + '%'; }, 200); return function () { clearInterval(h); b.style.width = '100%'; }; }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var p = AH.packs[packId()], m = mail.value.trim();
    if (busy) return err('사진을 살펴보고 있어요. 잠시 뒤 다시 눌러 주세요.');
    if (!files.length) { err('사진을 1장 이상 올려 주세요.', drop); drop.classList.add('bad'); return; }
    var tot = files.reduce(function (n, f) { return n + (f.size || 0); }, 0);
    if (tot > AH.maxBytes) return err('사진이 모두 합쳐 ' + Math.round(AH.maxBytes / 1048576) + 'MB를 넘어요. 한두 장을 빼 주세요.', drop);
    if (!mailOk(m)) return err('완성된 사진을 받을 이메일 주소를 확인해 주세요.', mail);
    if (!agr.checked) return err('사진 처리에 동의해야 맡길 수 있어요.', agr);
    if (!p.idx) return err('결제 준비가 아직 끝나지 않았어요. ' + AH.contact + '로 사진을 보내 주시면 안내해 드릴게요.');
    err(''); keep(); pay.disabled = true;
    var o = { v: 1, receipt: '', pack: packId(), use: val('use'), outfit: val('outfit'), bg: val('bg'), skin: val('skin'), req: req.value.trim().slice(0, 1000), email: m, at: Date.now(), up: false };
    var go = function () { AH.ls('ah:pend', JSON.stringify(o)); location.href = AH.shop + p.idx + AH.buy; };
    if (sent) { o = sent; return go(); }
    o.receipt = AH.receipt();
    veil('사진을 보내고 있어요', '창을 닫지 말고 잠시만 기다려 주세요.'); var fin = bar(3 + tot / 1.2e6);
    save().then(function () { AH.ls('ah:pend', JSON.stringify(o)); return AHSend('up', o, files); }).then(function (r) {
      fin();
      /* 서버가 사진을 받지 않으면 결제로 넘기지 않는다. 연결이 끊긴 경우는 결제 뒤 /order/ 에서 다시 보낸다 */
      if (r.st === 'skip') { AH.ls('ah:pend', null); veil(''); pay.disabled = false; return err('사진을 접수하지 못했어요. 결제는 되지 않았어요. 잠시 뒤 다시 눌러 주시거나 ' + AH.contact + '로 사진을 보내 주세요.'); }
      o.up = !!r.ok; sent = o; $('#veilT').textContent = '이제 결제만 하면 돼요'; $('#veilS').textContent = '결제 화면으로 이동해요.'; setTimeout(go, 450);
    });
  });
  $$('[data-pay2]').forEach(function (b) { b.addEventListener('click', function () { form.requestSubmit ? form.requestSubmit() : pay.click(); }); });
  addEventListener('pageshow', function () { veil(''); pay.disabled = false; });

  /* ---- 처음 상태: 앞 화면에서 고른 사진과 옵션 ---- */
  var q = new URLSearchParams(location.search), sv = {}; try { sv = JSON.parse(AH.ls('ah:opt') || '{}') || {}; } catch (e) {}
  ['use', 'outfit', 'bg', 'skin', 'pack'].forEach(function (n) { var v = q.get(n) || sv[n], r = v && /^\w+$/.test(v) && $('input[name=' + n + '][value=' + v + ']', form); if (r) r.checked = true; });
  if (sv.req) req.value = sv.req; if (sv.mail) mail.value = sv.mail;
  AH.get('draft').then(function (d) {
    if (d && d.files && d.files.length && Date.now() - d.at < 7 * 864e5) {
      d.files.slice(0, AH.maxFiles).forEach(function (r) { var it = { id: ++seq, key: r.name + ':' + r.size, name: r.name, type: r.type, size: r.size, w: r.w, h: r.h, raw: r.raw, buf: r.buf, busy: true, url: '' }; files.push(it); busy++; take(it, AH.blob(r)).then(function () { it.busy = false; busy--; render(); }); });
    }
    render();
  });
  render();
})();
