/* 오늘증명: 결제하러 다녀오는 동안 사진과 고른 내용을 이 브라우저(IndexedDB)에 맡겨 둔다 */
(function () {
  'use strict';
  var DB = 'aihuman-photo', ST = 'kv', dbp = null, mem = {};
  function open() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      try {
        if (!window.indexedDB) return rej(new Error('no-idb'));
        var r = indexedDB.open(DB, 1);
        r.onupgradeneeded = function () { r.result.createObjectStore(ST); };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { rej(r.error || new Error('idb')); };
        r.onblocked = function () { rej(new Error('idb-blocked')); };
      } catch (e) { rej(e); }
    });
    dbp.catch(function () { dbp = null; });
    return dbp;
  }
  function run(mode, fn) {
    return open().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction(ST, mode), out, q = fn(tx.objectStore(ST));
        if (q) q.onsuccess = function () { out = q.result; };
        tx.oncomplete = function () { res(out); };
        tx.onerror = tx.onabort = function () { rej(tx.error || new Error('tx')); };
      });
    });
  }
  window.AH = {
    api: 'https://script.google.com/macros/s/AKfycbzGUrdcDKrHkvtNDkD_GleICou7qxxcEPoyElN9qACz7wdAaJMhnpBVA8LsM48X0H7Ohw/exec',
    shop: 'https://skkc.co.kr/shop_view?idx=',
    contact: 'contact@skkc.co.kr', buy: '&kaiec_buy=1',
    maxFiles: 5, maxBytes: 20 * 1048576, hours: 24, day: [8, 23],
    packs: {"one": {"name": "증명사진", "n": 1, "price": 4900, "idx": "274"}, "h1": {"name": "증명사진", "n": 1, "price": 6900, "fast": "1시간 완성", "t": "1시간", "idx": "277"}, "m10": {"name": "증명사진", "n": 1, "price": 9900, "fast": "10분 완성", "t": "10분", "idx": "278"}},
    outfits: {"black": "검정 정장", "navy": "남색 정장", "gray": "회색 재킷", "shirt": "흰 셔츠", "sky": "하늘색 셔츠", "knit": "니트", "keep": "입은 옷 그대로", "any": "알아서 골라 주세요"}, cuts: {"black": "b", "navy": "n", "gray": "g", "shirt": "s", "sky": "c", "knit": "k"},
    bgs: { white: '흰색', sky: '하늘색', gray: '회색', cream: '크림', pink: '연분홍', any: '알아서 골라 주세요' },
    skins: {"natural": "1단계 자연스럽게", "clean": "2단계 깔끔하게", "bright": "3단계 화사하게"}, levels: {"natural": "1", "clean": "2", "bright": "3"},
    uses: { resume: '이력서·취업', badge: '사원증·학생증', profile: '프로필', etc: '기타' },
    get: function (k) { return run('readonly', function (s) { return s.get(k); }).then(function (v) { return v === undefined ? mem[k] : v; }).catch(function () { return mem[k]; }); },
    set: function (k, v) { mem[k] = v; return run('readwrite', function (s) { s.put(v, k); }).then(function () { return true; }, function () { return false; }); },
    del: function (k) { delete mem[k]; return run('readwrite', function (s) { s['delete'](k); }).catch(function () {}); },
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
    won: function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; },
    ls: function (k, v) {
      try {
        if (arguments.length === 1) return localStorage.getItem(k);
        if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
      } catch (e) { return null; }
    },
    receipt: function () {
      var d = new Date(Date.now() + 9 * 36e5), p = function (x) { return (x < 10 ? '0' : '') + x; }, h = '', a = new Uint8Array(5);
      try { crypto.getRandomValues(a); } catch (e) { for (var j = 0; j < 5; j++) a[j] = Math.random() * 256; }
      for (var i = 0; i < 5; i++) h += '0123456789ABCDEFGHJKLMNPQRSTUVWX'.charAt(a[i] % 32);
      return 'AH-' + String(d.getUTCFullYear()).slice(2) + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + '-' + h;
    },
    /* 늦어도 언제까지: 지금부터 hours 시간 뒤를 10분 단위로 올림 */
    due: function (h) {
      var t = new Date(Math.ceil((Date.now() + (h || AH.hours) * 36e5) / 6e5) * 6e5 + 9 * 36e5), H = t.getUTCHours(), m = t.getUTCMinutes();
      return (t.getUTCMonth() + 1) + '월 ' + t.getUTCDate() + '일 ' + (H === 0 ? '0시' : H === 12 ? '낮 12시' : (H < 12 ? '오전 ' : '오후 ') + H % 12 + '시') + (m ? ' ' + m + '분' : '');
    },
    /* 사진 줄이기: 긴 변 2600px JPEG. 브라우저가 못 여는 형식(HEIC 등)은 원본 그대로 보낸다 */
    prep: function (file) {
      var MAX = 2600;
      function keep() { return { blob: file, name: file.name || 'photo', type: file.type || 'application/octet-stream', size: file.size, w: 0, h: 0, raw: true }; }
      function draw(src, w, h) {
        var k = Math.min(1, MAX / Math.max(w, h));
        if (k === 1 && /jpe?g/i.test(file.type) && file.size <= 3 * 1048576) return { blob: file, name: file.name || 'photo.jpg', type: 'image/jpeg', size: file.size, w: w, h: h };
        var cv = document.createElement('canvas'), cx; cv.width = Math.round(w * k); cv.height = Math.round(h * k);
        cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(src, 0, 0, cv.width, cv.height);
        return new Promise(function (res) {
          cv.toBlob(function (b) { res(b ? { blob: b, name: String(file.name || 'photo').replace(/\.[^.]+$/, '') + '.jpg', type: 'image/jpeg', size: b.size, w: cv.width, h: cv.height } : keep()); }, 'image/jpeg', 0.92);
        });
      }
      return AH.bmp(file).then(function (b) { return Promise.resolve(draw(b, b.width, b.height)).then(function (r) { b.close && b.close(); return r; }); }).catch(keep);
    },
    bmp: function (file) {
      function viaImg() {
        return new Promise(function (res, rej) { var u = URL.createObjectURL(file), im = new Image(); im.onload = function () { res(im); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); }; im.onerror = function () { URL.revokeObjectURL(u); rej(new Error('img')); }; im.src = u; });
      }
      if (!window.createImageBitmap) return viaImg();
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(viaImg);
    },
    b64: function (blob) {
      return new Promise(function (res) {
        try { var r = new FileReader(); r.onload = function () { res(String(r.result).split(',')[1] || ''); }; r.onerror = function () { res(''); }; r.readAsDataURL(blob); } catch (e) { res(''); }
      });
    },
    isPhoto: function (f) { return !!(f && f.size) && (/^image\//.test(f.type || '') || /\.(heic|heif|jpe?g|png|webp)$/i.test(f.name || '')); },
    /* 사진을 저장할 모양으로: 큰 파일은 줄이고, 내용은 ArrayBuffer 로 (사파리에서 Blob 저장이 깨지는 문제를 피한다) */
    pack: function (list) {
      return Promise.all(Array.prototype.slice.call(list).map(function (f) {
        return AH.prep(f).then(function (r) { return new Response(r.blob).arrayBuffer().then(function (buf) { return { name: r.name, type: r.type, size: r.size, w: r.w, h: r.h, raw: !!r.raw, buf: buf }; }); });
      }));
    },
    blob: function (f) { return new Blob([f.buf], { type: f.type || 'image/jpeg' }); }
  };
})();
