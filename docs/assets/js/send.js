/* 오늘증명: 접수 서버로 보내기, 기기 안에서 얼굴 찾기 */
(function () {
  'use strict';
  window.AHSend = function (action, o, files, more) {
    return Promise.all((files || []).map(function (f) { return AH.b64(AH.blob(f)).then(function (d) { return { name: f.name, type: f.type, size: f.size, w: f.w || 0, h: f.h || 0, data: d }; }); })).then(function (fl) {
      var b = { v: 1, kind: 'ah', action: action, receipt: o.receipt, pack: o.pack, when: o.when || '', use: o.use, outfit: o.outfit, bg: o.bg, skin: o.skin || '', req: o.req, email: o.email, at: o.at, files: fl.filter(function (x) { return x.data; }), page: location.pathname }, k;
      for (k in more || {}) b[k] = more[k];
      var body = JSON.stringify(b), ac = window.AbortController ? new AbortController() : null, t = setTimeout(function () { ac && ac.abort(); }, 60000 + body.length / 40);
      return fetch(AH.api, { method: 'POST', body: body, signal: ac ? ac.signal : undefined }).then(function (r) { return r.text(); }).then(function (x) {
        clearTimeout(t); x = String(x || '').trim(); var m = /^(ok|dup)(?::(\w+))?$/.exec(x); return { ok: !!m, st: m ? (m[2] || 'ok') : x };
      }, function () { clearTimeout(t); return { ok: false, st: navigator.onLine === false ? 'offline' : 'net' }; });
    });
  };
  /* 얼굴 찾기(MediaPipe): 사진은 기기 밖으로 나가지 않는다. 실패해도 접수에는 지장이 없다 */
  var P = null, base = '/assets/vendor/fd/';
  function load() {
    if (P) return P;
    P = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = base + 'face_detection.js'; s.onload = res; s.onerror = function () { rej(new Error('fd')); }; document.head.appendChild(s);
    }).then(function () {
      var cb = null, fd = new window.FaceDetection({ locateFile: function (f) { return base + f; } });
      fd.setOptions({ model: 'short', minDetectionConfidence: .5 }); fd.onResults(function (r) { if (cb) cb(r); });
      return { run: function (c) { return new Promise(function (res, rej) { cb = res; fd.send({ image: c }).catch(rej); }); } };
    });
    P.catch(function () { P = null; });
    return P;
  }
  var chain = Promise.resolve();
  window.AHFace = {
    load: load,
    /* 결과(0~1): 가로 폭 w, 두 눈, 코, 입. 얼굴이 없으면 null */
    find: function (src) {
      var job = chain.then(function () {
        return Promise.race([load(), new Promise(function (r, j) { setTimeout(function () { j(new Error('slow')); }, 25000); })]).then(function (d) {
          var W = src.width || src.naturalWidth, H = src.height || src.naturalHeight, k = Math.min(1, 900 / Math.max(W, H)), c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
          return d.run(c).then(function (r) {
            var a = (r.detections || []).slice().sort(function (x, y) { return y.boundingBox.width - x.boundingBox.width; })[0]; if (!a) return null;
            var p = a.landmarks.map(function (q) { return [q.x, q.y]; });
            return { w: a.boundingBox.width, re: p[0], le: p[1], nose: p[2], mouth: p[3] };
          });
        });
      });
      chain = job.catch(function () {});
      return job;
    }
  };
})();
