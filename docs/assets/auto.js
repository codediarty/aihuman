/* '자동' 글 뺀 판(2026.12.07 한국휴머나이징, 12.14 형제 넷 모두): 손님에게 보이는 '자동' 글만 바꿈(문서 개선 · 바로). 동작은 형제판과 같음 */
/* 형제판 auto.js(2026.12.01): 아래 카피클린 kc-check.js 를 그대로 쓰고 브랜드 글만 설정(CFG.brand · fileTag · prem · priceNote · inc)으로 바꾼 판.
   만드는 곳 copycheck 저장소 _src/auto/mk_auto.py. 이 파일을 직접 고치지 말고 kc-check.js 를 고친 뒤 다시 만들 것 */
/* 카피클린 AI 작성률 검사 · 자동 개선(kc-check.js) 2.0 · 2026.11.30
   1.0(2026.11.28): 무료 검사 → 블라인드 → 채널톡 상담 견적
   2.0(2026.11.30) 대표: '파일을 올리면 검사 → 블라인드 → AI 작성률 낮추기 결제 → 결제한 파일을 자동으로 엔진에 돌려 같은 확장자 파일로.
     내가 빠지고 자동화. 제일 중요한 건 상품이 팔리는 것' · '단일 품목 · 깔끔하게 한 번' · '사람 첨삭은 프리미엄으로 비중을 낮춤' · '설명은 구구절절 적지 말 것'
   - 엔진: AIMarker 서버 am.style(mode check, tone auto, pass 없음) · am.humanize 그대로. 글을 6,000자씩 나누는 규칙 · 합치는 규칙 · 판정 숫자는 형제 사이트(humanize.js 13.45)와 같음
   - 흐름: 무료 검사 → 결과(블라인드) + '지금 AI 작성률 낮추기' → 아임웹 결제(상품 하나) → 결제 완료 화면이 /ai-humanizer?kcpaid=주문 번호 로 돌려보냄
           → am.kcclaim 으로 결제 확인 · 코드 받기 → 문서 개선(am.humanize 조각 4개씩) → 같은 형식 파일 만들기 → 내려받기 + am.kcsend(메일 첨부)
     창을 닫았거나 가상계좌로 나중에 입금하면 '결제 완료 안내' 메일의 단추(?kcpaid=…&k=…)로 같은 화면에 돌아옴
   - 파일은 이 브라우저 안에서 글만 꺼내고(AMTextIn, 카피체크와 같은 textin.js) 같은 형식으로 다시 만듦. 검사한 글 · 파일은 결제하고 돌아올 때까지 이 브라우저에만 둠
     (localStorage kc_job · IndexedDB kc_db). 서버에는 검사 · 개선할 글과 메일로 보낼 결과 파일만 가고 저장하지 않음
   설정: window.KC_CFG 또는 쪽 안의 <div hidden data-kc-cfg="{…}">: { api, demo, chatUrl, humanizer, root, textin, price, buy, txt }
         txt(2026.11.30 21시, 쪽마다 다른 검사 칸 결과 글): { unfit: 부적합 대신 보일 이름, done: 안내 줄, go: 큰 단추, view · again: 작은 단추 }. 없으면 예전 글
         price: 보이는 값(원) · buy: 결제로 가는 주소(상품 쪽 건너뛰기 표시 kc=1 포함). 값을 바꿀 때는 아임웹 상품 값과 price 만 바꾸면 됨
   2026.12.01 08:39 대표: 검사 칸 오른쪽 위 이름표('무료 정밀 검사')가 결과가 나온 뒤에도 그대로라 헷갈림 → 처음 화면에서 '무료 정밀 검사'는 빼고,
     결과(또는 개선 완료)가 나오면 그 자리를 '새 문서 검사' 단추로 바꿈(누르면 처음 화면). 자동 개선 중에는 '개선 진행 중'. tagSet()
   2026.12.02 대표 12:59 · 13:00: 자동 개선 결과 메일에 'AI 작성률 검사 결과확인서'(카피휴먼 · 형제와 같은 cert.js 문서)를 개선본 파일 다음에 함께 첨부.
     개선 뒤 검사 결과(문장 · 패턴)로 한 장짜리 HTML 을 만들어 am.kcsend 에 cert 로 보내면 서버가 PDF 로 바꿔 붙임(저장하지 않음). 끝난 화면에도 PDF 저장 단추.
     받는 파일 이름은 '원본 이름_개선본.확장자'(12:43 대표, 카피휴먼 · 형제와 같게)
   2026.12.18 밤 대표 22:34 '50만 자로 해줘 · 절대로 엔진의 성능은 건들지마' · '이 문서는 몇 자예요 저건 굳이 안 써도 돼':
     한 문서 한도 20만 → 50만 자(MAXC). 50만 자 안의 문서는 지금처럼 전체를 개선하고 올린 형식 그대로 돌려줌(조각 6,000자 · 동시 4조각 · 엔진 그대로).
     넘는 문서는 앞부분만 개선하지 않고, 검사 · 결제 전에 '한 번에 개선할 수 있는 분량을 넘었어요 · N개 파일로 나눠 올려 주세요'로 막음(overOn).
     PDF 는 textin.js 가 끝까지 못 읽었으면(more) 넘은 것으로 봄. 붙여 넣은 글이 넘으면 오류 줄. 파일 칸의 '(앞 20만 자까지)'는 뺌 */
(function () {
  'use strict';
  var CFG = window.KC_CFG || {};
  var API = CFG.api || '';
  function readCfg() {   /* 아임웹 쪽은 설정을 속성에서 읽음 */
    if (!window.KC_CFG) {
      var el = document.querySelector('[data-kc-cfg]');
      if (el) { try { CFG = JSON.parse(el.getAttribute('data-kc-cfg')) || {}; } catch (e) { CFG = {}; } }
    }
    API = CFG.api || '';
    var b = document.body;
    if (CFG.root && b && !b.getAttribute('data-root')) b.setAttribute('data-root', CFG.root);
    if (CFG.textin && !window.AMTextIn && !document.querySelector('script[src*="textin.js"]')) {
      var s = document.createElement('script'); s.src = CFG.textin; s.async = true; document.head.appendChild(s);
    }
  }
  var CHUNK = 6000, PAR = 4, MAXC = 500000, SHOW = 2, DAY = 864e5;   /* 2026.12.18 한 문서 50만 자까지(넘으면 나눠 올리기 안내, 앞부분만 하지 않음) */
  var OVER_T = '한 번에 개선할 수 있는 분량을 넘었어요';
  function splitN(n) { return Math.max(2, Math.ceil((+n || 0) / (MAXC * 0.9))); }   /* 나눌 파일 수(한 파일이 한도의 90% 안쪽이 되게) */
  function overMsg(n) { return '문서를 ' + splitN(n) + '개 파일로 나눠 올려 주세요. 나눈 파일마다 문서 전체를 개선하고, 올린 형식 그대로 돌려 드려요.'; }
  var COST = [100, 6, 30];   /* 개선에 드는 값(서버 표와 같음: 100자마다 6, 조각마다 적어도 30). 남은 분량으로 끝까지 할 수 있는지 미리 볼 때만 씀 */
  var J = { HI: 85, MID: 65, SHORT: 60, UNFIT_RATE: 40, RISK_RATE: 20, UNFIT_SEG: 50,
    B: { unfit: ['부적합', '부적합 · 개선 필요'], risk: ['고위험', '고위험 · 수정 권고'], safe: ['안전', '안전 · AI 패턴 적음'], short: ['판단 보류', '판단 보류 · 글이 짧음'] } };
  var SAMPLE = '본 연구는 생성형 인공지능의 확산이 대학 교육 현장에 미치는 영향을 분석하는 것을 목적으로 한다. 이를 위해 국내 대학생 312명을 대상으로 설문조사를 실시하였으며, 수집된 자료는 구조방정식 모형을 활용하여 분석하였다. 분석 결과, 생성형 인공지능의 활용 빈도는 학업 효능감에 유의미한 정적 영향을 미치는 것으로 나타났다. 또한 학업 효능감은 학습 몰입을 매개하여 학업 성취에 긍정적인 영향을 미치는 것으로 확인되었다. 이러한 결과는 대학 교육 현장에서 생성형 인공지능을 체계적으로 활용하기 위한 교육적 시사점을 제공한다는 점에서 의의가 있다.\n\n지난 학기에 나는 조별 과제를 하면서 처음으로 챗봇을 써 봤다. 솔직히 처음엔 신기했는데, 막상 답을 받아 보니 우리 조 주제랑 안 맞는 얘기가 많아서 결국 도서관에서 책을 다시 찾았다. 그래도 목차를 잡을 때는 꽤 도움이 됐다.';
  var ICO = {
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13H8"/><path d="M16 17H8"/>',
    up: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    down: '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8"/><path d="M8 13h5"/>',
    redo: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    scan: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="m8 11 2 2 4-4"/>',
    spark: '<path d="M12 3l1.8 5.4a2 2 0 0 0 1.3 1.3L20.5 11.5l-5.4 1.8a2 2 0 0 0-1.3 1.3L12 20l-1.8-5.4a2 2 0 0 0-1.3-1.3L3.5 11.5l5.4-1.8a2 2 0 0 0 1.3-1.3z"/>',
    rpt: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>'
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var n2 = function (n) { return Number(n || 0).toLocaleString('ko-KR'); };
  function ico(n) { return '<svg class="kc-ico" viewBox="0 0 24 24" aria-hidden="true">' + (ICO[n] || '') + '</svg>'; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function won() { return n2(CFG.price || 39000) + '원'; }
  function BN() { return CFG.brand || '카피클린'; }   /* 형제판: 브랜드 이름 */
  function PREM() { return CFG.prem !== false; }      /* 형제판: 프리미엄(사람 첨삭) 링크는 카피클린만 */
  /* 2026.12.12 대표 '카피클린 99,000원에 팔고 있었는데 … 정가 99,000원인데 61% 할인돼서 60,000원 할인 혜택 · 담백하지만 정가가 잘 보이게':
     CFG.was(정가)가 값보다 크면 결과 칸 값 위에 '정가(줄 그음) · N% 할인' 한 줄(15:18 대표: 할인 금액 줄 · 아래 결제 줄의 할인율은 뺌). 할인율은 반올림(60.6% → 61%) */
  function wasN() { var w = +CFG.was || 0, p = +CFG.price || 39000; return w > p ? w : 0; }
  function offPct() { var w = wasN(); return w ? Math.round((w - (+CFG.price || 39000)) / w * 100) : 0; }

  function cid() {
    var c = '';
    try { c = localStorage.getItem('am_cid') || ''; if (!c) { c = 'w' + Math.random().toString(36).slice(2, 12); localStorage.setItem('am_cid', c); } }
    catch (e) { c = c || 'w' + Math.random().toString(36).slice(2, 12); }
    return c;
  }
  function canon(t) {
    if (window.AMTextIn && typeof window.AMTextIn.canon === 'function') return window.AMTextIn.canon(t);
    return String(t == null ? '' : t).replace(/\r\n?/g, '\n').replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  function hstr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function lget(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lset(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function idb(mode, fn) {   /* 이 브라우저 안 보관(글 · 파일 · 받은 조각 · 결과). 못 쓰는 브라우저면 null */
    return new Promise(function (ok) {
      try {
        var rq = indexedDB.open('kc_db', 1);
        rq.onupgradeneeded = function () { rq.result.createObjectStore('f'); };
        rq.onerror = function () { ok(null); };
        rq.onsuccess = function () { try { var db = rq.result, tx = db.transaction('f', mode), st = tx.objectStore('f'), r = fn(st); tx.oncomplete = function () { db.close(); ok(r && 'result' in r ? r.result : true); }; tx.onerror = function () { db.close(); ok(null); }; tx.onabort = function () { db.close(); ok(null); }; } catch (e2) { ok(null); } };
      } catch (e) { ok(null); }
    });
  }
  function dbGet(k) { return idb('readonly', function (st) { return st.get(k); }).then(function (v) { return v === true ? null : v; }); }
  function dbPut(k, v) { return idb('readwrite', function (st) { return v == null ? st.delete(k) : st.put(v, k); }); }
  function within(p, ms, v) { return Promise.race([p, new Promise(function (ok) { setTimeout(function () { ok(v); }, ms); })]); }

  /* 글 나누기: 형제 사이트 humanize.js chunk 와 같은 규칙(같은 글은 언제나 같게). seps = 조각 사이에 다시 넣을 글 */
  function chunk(text) {
    var t = String(text).replace(/\r\n?/g, '\n'), parts = [], seps = [];
    EN_DOC = enAll(t);   // 2026.12.04 영어 1.0: 나눌 글(글 전체)이 영어인지
    if (t.length <= CHUNK) return { parts: [t], seps: [] };
    var ps = t.split(/\n{2,}/), cur = '';
    var push = function (s, sep) { if (!s.trim()) return; if (parts.length) seps.push(sep); parts.push(s); };
    var pend = '\n\n';
    ps.forEach(function (p) {
      if (p.length > CHUNK) {
        if (cur) { push(cur, pend); cur = ''; }
        var bits = p.match(/[^.!?。！？…\n]+[.!?。！？…]+["'”’)\]]*\s*|[^.!?。！？…\n]*\n|[^.!?。！？…\n]+$/g) || [p], c = '', first = true;
        bits.forEach(function (b) {
          if ((c + b).length > CHUNK && c) { push(c, first ? '\n\n' : ''); first = false; c = ''; }
          if (b.length > CHUNK) { for (var i = 0; i < b.length; i += CHUNK) { push(b.slice(i, i + CHUNK), first ? '\n\n' : ''); first = false; } } else c += b;
        });
        if (c) { push(c, first ? '\n\n' : ''); }
        pend = '\n\n';
        return;
      }
      var add = cur ? cur + '\n\n' + p : p;
      if (add.length > CHUNK && cur) { push(cur, pend); pend = '\n\n'; cur = p; } else cur = add;
    });
    if (cur) push(cur, pend);
    return { parts: parts, seps: seps };
  }
  function costOf(parts) { var s = 0; parts.forEach(function (p) { s += Math.max(COST[2], Math.ceil(p.length / COST[0]) * COST[1]); }); return s; }

  var EN_DOC = false;   // 2026.12.04 영어 1.0: 지금 다루는 글 전체가 영어인지(chunk 가 정함)
  function enAll(s) { s = String(s || ''); var la = (s.match(/[A-Za-z]/g) || []).length, hg = (s.match(/[\uAC00-\uD7A3\u3131-\u318E]/g) || []).length; return la >= 80 && hg <= Math.max(5, la * 0.01); }
  function post(body, ms, sig) {
    if (EN_DOC && (body.action === 'am.style' || body.action === 'am.humanize') && body.en == null) body.en = 1;   // 2026.12.04 영어 1.0: 글 전체가 영어인 문서만 en:1. 한국어 · 섞인 글은 그대로
    var ctl = 'AbortController' in window ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, ms || 120000) : 0;
    if (ctl && sig) { if (sig.aborted) ctl.abort(); else sig.addEventListener('abort', function () { ctl.abort(); }); }
    return fetch(API, { method: 'POST', body: JSON.stringify(body), redirect: 'follow', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .finally(function () { if (t) clearTimeout(t); });
  }
  /* 답이 늦으면 같은 요청을 한 번 더 보내고 먼저 온 답을 씀(세 번까지). 형제 사이트 13.42 와 같은 방식. 유료 조각은 작업 번호(rid)가 같아 한 번만 빠짐 */
  var HX = [20000, 30000], HX_TRY = 3;
  function hedge(body, total) {
    return new Promise(function (ok, no) {
      var n = 0, live = 0, end = false, last = null, tm = 0, cs = [], t0 = Date.now();
      var dl = setTimeout(function () { if (end) return; stop(); var e = new Error('timeout'); e.name = 'AbortError'; no(e); }, total + 1000);
      function stop() { end = true; clearTimeout(tm); clearTimeout(dl); cs.forEach(function (c) { try { c.abort(); } catch (x) { /* 그대로 */ } }); }
      function next(ms) {
        if (end) return;
        if (n < HX_TRY) { clearTimeout(tm); tm = setTimeout(fire, ms || 0); }
        else if (!live) { stop(); no(last || { name: 'AbortError', message: '' }); }
      }
      function fire() {
        if (end || n >= HX_TRY) return;
        n++; live++;
        var c = 'AbortController' in window ? new AbortController() : null; if (c) cs.push(c);
        post(body, Math.max(15000, total - (Date.now() - t0)), c && c.signal).then(function (r) {
          live--; if (end) return;
          if (r && (r.ok || (r.code && r.code !== 'SERVER'))) { stop(); ok(r); return; }   /* 결과, 또는 서버가 정한 답은 그대로 */
          last = r; if (!live) next(800);
        }, function (e) {
          live--; if (end) return;
          last = e; if (!live || (e && e.name === 'TypeError')) next(e && e.name === 'TypeError' ? 400 : 0);
        });
        clearTimeout(tm); if (n < HX_TRY) tm = setTimeout(fire, HX[Math.min(n, HX.length) - 1]);
      }
      fire();
    });
  }
  function checkPart(part, i) {
    var body = { action: 'am.style', _o: location.hostname, cid: cid(), ci: i, text: part, mode: 'check', tone: 'auto', pass: '' };
    var once = function () { return post(body, 120000).then(function (r) { if (!r || !r.ok) throw r || { message: '응답이 없어요. 잠시 뒤 다시 시도해 주세요.' }; return r; }); };
    return once().catch(function (e) { if (e && e.code) throw e; return new Promise(function (ok) { setTimeout(ok, 1200); }).then(once); });   /* 연결이 끊긴 경우만 한 번 더 */
  }
  function par(list, fn, step) {
    var res = new Array(list.length), next = 0, err = null, done = 0;
    function one() {
      if (err || next >= list.length) return Promise.resolve();
      var i = next++;
      return fn(list[i], i).then(function (r) { res[i] = r; done++; if (step) step(done, list.length); return one(); }, function (e) { err = err || e; });
    }
    var w = [];
    for (var k = 0; k < Math.min(PAR, list.length); k++) w.push(one());
    return Promise.all(w).then(function () { if (err) throw err; return res; });
  }
  /* 개선 조각: 말투가 정해질 때까지(첫 조각)는 하나씩, 그 뒤 4개씩. 형제 사이트와 같은 순서 */
  function parTone(list, fn, ready) {
    var res = new Array(list.length), next = 0, err = null;
    function one() { var i = next++; return fn(list[i], i).then(function (r) { res[i] = r; }, function (e) { if (!err) err = e || { message: '' }; }); }
    function solo() { return !err && next < list.length && ready && !ready() ? one().then(solo) : Promise.resolve(); }
    function lane() { return !err && next < list.length ? one().then(lane) : Promise.resolve(); }
    return solo().then(function () { var ls = [], k = Math.min(PAR, list.length - next); while (k-- > 0) ls.push(lane()); return Promise.all(ls); }).then(function () { if (err) throw err; return res; });
  }

  /* 여러 조각 합치기(형제 사이트 merge · judge 와 같은 숫자) */
  function judge(s) {
    var why = [], mk = function (k, w) { return { key: k, ko: J.B[k][0], label: J.B[k][1], why: w }; };
    if (s.chars < J.SHORT) return mk('short', ['글자 수 ' + s.chars + '자(' + J.SHORT + '자 미만은 판단하지 않음)']);
    if (s.rate >= J.UNFIT_RATE) why.push('AI 작성률 ' + s.rate + '%(부적합 기준 ' + J.UNFIT_RATE + '% 이상)');
    if (s.segN >= 2 && s.segAi * 100 >= s.segN * J.UNFIT_SEG) why.push('AI 검출 구간 ' + s.segAi + '/' + s.segN + '구간(부적합 기준 전체 구간의 절반 이상)');
    if (s.chat >= 1) why.push('AI 대화창 흔적 ' + s.chat + '곳(부적합 기준 1곳 이상)');
    if (why.length) return mk('unfit', why);
    if (s.rate >= J.RISK_RATE) why.push('AI 작성률 ' + s.rate + '%(고위험 기준 ' + J.RISK_RATE + '% 이상)');
    if (s.segAi >= 1) why.push('AI 검출 구간 ' + s.segAi + '/' + s.segN + '구간(고위험 기준 1구간 이상)');
    if (s.hi + s.mid >= 1) why.push('AI 점수 ' + J.MID + ' 이상 문장 ' + (s.hi + s.mid) + '개(고위험 기준 1개 이상)');
    if (why.length) return mk('risk', why);
    return mk('safe', ['AI 작성률 ' + s.rate + '%(안전 기준 ' + J.RISK_RATE + '% 미만)', 'AI 검출 구간 없음', 'AI 점수 ' + J.MID + ' 이상 문장 없음']);
  }
  function rateBand(M) {
    var B = M.band; if (!B || B.key === 'short') return B;
    var r = Math.round(+M.rate || 0), k = r >= J.UNFIT_RATE ? 'unfit' : r >= J.RISK_RATE ? 'risk' : 'safe';
    var why = ['AI 작성률 ' + r + '% · ' + (k === 'unfit' ? '기준치 초과' : k === 'risk' ? '고위험 구간(' + J.RISK_RATE + '~' + (J.UNFIT_RATE - 1) + '%)' : '안전 기준(' + J.RISK_RATE + '% 미만) 이내')];
    if (M.segN) why.push('AI 검출 구간 ' + (M.segAi || 0) + '/' + M.segN);
    return { key: k, ko: J.B[k][0], label: J.B[k][1], why: why };
  }
  function whyFix(w) { return String(w || '').replace(/AI 가능성 중간 이상 문장/g, 'AI 점수 ' + J.MID + ' 이상 문장').replace(/^(AI 작성률 \d+%)\((\d+)% 미만\)$/, '$1(안전 기준 $2% 미만)'); }
  function merge(rs) {
    var M = { sentences: [], chars: 0, aiChars: 0, aiN: 0, n: 0, lv: { hi: 0, mid: 0, low: 0 }, segN: 0, segAi: 0, chat: 0, feat: {}, crit: '', critName: '' }, one = null;
    rs.forEach(function (r) {
      var d = r.ai || {};
      if (rs.length === 1) one = d;
      (d.sentences || []).forEach(function (s) { M.sentences.push({ t: s.t, p: s.p, g: s.g, ai: s.ai, lock: s.lock }); });
      M.chars += d.chars || 0; M.aiChars += d.aiChars || 0; M.aiN += d.aiN || 0; M.n += d.n || 0;
      if (d.lv) { M.lv.hi += d.lv.hi || 0; M.lv.mid += d.lv.mid || 0; M.lv.low += d.lv.low || 0; }
      M.segN += d.segN || 0; M.segAi += d.segAi || 0; M.chat += d.chat || 0;
      (d.feat || []).forEach(function (f) { var o = M.feat[f.cat] = M.feat[f.cat] || { cat: f.cat, name: f.name, lock: 1 }; if (!f.lock) o.lock = 0; });
      M.crit = d.crit || M.crit; M.critName = d.critName || M.critName;
    });
    M.rate = M.chars ? Math.round(M.aiChars / M.chars * 100) : 0;
    if (one && one.band) M.band = { key: one.band.key, ko: one.band.ko, label: one.band.label, why: (one.band.why || []).map(whyFix) };
    else M.band = judge({ chars: M.chars, rate: M.rate, segN: M.segN, segAi: M.segAi, chat: M.chat, hi: M.lv.hi, mid: M.lv.mid });
    M.band = rateBand(M);   /* 2026.12.03 대표: 판정은 AI 작성률로만(20% 미만 안전 · 20~39% 고위험 · 40% 이상 부적합) */
    var open = [];   /* 무료: 글 전체에서 가장 뚜렷한 2개만 열고 나머지는 블라인드 */
    M.sentences.forEach(function (s, i) { if (!s.lock && (s.g || s.ai)) open.push(i); });
    open.sort(function (a, b) { return (M.sentences[b].p || 0) - (M.sentences[a].p || 0) || a - b; });
    open.slice(SHOW).forEach(function (i) { M.sentences[i].lock = true; });
    M.open = open.slice(0, SHOW).sort(function (a, b) { return a - b; });
    M.feats = Object.keys(M.feat).map(function (k) { return M.feat[k]; });
    M.critName = String(M.critName || '').replace(/AIMarker/g, BN());
    return M;
  }
  /* 결과 화면을 다시 그릴 만큼만 추린 것(결제하러 갔다가 돌아오면 다시 검사하지 않고 보여 줌) */
  function slim(M) {
    var keep = [], open = [];
    M.sentences.forEach(function (s, i) { if (M.open.indexOf(i) >= 0) { open.push(keep.length); keep.push(s); } });
    M.sentences.forEach(function (s, i) { if (M.open.indexOf(i) < 0 && keep.length < M.open.length + 5 && s.t) keep.push({ t: String(s.t).slice(0, 300), lock: true }); });
    return { sentences: keep, open: open, chars: M.chars, aiChars: M.aiChars, aiN: M.aiN, n: M.n, lv: M.lv, segN: M.segN, segAi: M.segAi, chat: M.chat, rate: M.rate, band: M.band, feats: M.feats, critName: M.critName };
  }

  /* ---------- 화면 ---------- */
  var ST = { res: null, name: '', text: '', src: null, tool: null, paying: false };
  function bk(k) { return { unfit: 'u', risk: 'r', safe: 's' }[k] || 'n'; }
  function head(M) {
    var r = M.rate, k = M.band.key;
    if (k === 'unfit') return { h: 'AI 작성률 <em>' + r + '%</em>, 지금 낮추세요', p: 'AI 작성 패턴이 많아 제출처 검사에서 위험한 수준이에요.' };   /* 2026.12.12 15:18 대표 표: '제출 전에 낮추세요' → '지금 낮추세요'. 15:33 설명 줄 다시 둠, 15:41 대표: 설명 글 '…위험한 수준이에요.' */
    if (k === 'risk') return { h: 'AI 작성률 <em>' + r + '%</em>, 제출 전에 낮추는 걸 권장해요', p: 'AI 작성 패턴이 있어요.' };
    if (k === 'safe') return { h: 'AI 작성률 <em>' + r + '%</em>, 안전 구간이에요', p: '제출 전에 한 번 더 낮춰 두면 더 안심할 수 있어요.' };
    return { h: '글이 짧아 판정하지 않았어요', p: J.SHORT + '자 이상 넣어 다시 검사해 주세요.' };
  }
  function judgeLine(M) {
    var k = M.band.key;
    if (k === 'unfit') return 'AI 작성 패턴이 많은 편이에요. 제출 전에 개선을 권해요.';
    if (k === 'risk') return '일부 구간에 AI 작성 패턴이 몰려 있어요.';
    if (k === 'safe') return 'AI 작성 패턴이 적은 편이에요.';
    return '글이 짧으면 판정하지 않아요.';
  }
  function render(M, box) {
    var c = bk(M.band.key), hd = head(M), locked = [], shown = [], can = M.band.key !== 'short';
    M.sentences.forEach(function (s, i) { if (M.open.indexOf(i) >= 0) shown.push(i); });
    var aiHidden = Math.max(0, M.aiN - shown.length);
    M.sentences.forEach(function (s, i) { if (shown.indexOf(i) < 0 && locked.length < 5 && s.t) locked.push(s); });
    var sHtml = shown.map(function (i, k) { var s = M.sentences[i]; return '<li class="kc-s is-open"><span class="kc-s__n">' + (k + 1) + '</span><p><mark>' + esc(s.t) + '</mark></p><em>AI 패턴 검출</em></li>'; }).join('');   /* 2026.12.12 15:48 대표 'AI 점수 100 > AI 패턴 검출' */
    var lHtml = locked.map(function (s, k) { return '<li class="kc-s"><span class="kc-s__n">' + (shown.length + k + 1) + '</span><p>' + esc(s.t) + '</p></li>'; }).join('');
    var openF = M.feats.filter(function (f) { return !f.lock; }), lockF = M.feats.length - openF.length;
    var why = (M.band.why || []).slice(0, 3).map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('');
    var date = new Date();
    var dstr = date.getFullYear() + '.' + (date.getMonth() + 1) + '.' + date.getDate();
    var payBtn = function (from, label) { return '<button type="button" class="kc-cta__go" data-kc-pay="' + from + '">' + ico('bolt') + '<span>' + label + '</span></button>'; };
    box.innerHTML =
      '<div class="kc-res">' +
        '<div class="kc-res__hd"><div><span class="kc-eb">FREE REPORT</span><h2>AI 작성률 진단 결과</h2></div>' +
        '<button type="button" class="kc-res__again" data-kc-again>' + ico('redo') + '다른 글 검사</button></div>' +
        '<div class="kc-res__grid">' +
          '<article class="kc-rep kc-rise ' + 'is-' + c + '">' +
            '<div class="kc-rep__top"><span class="kc-rep__logo">' + ico('rpt') + '</span><div class="kc-rep__nm"><b>' + esc(ST.name || '붙여 넣은 글') + '</b><small>' + n2(M.chars) + '자 · 문장 ' + n2(M.n) + '개 · ' + dstr + '</small></div>' +
            (M.critName ? '<span class="kc-crit">' + esc(M.critName) + '</span>' : '') + '</div>' +
            '<div class="kc-rep__body">' +
              '<div class="kc-sum"><div class="kc-g" role="img" aria-label="AI 작성률 ' + M.rate + '퍼센트"><svg viewBox="0 0 188 188"><circle class="trk" cx="94" cy="94" r="80"/><circle class="val" cx="94" cy="94" r="80" data-kc-arc/></svg>' +
              '<div class="kc-g__c"><b><span data-kc-num>0</span><small>%</small></b><span>AI 작성률</span></div></div>' +
              '<div class="kc-judge"><span class="kc-pill">' + esc(M.band.ko) + '</span><h3>' + esc(M.band.label) + '</h3><p>' + esc(judgeLine(M)) + '</p>' +
              '<div class="kc-scale" aria-hidden="true"><i></i><i></i><i></i><em data-kc-mark style="left:0%"></em></div>' +
              '<div class="kc-scale__lb"><span>안전 0~19%</span><span>고위험 20~39%</span><span>부적합 40~100%</span></div></div></div>' +
              '<div class="kc-stats"><div class="kc-stat"><small>AI 패턴 문장</small><b>' + n2(M.aiN) + '<i>/ ' + n2(M.n) + '문장</i></b></div>' +
              '<div class="kc-stat"><small>AI 검출 구간</small><b>' + n2(M.segAi) + '<i>/ ' + n2(M.segN) + '구간</i></b></div>' +
              '<div class="kc-stat"><small>AI 패턴 유형</small><b>' + n2(M.feats.length) + '<i>가지</i></b></div></div>' +
              (why ? '<div class="kc-why"><b>판정 근거</b><ul>' + why + '</ul></div>' : '') +
              (M.n ? '<div class="kc-sents"><div class="kc-sents__hd"><b>AI 패턴 문장</b><span>' + shown.length + '개 공개 · ' + n2(aiHidden) + '개 가려짐</span></div>' +
                (sHtml ? '<ol class="kc-sl">' + sHtml + '</ol>' : '') +
                (lHtml ? '<div class="kc-lockwrap"><ol class="kc-sl" aria-hidden="true">' + lHtml + '</ol>' +
                  '<div class="kc-blind"><span class="kc-blind__ic">' + ico('lock') + '</span><b>나머지 AI 패턴 문장 ' + n2(aiHidden) + '개는 결제하면 함께 개선돼요</b>' +
                  '<p>가려진 문장까지 한 번에 다듬어, 같은 형식의 파일로 드려요.</p>' +
                  '<button type="button" data-kc-pay="blind">' + ico('bolt') + '지금 AI 작성률 낮추기</button></div></div>' : '') +
              '</div>' : '') +
              (M.feats.length ? '<div class="kc-feat"><b>이 글에서 보인 AI 패턴</b>' + openF.map(function (f) { return '<span class="kc-chip">' + esc(f.name) + '</span>'; }).join('') +
                (lockF ? '<span class="kc-chip is-lock">' + ico('lock') + lockF + '가지 더</span>' : '') + '</div>' : '') +
            '</div>' +
          '</article>' +
          '<aside class="kc-cta kc-rise" aria-label="AI 작성률 정밀 개선">' +
            '<span class="kc-cta__eb">' + ico('bolt') + 'AI 작성률 정밀 개선</span>' +   /* 2026.12.12 15:33 대표 표: '정밀 개선' 그대로(15:18 '개선'에서 되돌림) */
            '<h3>' + hd.h + '</h3>' + (hd.p ? '<p>' + esc(hd.p) + '</p>' : '') +
            (can ?
              '<div class="kc-price' + (wasN() ? ' has-was' : '') + '">' +
                (wasN() ? '<p class="kc-was"><span>정가</span><s>' + n2(wasN()) + '원</s><em>' + offPct() + '% 할인</em></p>' : '') +
                '<b>' + n2(CFG.price || 39000) + '<i>원</i></b><span>' + esc(CFG.priceNote || '문서 1건') + '</span>' +   /* 2026.12.12 15:33 대표 표: '문서 1건 · 20만 자까지' → '문서 1건'(형제는 CFG.priceNote) */
                '</div>' +   /* 2026.12.12 15:18 대표 표: '60,000원 할인 혜택' 줄 삭제 */
              '<ul class="kc-inc">' + (CFG.inc || ['원문 의미는 그대로, AI 패턴만 정밀 개선', '원본 파일 형식 유지', 'AI 작성률 결과확인서 제공', '결제 즉시 시작 · 평균 5분 안에 이메일로 받기']).map(function (x) { return '<li>' + ico('check') + esc(x === '블라인드된 문장까지 문서 전체 개선' ? '가려진 문장까지 문서 전체 개선' : x) + '</li>'; }).join('') + '</ul>' +   /* 2026.12.12 15:18 · 15:33 대표 표(카피클린 네 줄). 형제는 CFG.inc */
              docLine() + payBtn('cta', '지금 AI 작성률 낮추기') +
              '<p class="kc-cta__fine">성균관컨설팅 안전결제를 통해 진행되며, 결제 완료 즉시 자동 개선이 시작됩니다.</p>' +
              '<div class="kc-cta__as" style="grid-template-columns:repeat(2,minmax(0,1fr))"><span>' + ico('shield') + '성균관컨설팅<br>안전결제</span><span>' + ico('bolt') + '결제 즉시<br>자동 개선</span><span>' + ico('user') + '회원가입<br>없이</span><span>' + ico('lock') + '철저한 문서 보안<br>및 자동 삭제</span></div>' +
              ''   /* 2026.12.12 15:41 대표 '전문 에디터 ~ 별도 견적 여기 멘트들은 지워줘' → 결과 칸 맨 아래 프리미엄 링크 뺌(끝난 화면 링크는 그대로) */
              : '<button type="button" class="kc-cta__go" data-kc-again>' + ico('redo') + '<span>다시 검사하기</span></button>') +
          '</aside>' +
        '</div>' +
      '</div>' +
      (can ? '<div class="kc-dock" data-kc-dock><div class="kc-dock__v is-' + c + '"><b>' + M.rate + '%</b><small>' + esc(M.band.ko) + '</small></div><button type="button" data-kc-pay="dock">AI 작성률 낮추기 · ' + won() + '</button></div>' : '');   /* 2026.12.12 15:18 대표 '작성률 낮추기 앞에 61%는 좀 별로다' → 아래 줄에는 할인율 없음 */
    box.hidden = false;
    var arc = $('[data-kc-arc]', box), num = $('[data-kc-num]', box), mark = $('[data-kc-mark]', box), L = 2 * Math.PI * 80;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (arc) arc.style.setProperty('--kcd', (L * M.rate / 100).toFixed(1) + ' ' + L.toFixed(1));
        if (mark) mark.style.left = Math.max(1.5, Math.min(98.5, M.rate)) + '%';
        var t0 = performance.now(), D = 1100;
        (function tick(now) { var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); if (num) num.textContent = Math.round(M.rate * e); if (k < 1) requestAnimationFrame(tick); })(t0);
      });
    });
    setTimeout(function () {   /* 탭이 뒤에 있어 그림 갱신이 멈춘 경우에도 마지막 값은 꼭 보이게 */
      if (num) num.textContent = M.rate;
      if (arc) arc.style.setProperty('--kcd', (L * M.rate / 100).toFixed(1) + ' ' + L.toFixed(1));
      if (mark) mark.style.left = Math.max(1.5, Math.min(98.5, M.rate)) + '%';
    }, 1600);
    var dock = $('[data-kc-dock]', box), cta = $('.kc-cta__go', box), raf = 0;   /* 휴대폰: 결과를 보는 동안 결제 단추가 화면에 없으면 아래 고정 줄 */
    function dockPaint() {
      raf = 0; if (!dock) return;
      if (box.hidden || !dock.isConnected) { skq(false); return; }
      var vh = window.innerHeight, r = box.getBoundingClientRect(), c2 = cta ? cta.getBoundingClientRect() : null;
      var ctaIn = c2 && c2.top < vh && c2.bottom > 0;
      dock.classList.toggle('is-on', r.top < vh * 0.5 && r.bottom > vh * 0.4 && !ctaIn);
      /* 사이트의 휴대폰 아래 빠른 메뉴(.skq)가 결제 줄을 덮지 않게: 결제 줄이 보이는 동안만 빠른 메뉴를 잠깐 숨김 */
      if (skq(dock.classList.contains('is-on') && getComputedStyle(dock).display !== 'none')) dock.style.setProperty('padding-right', '14px', 'important');
    }
    if (dock) { window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(dockPaint); }, { passive: true }); setTimeout(dockPaint, 700); }
  }

  function skq(hide) {
    var q = document.querySelectorAll('.skq');
    for (var i = 0; i < q.length; i++) { if (hide) q[i].style.setProperty('display', 'none', 'important'); else q[i].style.removeProperty('display'); }
    return q.length > 0;
  }

  /* ---------- 검사한 문서 보관(결제하고 돌아올 때까지 이 브라우저에만) ---------- */
  function jobSave(M, text, src) {
    var fileOk = !!(src && src.file && (src.text === text || canon(src.text) === text));   /* 올린 파일의 글 그대로일 때만 같은 형식으로 되돌림(고쳐 넣은 글은 새 워드 파일) */
    var j = { v: 1, id: 'kc' + hstr(text) + text.length.toString(36), at: Date.now(), name: ST.name || '', chars: text.length,
      kind: fileOk ? src.kind : '', hasDoc: fileOk ? !!src.hasDoc : false, cut: fileOk ? !!src.cut : false, cutAt: fileOk ? (src.cutAt || 0) : 0, file: fileOk,
      rate: M.rate, band: M.band.key, slim: slim(M) };
    if (!lset('kc_job', j)) { j.slim = null; lset('kc_job', j); }
    return Promise.all([dbPut('t', text), dbPut('f', fileOk ? src.file : null)]).then(function (a) { if (a[0] == null) { try { sessionStorage.setItem('kc_t', text); } catch (e) { /* 그대로 */ } } return j; });
  }
  function jobGet() { var j = lget('kc_job'); if (j && j.v === 1 && j.id && Date.now() - (j.at || 0) < DAY) return j; return null; }
  function jobText() { return dbGet('t').then(function (t) { if (typeof t === 'string' && t) return t; try { return sessionStorage.getItem('kc_t') || ''; } catch (e) { return ''; } }); }
  function jobDrop() { lset('kc_job', null); dbPut('t', null); dbPut('f', null); try { sessionStorage.removeItem('kc_t'); } catch (e) { /* 그대로 */ } }

  /* 2026.12.03 형제: 결제할 문서(검사한 그대로). 결제 카드 한 줄 · 주문서 '개선할 문서' 칸에 씀 */
  function docInfo() {
    var s = ST.src, t = ST.text || '', file = !!(s && s.file && (s.text === t || canon(s.text) === t)), ext = file ? String(s.kind || '').toLowerCase() : '';
    if (file && !ext) { var m = /\.([a-z0-9]{2,5})$/i.exec(String(ST.name || '')); ext = m ? m[1].toLowerCase() : ''; }
    return { file: file, edit: !!(s && s.file && !file), paste: !s && !ST.name, name: String(ST.name || ''), ext: ext, chars: t.length };
  }
  var DOC_K = { hwp: '한글 파일', hwpx: '한글 파일', docx: '워드 파일', pdf: 'PDF 파일', txt: '텍스트 파일', md: '텍스트 파일' };
  function docLine() {
    if (!CFG.brand) return '';
    var d = docInfo(), tag = d.file ? (d.ext === 'hwpx' ? 'HWP' : (d.ext || 'FILE').toUpperCase()) : 'TXT';
    var meta = d.file ? (DOC_K[d.ext] ? DOC_K[d.ext] + ' · ' : '') + n2(d.chars) + '자 · 이 문서가 그대로 개선돼요'
      : d.paste ? n2(d.chars) + '자만 개선돼요 · 문서 전체는 파일로 올려 주세요' : n2(d.chars) + '자' + (d.edit ? ' · 고친 글은 워드 파일로 받아요' : '');
    return '<div class="kc-doc' + (d.paste ? ' is-text' : '') + '"><span class="kc-doc__ic" aria-hidden="true">' + esc(tag) + '</span><span class="kc-doc__m"><span class="kc-doc__l">개선할 문서</span><b>' + esc(d.paste ? '붙여 넣은 글' : (d.name || '검사한 글')) + '</b><small>' + esc(meta) + '</small></span></div>';
  }
  function docHash(M) {
    if (!CFG.brand || String(CFG.buy || '').indexOf('#') >= 0) return '';
    try {
      var d = docInfo(), o = { v: 1, n: d.paste ? '' : d.name.slice(0, 80), c: d.chars, k: d.file ? d.ext : '', f: d.file ? 1 : 0, p: d.paste ? 1 : 0, e: d.edit ? 1 : 0, r: M && typeof M.rate === 'number' ? M.rate : -1, b: String(CFG.brand), u: location.origin + location.pathname };
      return '#kcdoc=' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } catch (e) { return ''; }
  }

  /* ---------- 결제로 ---------- */
  function goPay(from) {
    var M = ST.res;
    if (!M || M.band.key === 'short' || ST.paying) return;
    if (CFG.demo || !CFG.buy) { toast('데모에서는 결제로 넘어가지 않아요.'); return; }
    ST.paying = true;
    $$('[data-kc-pay]').forEach(function (b) { b.disabled = true; b.classList.add('is-wait'); });
    try { if (typeof window.ChannelIO === 'function') window.ChannelIO('track', 'KcPay', { from: from || '', rate: M.rate, band: M.band.key, chars: M.chars }); } catch (e) { /* 그대로 */ }
    var hash = docHash(M), go = function () { var u = CFG.buy + hash; try { if (typeof window.kcFastBuy === 'function' && window.kcFastBuy(u)) return; } catch (e) { /* 그대로 */ } location.href = u; };   /* 2026.12.03 형제: 주문서에 '개선할 문서'. 2026.12.12 15:48: skkc.co.kr 공통 코드(q2f)가 있으면 상품 쪽 없이 바로 결제 화면 */
    within(jobSave(M, ST.text, ST.src), 2500, null).then(go, go);
    setTimeout(function () { ST.paying = false; $$('[data-kc-pay]').forEach(function (b) { b.disabled = false; b.classList.remove('is-wait'); }); }, 8000);   /* 뒤로 돌아온 경우 */
  }

  /* ---------- 프리미엄(사람이 직접 첨삭) 상담: 눈에 덜 띄는 곳에만 ---------- */
  function chatMsg() {
    var M = ST.res, L = [];
    if (CFG.demo) L.push('[데모 테스트]');
    if (M) { L.push('[' + BN() + ' 검사 결과] AI 작성률 ' + M.rate + '% · ' + M.band.ko + ' · ' + n2(M.chars) + '자'); }
    L.push(PREM() ? '전문 에디터 직접 첨삭(프리미엄) 견적을 받고 싶어요.' : '문서 개선 문의예요.');
    return L.join('\n');
  }
  function toast(m) {
    var host = $('.kc') || document.body, t = document.createElement('div');
    t.className = 'kc-toast'; t.setAttribute('role', 'status'); t.textContent = m;
    host.appendChild(t); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 3600);
  }
  function copyText(s) {
    try { if (navigator.clipboard) return navigator.clipboard.writeText(s); } catch (e) { /* 아래로 */ }
    var ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e2) { /* 그대로 */ }
    document.body.removeChild(ta);
  }
  function openChat(from, msg) {
    var m = msg || chatMsg(), ok = false;
    try {
      if (typeof window.ChannelIO === 'function') {
        window.ChannelIO('openChat', undefined, m); ok = true;
        try { window.ChannelIO('track', 'KcConsult', { from: from || '' }); } catch (e1) { /* 그대로 */ }
      }
    } catch (e) { ok = false; }
    if (!ok) { var u = CFG.chatUrl || 'https://skcdesk.channel.io/home'; if (/^mailto:/i.test(u)) { location.href = u + (u.indexOf('?') < 0 ? '?' : '&') + 'subject=' + encodeURIComponent(BN() + ' 문의') + '&body=' + encodeURIComponent(m); } else { copyText(m); window.open(u, '_blank', 'noopener'); } }
  }
  /* 부드럽게 움직이고, 탭이 뒤에 있어 전혀 움직이지 않았으면 그 자리로 바로 옮김 */
  function smoothTo(y) {
    y = Math.max(0, Math.round(y));
    var y0 = window.pageYOffset;
    try { window.scrollTo({ top: y, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, y); }
    setTimeout(function () { if (Math.abs(window.pageYOffset - y0) < 2 && Math.abs(y - y0) > 2) window.scrollTo(0, y); }, 1000);
  }
  /* 위에 고정된 머리(아임웹 sgkHeader) 높이만큼 띄워서 멈춤. 없으면 기본값 */
  function hdGap(def) {
    var hd = document.getElementById('sgkHeader');
    if (hd) { var r = hd.getBoundingClientRect(); if (r.height && r.top <= 1 && r.bottom > 0) return Math.round(r.bottom) + 16; }
    return def;
  }
  function scrollToEl(el, center) { if (el) smoothTo(el.getBoundingClientRect().top + window.pageYOffset - (center ? Math.max(120, hdGap(0) + 24) : hdGap(76))); }
  /* 검사 칸으로 부드럽게 올라가 글 칸에 바로 입력. 아임웹 쪽의 # 링크 처리보다 먼저(잡기 단계) 받아 두 번 움직이지 않게 */
  window.addEventListener('click', function (e) {
    var top = e.target.closest && e.target.closest('a[href="#kcCheck"]');
    if (!top || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var tl = document.getElementById('kcCheck'); if (!tl) return;
    e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    smoothTo(tl.getBoundingClientRect().top + window.pageYOffset - hdGap(110));
    setTimeout(function () { var x = $('[data-kc-ta]', tl); if (x && !x.closest('[hidden]')) { try { x.focus({ preventScroll: true }); } catch (er) { x.focus(); } } }, 650);
  }, true);
  document.addEventListener('click', function (e) {
    var p = e.target.closest && e.target.closest('[data-kc-pay]');
    if (p) { e.preventDefault(); goPay(p.getAttribute('data-kc-pay')); return; }
    var b = e.target.closest && e.target.closest('[data-kc-chat]');
    if (b) { e.preventDefault(); openChat(b.getAttribute('data-kc-chat'), b.getAttribute('data-kc-msg') || ''); return; }
  });

  /* 글 꺼내기 도구(textin.js)가 늦게 올 수 있어 잠깐 기다림(배포판은 kc-check.js 가 불러옴) */
  function textIn() {
    return new Promise(function (ok, no) {
      var t0 = Date.now();
      (function wait() {
        if (window.AMTextIn && typeof window.AMTextIn.read === 'function') ok(window.AMTextIn);
        else if (Date.now() - t0 > 9000) no(new Error('파일을 여는 도구를 불러오지 못했어요. 글을 복사해 붙여 넣어 주세요.'));
        else setTimeout(wait, 150);
      })();
    });
  }
  /* 파일 → { name, kind, kindKo, text(50만 자까지 전체), chars, cut(늘 false), cutAt, over, est, hasDoc, file }
     2026.12.18: 한도를 넘으면 앞부분만 쓰지 않고 over(나눠 올리기 안내). PDF 를 끝 쪽까지 못 읽었으면(textin more) 읽은 쪽 비율로 전체 분량(est)을 짐작 */
  function readFile(f) {
    return textIn().then(function (T) { return T.read(f).then(function (r) { return [T, r]; }); }).then(function (x) {
      var T = x[0], r = x[1], t = canon(r.text || ''), n = t.length, more = !!r.more;
      if (!more && r.kind === 'pdf' && !(T.MAXC >= MAXC) && t.replace(/\s+/g, '').length > 240000) more = true;   /* 예전 textin(PDF 를 빈칸 뺀 24만 자까지만 읽음)이 브라우저에 남아 있는 동안: 앞쪽만 읽혔으면 나눠 올리기 */
      var est = more && r.pagesRead > 0 && r.pagesAll > r.pagesRead ? Math.round(n * r.pagesAll / r.pagesRead) : n;
      var over = n > MAXC || more;
      return { name: String(f.name || '파일').slice(0, 80), kind: r.kind || '', kindKo: r.kindKo || '', text: over ? '' : t, chars: (r.text || '').length, cut: false, cutAt: 0, over: over, est: Math.max(n, est), hasDoc: !!r.doc, file: f };
    });
  }

  /* ---------- 검사 칸 ---------- */
  function init(tool) {
    var ta = $('[data-kc-ta]', tool), go = $('[data-kc-go]', tool), cnt = $('[data-kc-count]', tool), inp = $('[data-kc-in]', tool), pick = $('[data-kc-pick]', tool);
    var fileEl = $('[data-kc-file]', tool), busyEl = $('[data-kc-busy]', tool), errEl = $('[data-kc-err]', tool), runEl = $('[data-kc-run]', tool), doneEl = $('[data-kc-done]', tool), body = $('[data-kc-body]', tool);
    var resBox = document.getElementById(tool.getAttribute('data-kc-res') || 'kcRes');
    var busy = false, src = null, overEl = null;
    tagCss(); tagSet(tool, 'idle');
    /* 2026.12.18 한도를 넘은 파일: 검사 단추 대신 나눠 올리기 안내(문서 글자 수는 쓰지 않음, 대표 22:34) */
    function overOff() { if (overEl) { if (overEl.parentNode) overEl.parentNode.removeChild(overEl); overEl = null; } go.style.removeProperty('display'); }
    function overOn(n) {
      overOff();
      overEl = document.createElement('div'); overEl.setAttribute('data-kc-over', ''); overEl.setAttribute('role', 'alert');
      overEl.style.cssText = 'display:block!important;margin:0 0 12px!important;padding:16px 18px!important;border-radius:14px!important;background:#fff8eb!important;border:1px solid #f5d9a6!important;color:#3b2a0a!important;text-align:left!important';
      overEl.innerHTML = '<b style="display:block!important;font-size:16.5px!important;font-weight:800!important;line-height:1.45!important;margin:0 0 6px!important;color:#3b2a0a!important">' + esc(OVER_T) + '</b>' +
        '<span style="display:block!important;margin:0!important;font-size:14px!important;line-height:1.65!important;font-weight:550!important;color:#57411a!important">' + esc(overMsg(n)) + '</span>';
      go.insertAdjacentElement('beforebegin', overEl); go.style.setProperty('display', 'none', 'important');
    }
    tool.addEventListener('keydown', function (e) { var n = e.target && e.target.closest ? e.target.closest('.kc-tool__tag[data-kc-new]') : null; if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); reset(); } });
    function err(m) { if (!errEl) return; errEl.textContent = m || ''; errEl.hidden = !m; }
    function count() {
      var n = canon(ta.value).length;
      cnt.textContent = n2(n) + '자' + (n && n < J.SHORT ? ' · ' + J.SHORT + '자부터 검사' : '');
      cnt.classList.toggle('is-ok', n >= J.SHORT);
      go.disabled = busy || n < J.SHORT;
    }
    function chip() {
      if (!fileEl) return;
      pxCss();
      if (!src) { fileEl.hidden = true; fileEl.innerHTML = ''; return; }
      fileEl.hidden = false;
      fileEl.innerHTML = '<span class="kc-file__ic">' + ico('file') + '</span><span class="kc-file__nm"><b>' + esc(src.name) + '</b><small>' + (kcRound(src.name) ? '<em class="kc-file__rd">' + kcRound(src.name) + '차 개선본</em>' : '') + esc(src.kindKo || '파일') + (src.over ? '' : ' · ' + n2(src.chars) + '자') + '</small></span><button type="button" class="kc-file__x" data-kc-unfile aria-label="올린 파일 빼기">' + ico('x') + '</button>';
    }
    function takeFile(f) {
      if (!f || busy) return;
      err(''); overOff();
      busyEl.hidden = false; $('span', busyEl).textContent = '“' + String(f.name || '파일').slice(0, 30) + '”에서 글을 꺼내는 중';
      readFile(f).then(function (s) {
        busyEl.hidden = true;
        if (s.over) { ta.value = ''; src = s; ST.name = s.name; chip(); count(); overOn(s.est); return; }   /* 2026.12.18 한도를 넘으면 검사 · 결제 전에 안내 */
        ta.value = s.text; src = s; ST.name = s.name; chip(); count();
        if (canon(ta.value).length >= J.SHORT) start();   /* 파일을 올리면 바로 검사 */
      }).catch(function (e) { busyEl.hidden = true; err((e && e.message) || '파일에서 글을 꺼내지 못했어요. 글을 복사해 붙여 넣어 주세요.'); });
    }
    ta.addEventListener('input', function () { if (overEl) { overOff(); if (src && src.over) { src = null; ST.name = ''; chip(); } } if (src && !ta.value) { src = null; ST.name = ''; chip(); } count(); });
    if (pick) pick.addEventListener('change', function () { takeFile(pick.files && pick.files[0]); pick.value = ''; });
    tool.addEventListener('click', function (e) {
      if (e.target.closest('[data-kc-unfile]')) { overOff(); src = null; ST.name = ''; ta.value = ''; chip(); count(); ta.focus(); }
      if (e.target.closest('[data-kc-sample]')) { overOff(); src = null; ST.name = '예시 글(논문 서론 · 일기)'; chip(); ta.value = SAMPLE; count(); }
      if (e.target.closest('[data-kc-new]')) { reset(); }
      if (e.target.closest('[data-kc-view]') && resBox) { scrollToEl(resBox); }
    });
    ['dragenter', 'dragover'].forEach(function (ev) { inp.addEventListener(ev, function (e) { e.preventDefault(); if (!busy) inp.classList.add('is-drag'); }); });
    ['dragleave', 'dragend'].forEach(function (ev) { inp.addEventListener(ev, function (e) { if (e.target === inp || !inp.contains(e.relatedTarget)) inp.classList.remove('is-drag'); }); });
    inp.addEventListener('drop', function (e) { e.preventDefault(); inp.classList.remove('is-drag'); var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) takeFile(f); });
    if (resBox) resBox.addEventListener('click', function (e) { if (e.target.closest('[data-kc-again]')) { reset(); scrollToEl(tool, true); } });

    function reset() {
      ST.res = null; ST.text = ''; ST.src = null; src = null; ST.name = ''; ta.value = ''; overOff(); chip(); err(''); jobDrop();
      var fn0 = lget('kc_fin'); if (fn0 && !fn0.hide) { fn0.hide = 1; lset('kc_fin', fn0); }
      if (doneEl) doneEl.hidden = true; if (body) body.hidden = false;
      var fl = $('[data-kc-flow]', tool); if (fl) fl.hidden = true; flowHead(false); tagSet(tool, 'idle');
      if (resBox) { resBox.hidden = true; resBox.innerHTML = ''; }
      skq(false);
      count(); setTimeout(function () { try { ta.focus(); } catch (e) { /* 그대로 */ } }, 60);
    }
    function doneCard(M) {
      if (body) body.hidden = true;
      if (!doneEl) return;
      doneEl.hidden = false; tagSet(tool, 'new');
      var X = CFG.txt || {}, tx = function (k, d) { var v = X[k] || d; if (k === 'go' && v === '지금 문서 개선하기') v = '지금 AI 작성률 낮추기'; return esc(v); };
      doneEl.innerHTML = '<span class="kc-pill is-' + bk(M.band.key) + '">' + (M.band.key === 'unfit' && X.unfit ? esc(X.unfit) : esc(M.band.ko)) + '</span><span class="kc-done__v is-' + bk(M.band.key) + '" style="color:var(--kcb)">' + M.rate + '<small>%</small></span>' +
        '<p>' + tx('done', 'AI 작성률 검사를 마쳤어요.') + '</p>' +
        '<div class="kc-done__row">' + (M.band.key !== 'short' ? '<button type="button" class="kc-btn2 kc-btn2--g" data-kc-pay="done">' + ico('bolt') + tx('go', '지금 AI 작성률 낮추기') + '</button>' : '') +
        '<button type="button" class="kc-btn2 kc-btn2--w" data-kc-view>' + ico('down') + tx('view', '결과 보기') + '</button><button type="button" class="kc-btn2 kc-btn2--w" data-kc-new>' + ico('redo') + tx('again', '다른 글') + '</button></div>';
    }

    /* 진행 화면 */
    var R = { shown: 0, target: 0, timer: 0 };
    function runSet(stepNo, partTxt) {
      $$('[data-s]', runEl).forEach(function (li) { var s = +li.getAttribute('data-s'); li.className = s < stepNo ? 'is-done' : s === stepNo ? 'is-on' : ''; });
      var sm = $('[data-kc-part]', runEl); if (sm) sm.textContent = partTxt || '';
    }
    function runPaint() {
      var c = $('.val', runEl), b = $('[data-kc-pct]', runEl);
      if (c) c.style.setProperty('--kcr', (3.02 * R.shown).toFixed(1) + ' 302');
      if (b) b.innerHTML = Math.round(R.shown) + '<small>%</small>';
    }
    function runStart(total) {
      runEl.hidden = false; R.shown = 0; R.target = 12; runSet(1, ''); runPaint();
      clearInterval(R.timer);
      R.timer = setInterval(function () { if (R.shown < R.target) R.shown = Math.min(R.target, R.shown + Math.max(0.4, (R.target - R.shown) * 0.08)); else if (R.target < 92) R.target += 0.25; runPaint(); }, 60);
      setTimeout(function () { if (!runEl.hidden) { runSet(2, total > 1 ? '0/' + total + ' 구간' : ''); R.target = Math.max(R.target, 22); } }, 650);
    }
    function runStep(done, total) { R.target = Math.max(R.target, 22 + 62 * done / total); runSet(2, total > 1 ? done + '/' + total + ' 구간' : ''); }
    function runEnd(ok) {
      return new Promise(function (res) {
        if (!ok) { clearInterval(R.timer); runEl.hidden = true; res(); return; }
        runSet(3, ''); R.target = 100;
        setTimeout(function () { R.shown = 100; runPaint(); runSet(4, ''); setTimeout(function () { clearInterval(R.timer); runEl.hidden = true; res(); }, 420); }, 520);
      });
    }

    function start() {
      var t = canon(ta.value);
      if (busy || t.length < J.SHORT) return;
      if (!API) { err('검사 서버 주소가 없어요.'); return; }
      if (t.length > MAXC) { err(OVER_T + '. 글을 ' + splitN(t.length) + '번에 나눠 넣어 주세요.'); return; }   /* 2026.12.18 앞부분만 검사 · 개선하지 않음 */
      busy = true; err(''); go.disabled = true;
      var parts = chunk(t).parts, s0 = src;
      runStart(parts.length);
      par(parts, checkPart, function (d, n) { runStep(d, n); }).then(function (rs) {
        var M = merge(rs);
        ST.res = M; ST.text = t; ST.src = s0;
        jobSave(M, t, s0);   /* 결제하러 가기 전에 미리(휴대폰은 넘어갈 때 저장이 끊길 수 있어) */
        return runEnd(true).then(function () {
          busy = false;
          doneCard(M);
          if (resBox) { render(M, resBox); setTimeout(function () { scrollToEl(resBox); }, 80); }
          try { if (typeof window.ChannelIO === 'function') window.ChannelIO('track', 'KcFreeCheck', { rate: M.rate, band: M.band.key, chars: M.chars }); } catch (e) { /* 그대로 */ }
          if (ST.autoPay) { ST.autoPay = false; if (M.band.key !== 'short') setTimeout(function () { toast(kcRound(ST.name) ? '검사가 끝났어요. ' + (kcRound(ST.name) + 1) + '차 개선 결제 화면으로 이어서 갈게요.' : '검사가 끝났어요. 결제 화면으로 이어서 갈게요.'); goPay('mail'); }, 1600); }   /* 2026.12.19 대표 17:34 '결제까지 그래야 자동화지' */
        });
      }).catch(function (e) {
        runEnd(false).then(function () {
          busy = false; count();
          var m = (e && e.message) || '';
          if (e && e.name === 'AbortError') m = '응답이 늦어 멈췄어요. 잠시 뒤 다시 시도해 주세요.';
          err(m || '검사하지 못했어요. 잠시 뒤 다시 시도해 주세요.');
        });
      });
    }
    go.addEventListener('click', start);
    count();
    return { tool: tool, body: body, doneEl: doneEl, resBox: resBox, reset: reset, doneCard: doneCard, setName: function (n) { ST.name = n; }, take: takeFile };   /* take: 2026.12.19 메일 '이 문서 더 낮추기'가 이 브라우저에 남은 개선본을 넣을 때 */
  }

  /* ================= 결제 뒤: 결제 확인 → 문서 개선 → 파일 ================= */
  var F = { no: '', k: '', pass: '', mail: '', text: '', job: null, file: null, src: null, T: null, el: null, timer: 0, tries: 0, t0: 0, stop: false, busy: false, hop: false, cur: 0, ts: {}, te: {}, vt: '', vtried: 0, stashed: 0, mw: 0, fixT: '' };
  /* 진행 화면: 다섯 단계 · 경과 시간 · 막대 진행률(2026.12.19) */
  var STEPS = ['원문 구조 분석', 'AI 패턴 탐지', '원문 유지 정밀 개선', 'AI 패턴 정밀 검증', '최종 품질 검수'];
  var STEP_EN = ['ANALYZE', 'DETECT', 'REFINE', 'VERIFY', 'REVIEW'];
  var STEP_D = ['문단 · 문장 단위 구조 파악', '생성형 AI 패턴 DB 대조', '원문 구조 및 문맥 분석', '개선 결과 AI 패턴 재측정', '결과 파일 · 결과확인서 생성'];
  function mm2(ms) { var s = Math.max(0, Math.floor(ms / 1000)); return ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + (s % 60)).slice(-2); }
  function mmss(ms) { var s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function durTxt(ms) { var s = Math.round(ms / 1000); if (s < 1 || s > 1800) return '완료'; if (s < 60) return s + '초'; return Math.floor(s / 60) + '분' + (s % 60 ? ' ' + (s % 60) + '초' : ''); }
  function stepMeta(s, cur) {
    if (s > cur) return '대기';
    if (s === cur) return '처리 중';
    var a = F.ts[s], b = F.te[s];
    return a && b && b >= a && b - a < 1800000 ? mm2(b - a) : '완료';
  }
  /* 진행 · 끝난 화면 모양(색은 브랜드 변수 --au-* 가 있으면 그것) */
  function pxCss() {
    if (document.getElementById('kc-px-css')) return;
    var X = 'html body .kc ', B = 'var(--au-b,#0b7a4b)', L = 'var(--au-l,#f3faf6)', M = 'var(--au-m,#cfe6da)', MO = "ui-monospace,'SFMono-Regular','JetBrains Mono','Roboto Mono',Menlo,Consolas,monospace", s = document.createElement('style'); s.id = 'kc-px-css';
    s.textContent = [
      X + '.kc-flow.kc-run{padding:30px 26px!important}',
      X + '.kc-flow__run.kc-px{display:flex!important;flex-direction:column!important;align-items:stretch!important;width:100%!important;max-width:520px!important;margin:0 auto!important;text-align:left!important}',
      X + '.kc-flow__run.kc-px[hidden]{display:none!important}',
      X + '.kc-px__tx{flex:1!important;min-width:0!important}',
      X + '.kc-px__eb{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;margin:0 0 5px!important}',
      X + '.kc-px__eb em{font-family:' + MO + '!important;font-size:12px!important;font-weight:800!important;font-style:normal!important;letter-spacing:.12em!important;color:' + B + '!important;line-height:1.3!important}',
      X + '.kc-px__eb span{font-family:' + MO + '!important;font-size:12.5px!important;font-weight:650!important;color:#94a3b8!important;font-variant-numeric:tabular-nums!important;line-height:1.3!important;white-space:nowrap!important}',
      X + '.kc-px__t{margin-top:4px!important;font-size:22px!important;font-weight:850!important;letter-spacing:-.03em!important;line-height:1.3!important;color:#0f172a!important}',
      X + '.kc-px__d{margin-top:5px!important;font-size:14px!important;font-weight:600!important;line-height:1.55!important;color:#64748b!important}',
      X + '.kc-px__bar{display:flex!important;align-items:center!important;gap:14px!important;margin-top:20px!important}',
      X + '.kc-px__trk{position:relative!important;display:block!important;flex:1!important;height:8px!important;border-radius:99px!important;background:#edf1f5!important;overflow:hidden!important}',
      X + '.kc-px__trk i{position:absolute!important;left:0!important;top:0!important;bottom:0!important;width:2%;border-radius:99px!important;background:linear-gradient(90deg,var(--au-g1,#19b979),' + B + ')!important;transition:width .45s ease!important;overflow:hidden!important}',
      X + '.kc-px__trk i::after{content:""!important;position:absolute!important;top:0!important;bottom:0!important;left:0!important;width:100%!important;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.55),rgba(255,255,255,0))!important;animation:kcPxSheen 1.9s ease-in-out infinite!important}',
      X + '.kc-px__bar b{flex:none!important;min-width:64px!important;text-align:right!important;font-size:28px!important;font-weight:850!important;letter-spacing:-.04em!important;line-height:1!important;color:#0f172a!important;font-variant-numeric:tabular-nums!important}',
      X + '.kc-px__bar b small{margin-left:1px!important;font-size:14px!important;font-weight:800!important}',
      X + '.kc-px__st{display:block!important;margin:18px 0 0!important;padding:0!important;border:1px solid #e8edf2!important;border-radius:14px!important;background:#fff!important;overflow:hidden!important}',
      X + '.kc-px__st li{display:grid!important;grid-template-columns:30px 1fr auto!important;align-items:center!important;gap:8px!important;margin:0!important;padding:12px 16px!important;border-top:1px solid #eef2f6!important;font-size:14px!important;font-weight:700!important;line-height:1.4!important;color:#94a3b8!important;list-style:none!important;transition:background-color .3s,color .3s!important}',
      X + '.kc-px__st li:first-child{border-top:0!important}',
      X + '.kc-px__st li i{font-family:' + MO + '!important;font-size:12px!important;font-weight:800!important;font-style:normal!important;color:#cbd5e1!important}',
      X + '.kc-px__st li span{min-width:0!important;letter-spacing:-.02em!important}',
      X + '.kc-px__st li span em{margin-left:7px!important;font-family:' + MO + '!important;font-size:10.5px!important;font-weight:700!important;font-style:normal!important;letter-spacing:.08em!important;color:#cbd5e1!important}',
      X + '.kc-px__st li small{display:inline-flex!important;align-items:center!important;gap:6px!important;font-size:12px!important;font-weight:700!important;color:#b3bdc9!important;white-space:nowrap!important}',
      X + '.kc-px__st li small.is-t{font-family:' + MO + '!important;font-variant-numeric:tabular-nums!important}',
      X + '.kc-px__st li.is-done{color:#334155!important}' + X + '.kc-px__st li.is-done i{color:' + B + '!important}' + X + '.kc-px__st li.is-done span em{color:#94a3b8!important}' + X + '.kc-px__st li.is-done small{color:#64748b!important}',
      X + '.kc-px__st li.is-on{background:' + L + '!important;color:#0f172a!important;box-shadow:inset 3px 0 0 ' + B + '!important}' + X + '.kc-px__st li.is-on i{color:' + B + '!important}' + X + '.kc-px__st li.is-on span em{color:var(--au-g1,#19b979)!important}',
      X + '.kc-px__st li.is-on small{color:' + B + '!important}',
      X + '.kc-px__st li.is-on small::before{content:""!important;width:11px!important;height:11px!important;border-radius:50%!important;border:2px solid ' + M + '!important;border-top-color:' + B + '!important;animation:kcPxSpin .8s linear infinite!important}',
      X + '.kc-px .kc-run__note.kc-run__keep{max-width:none!important;margin:12px 0 0!important;padding:0!important;background:none!important;border:0!important;justify-content:flex-start!important;color:#64748b!important;font-size:12.5px!important;font-weight:600!important}' + X + '.kc-px .kc-run__note.kc-run__keep svg{width:14px!important;height:14px!important;margin-top:3px!important;stroke:#94a3b8!important}',
      X + '.kc-px__mail{display:flex!important;align-items:center!important;flex-wrap:wrap!important;gap:6px 8px!important;margin:16px 0 0!important;font-size:13px!important;font-weight:600!important;line-height:1.5!important;color:#64748b!important}' + X + '.kc-px__mail[hidden]{display:none!important}',
      X + '.kc-px__mail svg{width:15px!important;height:15px!important;color:#94a3b8!important}' + X + '.kc-px__mail b{color:#0f172a!important;font-weight:750!important;word-break:break-all!important}',
      X + '.kc-px__mail > button{padding:2px 9px!important;border-radius:8px!important;border:1px solid #d5dde6!important;background:#fff!important;color:' + B + '!important;font-size:12.5px!important;font-weight:750!important;cursor:pointer!important}',
      X + '.kc-px__mrow{display:flex!important;gap:6px!important;width:100%!important}' + X + '.kc-px__mrow input{flex:1!important;min-width:0!important;height:38px!important;padding:0 11px!important;border-radius:9px!important;border:1.5px solid #cfd8e3!important;background:#fff!important;color:#0f172a!important;font-size:14px!important;font-weight:600!important}',
      X + '.kc-px__mrow button{flex:none!important;height:38px!important;padding:0 12px!important;border-radius:9px!important;border:1px solid #d5dde6!important;background:#fff!important;color:#475569!important;font-size:13.5px!important;font-weight:750!important;cursor:pointer!important}' + X + '.kc-px__mrow button.is-go{background:' + B + '!important;border-color:' + B + '!important;color:#fff!important}',
      X + '.kc-fin__ck{display:flex!important;align-items:flex-start!important;gap:12px!important;margin-top:14px!important;padding:15px 16px!important;border-radius:16px!important;background:#f8fafc!important;border:1px solid #e3e8ef!important;text-align:left!important}',
      X + '.kc-fin__cki{display:flex!important;flex:none!important;align-items:center!important;justify-content:center!important;width:36px!important;height:36px!important;border-radius:11px!important;background:#fff!important;border:1px solid #e3e8ef!important;color:' + B + '!important}',
      X + '.kc-fin__cki svg{width:19px!important;height:19px!important}',
      X + '.kc-fin__ckt{flex:1!important;min-width:0!important}',
      X + '.kc-fin__ckt b{display:block!important;font-size:14.5px!important;font-weight:750!important;line-height:1.45!important;letter-spacing:-.015em!important;color:#0f172a!important}',
      X + '.kc-fin__ckt span{display:block!important;margin-top:2px!important;font-size:13.5px!important;font-weight:550!important;line-height:1.55!important;color:#475569!important}',
      X + '.kc-fin__ckt button{display:inline-flex!important;align-items:center!important;gap:5px!important;margin-top:10px!important;padding:8px 12px!important;border-radius:10px!important;background:#fff!important;border:1px solid ' + M + '!important;color:' + B + '!important;font-size:13.5px!important;font-weight:750!important;line-height:1.2!important;cursor:pointer!important;transition:background-color .15s,border-color .15s!important}',
      X + '.kc-fin__ckt button:hover{background:' + L + '!important;border-color:' + B + '!important}',
      X + '.kc-fin__ckt button svg{width:15px!important;height:15px!important}',
      X + '.kc-file__rd{display:inline-block!important;margin:0 6px 0 0!important;padding:0 7px!important;border-radius:999px!important;background:' + L + '!important;border:1px solid ' + M + '!important;color:' + B + '!important;font-size:11.5px!important;font-weight:800!important;font-style:normal!important;line-height:1.6!important;vertical-align:1px!important;white-space:nowrap!important}',
      X + '.kc-fin__mail.kc-fin__top.kc-fin__fix{align-items:flex-start!important}' + X + '.kc-fin__mail.kc-fin__top.kc-fin__fix svg{margin-top:2px!important}' + X + '.kc-fin__fixrow{display:flex!important;gap:8px!important;margin-top:10px!important;width:100%!important}',
      X + '.kc-fin__fixrow input{flex:1!important;min-width:0!important;height:42px!important;padding:0 12px!important;border-radius:10px!important;border:1.5px solid #e2c9a8!important;background:#fff!important;color:#0f172a!important;font-size:14.5px!important;font-weight:600!important}',
      X + '.kc-fin__fixrow button{flex:none!important;height:42px!important;padding:0 14px!important;border-radius:10px!important;background:#9a3412!important;color:#fff!important;font-size:14px!important;font-weight:750!important;cursor:pointer!important}',
      '@media (max-width:600px){' + X + '.kc-flow.kc-run{padding:24px 16px!important}' + 
        X + '.kc-px__t{font-size:20px!important}' + X + '.kc-px__d{font-size:13.5px!important}' + X + '.kc-px__bar{margin-top:18px!important;gap:12px!important}' + X + '.kc-px__bar b{min-width:56px!important;font-size:25px!important}' +
        X + '.kc-px__st li{grid-template-columns:26px 1fr auto!important;gap:6px!important;padding:11px 13px!important;font-size:13.5px!important}' + X + '.kc-px__st li span em{margin-left:5px!important;font-size:9.5px!important;letter-spacing:.05em!important}' + X + '.kc-px__st li small{font-size:11.5px!important}' + X + '.kc-fin__ck{padding:13px 14px!important;gap:11px!important}' + X + '.kc-fin__cki{width:32px!important;height:32px!important}}',
      '@media (prefers-reduced-motion:reduce){' + X + '.kc-px__trk i::after,' + X + '.kc-px__st li.is-on small::before{animation:none!important}}',
      '@keyframes kcPxSheen{0%{transform:translateX(-100%)}65%,100%{transform:translateX(100%)}}',
      '@keyframes kcPxSpin{to{transform:rotate(360deg)}}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }
  function flowEl() {
    if (F.el && F.el.isConnected) return F.el;
    var T = F.T, d = document.createElement('div');
    d.className = 'kc-run kc-flow'; d.setAttribute('data-kc-flow', ''); d.setAttribute('aria-live', 'polite');
    pxCss();
    d.innerHTML = '<div class="kc-flow__run kc-px" data-kc-frun>' +
      '<div class="kc-px__tx"><p class="kc-px__eb"><em data-kc-fstep></em><span data-kc-fel aria-hidden="true"></span></p><p class="kc-px__t" data-kc-ft></p><p class="kc-px__d" data-kc-fdet></p></div>' +
      '<div class="kc-px__bar"><span class="kc-px__trk"><i data-kc-fbar></i></span><b data-kc-fpct>0<small>%</small></b></div>' +
      '<ol class="kc-px__st">' + STEPS.map(function (s, i) { return '<li data-s="' + (i + 1) + '"><i>0' + (i + 1) + '</i><span>' + s + '<em>' + STEP_EN[i] + '</em></span><small data-kc-fm></small></li>'; }).join('') + '</ol>' +
      '<p class="kc-px__mail" data-kc-fmrow hidden></p>' +
      '<p class="kc-run__note" data-kc-fnote></p></div>' +
      '<div class="kc-flow__ask" data-kc-fask hidden></div>';
    T.tool.appendChild(d); F.el = d;
    d.addEventListener('click', function (e) {
      if (e.target.closest('[data-kc-fretry]')) { flowGo(); }
      if (e.target.closest('[data-kc-fmail]')) { var i = $('[data-kc-fmailin]', d), v = i ? String(i.value || '').trim().toLowerCase() : ''; if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { F.mail = v; flowGo(); } else if (i) i.focus(); }
      if (e.target.closest('[data-kc-fexit]')) { flowExit(); }
      if (e.target.closest('[data-kc-fxgo]')) { fixGo(); }
      if (e.target.closest('[data-kc-fmedit]')) { mailRow(true); }
      if (e.target.closest('[data-kc-fmcancel]')) { mailRow(false); }
      if (e.target.closest('[data-kc-fmsave]')) { mailSave(); }
    });
    d.addEventListener('change', function (e) { var p = e.target.closest && e.target.closest('[data-kc-fpick]'); if (p && p.files && p.files[0]) flowFile(p.files[0]); });
    return d;
  }
  var P = { shown: 0, target: 0, timer: 0 };
  /* 2026.12.18 화면 유지: 진행 중에는 휴대폰 화면이 꺼지지 않게 하고(지원하는 브라우저), 창을 닫으려 하면 한 번 묻고, 다른 앱에 갔다 돌아오면 멈춘 곳부터 바로 이어서 */
  var KEEP = { on: false, wl: null };
  function keepLock() { try { if (navigator.wakeLock && navigator.wakeLock.request && (!KEEP.wl || KEEP.wl.released)) navigator.wakeLock.request('screen').then(function (w) { KEEP.wl = w; }, function () { /* 그대로 */ }); } catch (e) { /* 그대로 */ } }
  function keepWarn(e) { if (!KEEP.on) return; e.preventDefault(); e.returnValue = ''; return ''; }
  function keepOn() { if (KEEP.on) return; KEEP.on = true; keepLock(); window.addEventListener('beforeunload', keepWarn); }
  function keepOff() { KEEP.on = false; try { if (KEEP.wl) KEEP.wl.release(); } catch (e) { /* 그대로 */ } KEEP.wl = null; window.removeEventListener('beforeunload', keepWarn); }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && BG.on) bgBeat(false);
    if (document.visibilityState !== 'visible' || !KEEP.on) return;
    keepLock();
    var d = F.el, a = d ? $('[data-kc-fask]', d) : null, r = a && !a.hidden ? $('[data-kc-fretry]', a) : null;
    if (r && !F.busy) setTimeout(function () { if (!F.busy && r.isConnected) r.click(); }, 400);
  });
  function keepCss() {
    if (document.getElementById('kc-keep-css')) return;
    var s = document.createElement('style'); s.id = 'kc-keep-css';
    s.textContent = 'html body .kc .kc-run__note.kc-run__keep{display:flex!important;align-items:flex-start!important;justify-content:center!important;gap:9px!important;width:100%!important;max-width:360px!important;margin:18px auto 0!important;padding:11px 14px!important;border-radius:12px!important;background:#f6f8fa!important;border:1px solid #e3e8ef!important;color:#475569!important;font-size:13px!important;font-weight:600!important;line-height:1.6!important;text-align:left!important}' +
      'html body .kc .kc-run__keep svg{display:block!important;flex:none!important;width:16px!important;height:16px!important;margin-top:3px!important;fill:none!important;stroke:var(--kcb,#0b7a4b)!important;stroke-width:2!important;stroke-linecap:round!important;stroke-linejoin:round!important}' +
      'html body .kc .kc-fin__mail.kc-fin__top{display:flex!important;align-items:center!important;gap:10px!important;margin:6px 0 16px!important;padding:12px 14px!important;border-radius:12px!important;background:#f6f8fa!important;border:1px solid #e3e8ef!important;color:#475569!important;font-size:13.5px!important;font-weight:600!important;line-height:1.45!important;text-align:left!important}' +
      'html body .kc .kc-fin__mail.kc-fin__top.is-ok{background:#ecf8f2!important;border-color:#bfe6d2!important;color:#0b5f3b!important}' +
      'html body .kc .kc-fin__mail.kc-fin__top.is-bad{background:#fff7ed!important;border-color:#fed7aa!important;color:#9a3412!important}' +
      'html body .kc .kc-fin__top svg{display:block!important;flex:none!important;width:18px!important;height:18px!important;fill:none!important;stroke:currentColor!important;stroke-width:2.2!important;stroke-linecap:round!important;stroke-linejoin:round!important}' +
      'html body .kc .kc-fin__top b{display:block!important;font-weight:750!important}' +
      'html body .kc .kc-fin__top small{display:block!important;margin-top:1px!important;font-size:12.5px!important;font-weight:500!important;opacity:.85!important;word-break:break-all!important}';
    (document.head || document.documentElement).appendChild(s);
  }
  function flowPaint() {
    var d = F.el; if (!d) return;
    var c = $('[data-kc-fbar]', d), b = $('[data-kc-fpct]', d), el = $('[data-kc-fel]', d), pc = Math.round(P.shown);
    if (c) c.style.width = Math.max(2, Math.min(100, P.shown)).toFixed(1) + '%';
    if (b && b.getAttribute('data-v') !== String(pc)) { b.setAttribute('data-v', String(pc)); b.innerHTML = pc + '<small>%</small>'; }
    if (el && F.t0) { var t = mm2(Date.now() - F.t0); if (el.textContent !== t) el.textContent = t; }
  }
  function flowHead(on) {
    var T = F.T, b = T && T.tool ? $('.kc-tool__bar', T.tool) : null; if (!b) return;
    var l = $('.kc-tool__live', b);
    if (on) { if (!F.head) F.head = [l ? l.innerHTML : '']; if (l) l.innerHTML = '<i></i>AI 작성률 정밀 개선' + (F.job && kcRound(F.job.name) ? ' · ' + (kcRound(F.job.name) + 1) + '차' : ''); tagSet(T.tool, 'flow'); }
    else if (F.head) { if (l) l.innerHTML = F.head[0]; F.head = null; tagSet(T.tool, T.doneEl && !T.doneEl.hidden ? 'new' : 'idle'); }
  }
  /* 검사 칸 오른쪽 위 이름표: idle 처음 화면(쪽 이름표, '무료 정밀 검사'면 숨김) · new 결과가 나온 뒤 '새 문서 검사' 단추 · flow 자동 개선 중 '개선 진행 중' */
  function tagCss() {
    if (document.getElementById('kc-tag-css')) return;
    var s = document.createElement('style'); s.id = 'kc-tag-css';
    s.textContent = 'html body .kc .kc-tool__bar .kc-tool__tag.is-new{display:inline-flex!important;align-items:center!important;gap:5px!important;cursor:pointer!important;user-select:none!important;transition:background-color .15s!important}' +
      'html body .kc .kc-tool__bar .kc-tool__tag.is-new:hover{background:#d6f0e3!important}' +
      'html body .kc .kc-tool__bar .kc-tool__tag.is-new:focus-visible{outline:2px solid #0b7a4b!important;outline-offset:2px!important}' +
      'html body .kc .kc-tool__bar .kc-tool__tag.is-new svg{display:block!important;width:13px!important;height:13px!important;flex:none!important}';
    (document.head || document.documentElement).appendChild(s);
  }
  function tagSet(tool, mode) {
    var g = tool ? $('.kc-tool__bar .kc-tool__tag', tool) : null; if (!g) return;
    if (!g.hasAttribute('data-kc-tag0')) g.setAttribute('data-kc-tag0', g.textContent || '');
    var t0 = g.getAttribute('data-kc-tag0');
    g.classList.remove('is-new'); g.removeAttribute('data-kc-new'); g.removeAttribute('role'); g.removeAttribute('tabindex');
    g.style.removeProperty('display');
    if (mode === 'new') { g.classList.add('is-new'); g.setAttribute('data-kc-new', ''); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.innerHTML = ico('redo') + '새 문서 검사'; }
    else if (mode === 'flow') g.textContent = '처리 중';
    else { g.textContent = t0; if (!t0 || t0 === '무료 정밀 검사') g.style.setProperty('display', 'none', 'important'); }
  }
  function flowShow(step, title, note, part) {
    var T = F.T, d = flowEl(); flowHead(true);
    if (T.body) T.body.hidden = true; if (T.doneEl) T.doneEl.hidden = true;
    d.hidden = false; $('[data-kc-frun]', d).hidden = false; $('[data-kc-fask]', d).hidden = true;
    var now = Date.now(), k;
    if (F.cur !== step) {   /* 단계마다 시작 · 끝 시각(끝난 단계 옆에 걸린 시간) */
      if (F.cur && F.cur < step) for (k = F.cur; k < step; k++) { if (!F.ts[k]) F.ts[k] = now; if (!F.te[k]) F.te[k] = now; }
      if (!F.ts[step] || F.cur > step) F.ts[step] = now;
      F.te[step] = 0; F.cur = step;
    }
    $$('[data-s]', d).forEach(function (li) { var s = +li.getAttribute('data-s'), m = $('[data-kc-fm]', li); li.className = s < step ? 'is-done' : s === step ? 'is-on' : ''; if (m) { m.textContent = stepMeta(s, step); m.className = /^\d\d:\d\d$/.test(m.textContent) ? 'is-t' : ''; } });
    $('[data-kc-ft]', d).textContent = (STEPS[step - 1] || title || '') + ' 중';
    var se = $('[data-kc-fstep]', d); if (se) se.textContent = 'STEP 0' + step + ' / 0' + STEPS.length;
    var de = $('[data-kc-fdet]', d); if (de) de.textContent = note || ((STEP_D[step - 1] || '') + (part ? ' · 구간 ' + part : ''));
    var fnE = $('[data-kc-fnote]', d); keepCss();
    if (fnE.getAttribute('data-k') !== '1') { fnE.setAttribute('data-k', '1'); fnE.className = 'kc-run__note kc-run__keep'; fnE.innerHTML = ico('lock') + '<span>개선 완료 즉시 다운로드 및 이메일 자동 발송됩니다.</span>'; }
    keepOn(); flowPaint(); if (!F.medit || F.cur >= 5) mailRow(false);
    if (!P.timer) P.timer = setInterval(function () { if (P.shown < P.target) P.shown = Math.min(P.target, P.shown + Math.max(0.3, (P.target - P.shown) * 0.08)); flowPaint(); }, 60);
  }
  /* 진행 화면 '결과 받을 이메일 · 바꾸기': 이 브라우저에서 주문서에 적은 주소가 있고 코드를 받은 뒤에만 */
  function mailRow(edit) {
    var d = F.el, e = d ? $('[data-kc-fmrow]', d) : null; if (!e) return;
    F.medit = !!edit;
    if (!F.mail || !F.pass || F.cur >= 5) { e.hidden = true; F.medit = false; return; }
    if (e.getAttribute('data-m') === F.mail + (edit ? '|e' : '') && !e.hidden) return;
    e.setAttribute('data-m', F.mail + (edit ? '|e' : '')); e.hidden = false;
    e.innerHTML = edit ? '<span class="kc-px__mrow"><input type="email" data-kc-fmin value="' + esc(F.mail) + '" autocomplete="email" inputmode="email"><button type="button" class="is-go" data-kc-fmsave>저장</button><button type="button" data-kc-fmcancel>취소</button></span>'
      : ico('mail') + '<span>결과 수신 이메일 <b>' + esc(F.mail) + '</b></span><button type="button" data-kc-fmedit>변경</button>';
    if (edit) { var i = $('[data-kc-fmin]', e); if (i) { i.onkeydown = function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); mailSave(); } else if (ev.key === 'Escape') mailRow(false); }; i.focus(); try { i.setSelectionRange(0, i.value.length); } catch (eS) { /* 그대로 */ } } }
  }
  function mailSave() {
    var d = F.el, i = d ? $('[data-kc-fmin]', d) : null, v = i ? String(i.value || '').trim().toLowerCase() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { if (i) i.focus(); toast('이메일 주소를 확인해 주세요.'); return; }
    if (v === F.mail) { mailRow(false); return; }
    var bt = d ? $('[data-kc-fmsave]', d) : null; if (bt) bt.disabled = true;
    post({ action: 'am.kcmailset', _o: location.hostname, cid: cid(), pass: F.pass, mail: v, old: F.mail }, 30000).then(function (r) {
      if (r && r.ok && r.mail) { F.mail = String(r.mail); runSave(); var o = lget('kc_ord'); if (o && o.no === F.no) { o.mail = F.mail; lset('kc_ord', o); } mailRow(false); toast('결과를 이 주소로 보내 드릴게요.'); }
      else { if (bt) bt.disabled = false; toast((r && r.message) || '바꾸지 못했어요. 잠시 뒤 다시 시도해 주세요.'); }
    }, function () { if (bt) bt.disabled = false; toast('바꾸지 못했어요. 잠시 뒤 다시 시도해 주세요.'); });
  }
  function flowAsk(html) {
    var T = F.T, d = flowEl(); flowHead(true);
    if (T.body) T.body.hidden = true; if (T.doneEl) T.doneEl.hidden = true;
    d.hidden = false; $('[data-kc-frun]', d).hidden = true;
    var a = $('[data-kc-fask]', d); a.hidden = false; a.innerHTML = html;
    clearInterval(P.timer); P.timer = 0;
  }
  function askMsg(icon, title, text, btns) {
    if (!btns || (btns.indexOf('data-kc-fretry') < 0 && btns.indexOf('data-kc-fpick') < 0)) keepOff();
    flowAsk('<span class="kc-flow__ic">' + ico(icon) + '</span><b>' + esc(title) + '</b>' + (text ? '<p>' + text + '</p>' : '') + (btns ? '<div class="kc-flow__row">' + btns + '</div>' : ''));
  }
  var BTN_RETRY = '<button type="button" class="kc-btn2 kc-btn2--g" data-kc-fretry>' + ico('redo') + '다시 확인</button>';
  function btnChat(msg) { return '<button type="button" class="kc-btn2 kc-btn2--w" data-kc-chat="flow" data-kc-msg="' + esc(msg) + '">' + ico('chat') + '문의하기</button>'; }
  function fixPage(T, t) {
    F.T = T; F.stop = true; F.fixT = t;
    var w = { p: '결제 안내 메일을', c: '이용 코드를' }[String(t || '').charAt(0)] || '결과 파일을';
    flowAsk('<span class="kc-flow__ic">' + ico('mail') + '</span><b>' + w + ' 전달하지 못했어요</b><p>입력하신 이메일로 ' + w + ' 전달하지 못했어요. 올바른 이메일 주소를 입력하시면 즉시 재발송됩니다.</p>' +
      '<div class="kc-flow__row"><input type="email" class="kc-flow__in" data-kc-fxin placeholder="이메일" autocomplete="email" inputmode="email"><button type="button" class="kc-btn2 kc-btn2--g" data-kc-fxgo>이메일 재발송</button></div><p class="kc-flow__err" data-kc-fxerr hidden></p>');
    scrollToEl(T.tool, true);
  }
  function fixGo() {
    var d = F.el, i = d ? $('[data-kc-fxin]', d) : null, v = i ? String(i.value || '').trim().toLowerCase() : '', er = d ? $('[data-kc-fxerr]', d) : null, bt = d ? $('[data-kc-fxgo]', d) : null;
    var bad = function (m) { if (er) { er.textContent = m; er.hidden = false; } if (bt) bt.disabled = false; };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { bad('이메일 주소를 확인해 주세요.'); if (i) i.focus(); return; }
    if (bt) bt.disabled = true; if (er) er.hidden = true;
    post({ action: 'am.kcfix', _o: location.hostname, cid: cid(), t: F.fixT, mail: v }, 120000).then(function (r) {
      if (r && r.ok) { flowAsk('<span class="kc-flow__ic">' + ico('check') + '</span><b>다시 보내 드렸어요</b><p>' + esc(r.to || v) + ' 메일함을 확인해 주세요. 메일이 보이지 않으면 스팸함도 확인해 주세요.</p><div class="kc-flow__row"><button type="button" class="kc-btn2 kc-btn2--w" data-kc-fexit>검사 화면으로</button></div>'); return; }
      bad((r && r.message) || '보내지 못했어요. 잠시 뒤 다시 시도해 주세요.');
    }, function () { bad('보내지 못했어요. 잠시 뒤 다시 시도해 주세요.'); });
  }
  function flowExit() { keepOff(); F.stop = true; clearTimeout(F.timer); lset('kc_run', null); flowHead(false); if (F.el) F.el.hidden = true; if (F.T && F.T.body) F.T.body.hidden = false; }
  function runSave() { lset('kc_run', { no: F.no, k: F.k, pass: F.pass, mail: F.mail, at: Date.now() }); }

  /* 들어온 길: ?kcpaid=주문 번호(&k=메일 단추의 열쇠) · ?kc=코드 · 하던 일 이어서(kc_run) */
  function route(T) {
    var q = null; try { q = new URLSearchParams(location.search); } catch (e) { q = null; }
    var no = q ? String(q.get('kcpaid') || '').replace(/\D/g, '').slice(0, 20) : '', k = q ? String(q.get('k') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 40) : '';
    var code = q ? String(q.get('kc') || '').toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 16) : '', hopped = !!(q && q.get('x'));
    if (no || code) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e2) { /* 그대로 */ } }
    var run = lget('kc_run');
    if (run && Date.now() - (run.at || 0) > 3 * DAY) { run = null; lset('kc_run', null); }
    if (!no && !code && run && (run.no || run.pass)) { no = run.no || ''; k = run.k || ''; code = run.no ? '' : (run.pass || ''); }
    if (!no && !code) return false;
    F.T = T; F.no = no; F.k = k; F.hop = hopped; F.pass = code && code.length === 16 ? code : (run && run.no === no && run.pass ? run.pass : '');
    var ord = lget('kc_ord');
    F.mail = (ord && ord.no === no && ord.mail) ? String(ord.mail).toLowerCase() : (run && run.no === no && run.mail ? run.mail : '');
    F.stop = false; F.tries = 0; F.t0 = Date.now(); P.shown = 0; P.target = 6; F.cur = 0; F.ts = {}; F.te = {}; F.vt = ''; F.vtried = 0; F.stashed = 0;
    var fin = lget('kc_fin');
    if (fin && ((no && fin.no === no) || (code && fin.pass === code)) && Date.now() - (fin.at || 0) < 7 * DAY) { finShow(fin, true); return true; }
    flowShow(1, '결제를 확인하고 있어요'); scrollToEl(T.tool, true);
    F.job = jobGet();
    /* 주문서의 파일 칸에서 손님이 직접 고른 파일이 있으면(공통 코드가 kc_db 의 'o' 에 둠) 그 파일로 시작 */
    (no && ord && ord.no === no && ord.pick ? within(dbGet('o'), 3000, null) : Promise.resolve(null)).then(function (o) {
      if (o && o.no === no && o.f && o.f.name && typeof o.f.size === 'number') {
        dbPut('o', null); ord.pick = 0; lset('kc_ord', ord);
        flowFile(o.f); return null;
      }
      return F.job ? within(jobText(), 4000, '') : '';
    }).then(function (t) {
      if (t === null) return;
      if (F.job && t && t.length === F.job.chars) { F.text = t; ST.name = F.job.name || ''; }
      else F.job = null;
      /* 메일 단추로 왔는데 이 주소에 검사한 문서가 없으면, www 가 붙은(또는 빠진) 주소에 있을 수 있어 한 번 넘어가 봄 */
      if (!F.text && F.no && F.k && !hopped && /^(www\.)?skkc\.co\.kr$/.test(location.hostname)) {
        var other = location.hostname.indexOf('www.') === 0 ? location.hostname.slice(4) : 'www.' + location.hostname;
        location.replace('https://' + other + location.pathname + '?kcpaid=' + F.no + '&k=' + F.k + '&x=1'); return;
      }
      flowGo();
    });
    return true;
  }
  function flowGo() {
    if (F.stop) return;
    clearTimeout(F.timer);
    if (!F.no) { afterPass(); return; }   /* 코드로 바로 온 경우 */
    flowShow(1, '결제를 확인하고 있어요'); P.target = Math.max(P.target, 8);
    var body = { action: 'am.kcclaim', _o: location.hostname, cid: cid(), no: F.no };
    if (F.mail) body.mail = F.mail; if (F.k) body.k = F.k; if (F.text) body.chars = F.text.length;
    post(body, 60000).then(function (r) {
      if (F.stop) return;
      if (!r || !r.ok) {
        if (r && r.code === 'BUSY') { F.timer = setTimeout(flowGo, 15000); return; }
        askMsg('chat', '결제를 확인하지 못했어요', esc((r && r.message) || '잠시 뒤 다시 시도해 주세요.'), BTN_RETRY + btnChat(BN() + ' 문서 개선 결제 확인이 안 돼요. 주문 번호 ' + F.no)); return;
      }
      var s = r.state;
      if (r.vt) F.vt = String(r.vt);
      if (s === 'ready') { F.pass = String(r.pass || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); F.left = +r.left || 0; F.done = !!r.done; runSave(); afterPass(); return; }
      if (s === 'need') { needDoc({ action: 'am.kcstashget', _o: location.hostname, cid: cid(), no: F.no, vt: F.vt }); return; }
      if (s === 'wait') {
        F.tries++;
        var el = Date.now() - F.t0;
        if (el > 12 * 60000) { askMsg('redo', '결제 확인이 늦어지고 있어요', '결제가 끝났다면 잠시 뒤 다시 확인해 주세요. 메일의 버튼으로도 이어서 받을 수 있어요.', BTN_RETRY + btnChat(BN() + ' 문서 개선 결제 확인이 늦어요. 주문 번호 ' + F.no)); return; }
        flowShow(1, '결제를 확인하고 있어요', el > 40000 ? '결제 확인이 조금 늦어지고 있어요. 잠시만 기다려 주세요.' : null);
        F.timer = setTimeout(flowGo, el < 60000 ? 2500 : 8000); return;
      }
      if (s === 'dep') { vaultStash(); askMsg('mail', '입금을 기다리고 있어요', '입금이 확인되면 이메일로 알려 드려요. 이 창을 열어 두면 바로 시작돼요.', BTN_RETRY); F.timer = setTimeout(flowGo, 30000); return; }
      if (s === 'mailed') {
        flowAsk('<span class="kc-flow__ic">' + ico('mail') + '</span><b>주문할 때 적은 이메일을 넣어 주세요</b><p>결제 완료 안내 메일의 버튼을 눌러도 돼요.</p>' +
          '<div class="kc-flow__row"><input type="email" class="kc-flow__in" data-kc-fmailin placeholder="이메일" autocomplete="email" inputmode="email"><button type="button" class="kc-btn2 kc-btn2--g" data-kc-fmail>확인</button></div>');
        return;
      }
      if (s === 'lost') { askMsg('chat', '주문을 다시 여는 데 문제가 생겼어요', '바로 확인해 드릴게요. 문의하기를 눌러 주세요.', btnChat(BN() + ' 문서 개선 주문을 다시 열 수 없다고 나와요. 주문 번호 ' + F.no)); return; }
      /* none · bad */
      lset('kc_run', null);
      askMsg('chat', s === 'bad' ? '취소된 주문이에요' : '문서 개선 주문을 찾지 못했어요', '', '<button type="button" class="kc-btn2 kc-btn2--w" data-kc-fexit>검사 화면으로</button>' + btnChat(BN() + ' 문서 개선 주문 확인이 필요해요. 주문 번호 ' + F.no));
    }, function () {
      if (F.stop) return;
      F.tries++;
      if (F.tries > 40) { askMsg('redo', '연결이 고르지 않아요', '인터넷 연결을 확인한 뒤 다시 눌러 주세요.', BTN_RETRY); return; }
      F.timer = setTimeout(flowGo, 4000);
    });
  }
  function askFile() {
    flowAsk('<span class="kc-flow__ic">' + ico('up') + '</span><b>개선할 문서를 올려 주세요</b><p>결제할 때 검사한 파일을 올리면 바로 시작돼요.</p>' +
      '<div class="kc-flow__row"><label class="kc-btn2 kc-btn2--g kc-flow__pick">' + ico('up') + '파일 올리기<input type="file" data-kc-fpick accept=".hwp,.hwpx,.docx,.pdf,.txt,.md,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"></label></div><p class="kc-flow__err" data-kc-ferr hidden></p>');
  }
  /* 서버 보관함: 입금을 기다리는 주문은 검사한 문서를 맡겨 두고, 이 브라우저에 문서가 없으면 맡긴 문서로 이어서 함 */
  function vaultFile(r) {
    if (!r || !r.ok || !r.b64 || !r.name) return null;
    try { var bin = atob(r.b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new File([u], r.name, { type: r.type || '' }); } catch (e) { return null; }
  }
  function needDoc(body) {
    if (F.vtried || F.stop) { askFile(); return; }
    F.vtried = 1;
    flowShow(1, '문서를 불러오고 있어요', null);
    post(body, 90000).then(function (r) { if (F.stop) return; var f = vaultFile(r); if (f) flowFile(f); else askFile(); }, function () { if (!F.stop) askFile(); });
  }
  function vaultStash() {
    if (F.stashed || !F.no || !F.vt || !F.job) return;
    F.stashed = 1;
    var job = F.job;
    (job.file ? within(dbGet('f'), 4000, null) : Promise.resolve(null)).then(function (f) {
      var blob = f || (F.text ? new Blob([F.text], { type: 'text/plain' }) : null);
      if (!blob || blob.size > 14 * 1024 * 1024) return null;
      var nm = f ? (job.name || f.name || '문서') : String(job.name || '문서').replace(/\.[^.]+$/, '') + '.txt';
      return b64(blob).then(function (s) { return post({ action: 'am.kcstash', _o: location.hostname, cid: cid(), no: F.no, vt: F.vt, id: job.id || '', name: nm, chars: F.text ? F.text.length : (job.chars || 0), b64: s }, 120000); });
    }).then(function (r) { if (r === null) return; if (!r || !r.ok) F.stashed = 0; }, function () { F.stashed = 0; });
  }
  function flowFile(f) {
    var er = $('[data-kc-ferr]', F.el); if (er) { er.hidden = true; }
    flowShow(1, '문서를 읽고 있어요', null);
    readFile(f).then(function (s) {
      if (s.over) {   /* 2026.12.18 한도를 넘은 문서: 앞부분만 개선하지 않고 나눠 올리기 안내 */
        askMsg('file', OVER_T, esc(overMsg(s.est)), '<label class="kc-btn2 kc-btn2--g kc-flow__pick">' + ico('up') + '나눈 파일 올리기<input type="file" data-kc-fpick accept=".hwp,.hwpx,.docx,.pdf,.txt,.md"></label>' + btnChat('문서가 길어 나눠 올려야 한다고 나와요.' + (F.no ? ' 주문 번호 ' + F.no : '')));
        return;
      }
      if (s.text.length < J.SHORT) throw new Error('글이 너무 짧아요. 다른 파일을 올려 주세요.');
      F.src = s; F.text = s.text; ST.name = s.name;
      F.job = { v: 1, id: 'kc' + hstr(s.text) + s.text.length.toString(36), at: Date.now(), name: s.name, chars: s.text.length, kind: s.kind, hasDoc: s.hasDoc, cut: s.cut, cutAt: s.cutAt, file: true, rate: null, band: '', slim: null };
      lset('kc_job', F.job); dbPut('t', s.text); dbPut('f', f);
      flowGo();
    }).catch(function (e) { askFile(); var er2 = $('[data-kc-ferr]', F.el); if (er2) { er2.textContent = (e && e.message) || '파일에서 글을 꺼내지 못했어요.'; er2.hidden = false; } });
  }
  function afterPass() {
    if (!F.pass || F.pass.length !== 16) { askMsg('chat', '주문 코드를 확인하지 못했어요', '', btnChat(BN() + ' 문서 개선 코드 확인이 필요해요.')); return; }
    if (!F.text) { needDoc({ action: 'am.kcstashget', _o: location.hostname, cid: cid(), pass: F.pass, no: F.no }); return; }
    var C = chunk(F.text), need = costOf(C.parts);
    flowShow(2, '문서를 정밀 분석하고 있어요');
    var go = function (left) {
      if (left != null && need > left) {
        dbGet('out').then(function (o) {   /* 이미 받은 조각이 있으면(이어서 하기) 모자라지 않을 수 있음 */
          var have = o && o.id === F.job.id && o.pass === F.pass ? Object.keys(o.done || {}).length : 0;
          if (have >= C.parts.length || costOf(C.parts.filter(function (p, i) { return !(o && o.id === F.job.id && o.pass === F.pass && o.done && o.done[i]); })) <= left) { humRun(C); return; }
          askMsg('file', F.done ? '이 주문의 문서 개선은 끝났어요' : '결제할 때 검사한 문서와 달라요', F.done ? '메일로 보낸 파일을 확인해 주세요.' : '그 문서를 올려 주시면 바로 이어서 개선해요.',
            (F.done ? '' : '<label class="kc-btn2 kc-btn2--g kc-flow__pick">' + ico('up') + '파일 올리기<input type="file" data-kc-fpick accept=".hwp,.hwpx,.docx,.pdf,.txt,.md"></label>') + btnChat(BN() + ' 문서 개선 문서 분량 문의예요.' + (F.no ? ' 주문 번호 ' + F.no : '')));
        });
        return;
      }
      humRun(C);
    };
    if (typeof F.left === 'number' && F.no) { go(F.left); return; }
    post({ action: 'am.pass', _o: location.hostname, cid: cid(), pass: F.pass }, 45000).then(function (r) {
      if (!r || !r.ok || !r.pass) { askMsg('chat', '주문 코드를 확인하지 못했어요', esc((r && r.message) || ''), BTN_RETRY + btnChat(BN() + ' 문서 개선 코드 확인이 필요해요.')); return; }
      runSave(); go(typeof r.pass.cr === 'number' ? r.pass.cr : null);
    }, function () { go(null); });
  }
  function aiSlim(a) { a = a || {}; return { chars: a.chars || 0, aiChars: a.aiChars || 0, aiN: a.aiN || 0, n: a.n || 0, lv: a.lv || null, segN: a.segN || 0, segAi: a.segAi || 0, chat: a.chat || 0, band: a.band || null }; }
  /* ---------- 2026.12.02 AI 작성률 검사 결과확인서(cert.js AMCert, 카피휴먼 · 형제 사이트와 같은 문서) ----------
     · 조각마다 개선 뒤 검사 결과(aiAfter)의 문장 · 패턴을 모아 둠(certSlim → done[i].c). 끝나면 certSrc 로 문서 하나로 합침
     · 메일: AMCert.doc 로 만든 한 장짜리 HTML 을 am.kcsend 의 cert { name, html } 로 보냄. 이메일 칸은 '%%KC_TO%%' 로 두고 서버가 주문 이메일로 채움
       그림(로고)은 data: 주소로 넣어 보냄(서버가 바깥 주소를 읽지 않게). 못 만들면 파일만 보냄
     · 화면: 끝난 화면의 '결과확인서 PDF 저장' → AMCert.print(인쇄 창에서 PDF로 저장)
     · 문서 수준은 AI 작성률로만(20% 미만 안전 · 초록, 분포 띠 · 비중 막대 없음). 휴머나이징 전 수치 · 문서 고유값 · 인장은 넣지 않음(cert.js 1.3) */
  var CERT_V = '20261202e', CERT_LIB = null, CERT_IMG = {};
  var CERT_BR = {
    "카피클린": {"ko": "카피클린", "en": "COPYCLEAN", "domain": "skkc.co.kr", "op": "성균관컨설팅", "color": "#0b7a4b", "soft": "#ecf8f2", "wm": "CopyClean", "engine": "카피클린 판별 엔진", "crit": "카피클린 판정 기준 1.6", "logoHtml": "<svg viewBox=\"0 0 1667 298\" aria-label=\"CopyClean\" role=\"img\"><path fill=\"#373c3e\" fill-rule=\"evenodd\" d=\"M82 236C48 231 22 214 10 188C3 172 2 170 2 122C2 80 3 78 5 70C8 55 16 42 28 31C35 24 41 20 52 15C63 9 75 6 90 5C102 4 165 4 178 5L186 5 186 33L186 61 145 61C122 61 102 61 98 62C81 65 69 74 63 88C61 96 60 141 62 152C65 163 71 171 82 177C91 181 99 182 145 182L187 182 187 209L186 236 138 237C111 237 86 236 82 236Z\"/><path fill=\"#373c3e\" fill-rule=\"evenodd\" d=\"M250 235C232 231 215 219 207 204C201 192 200 186 200 148C200 111 201 108 207 95C212 86 223 74 233 70C249 62 252 62 288 61C317 61 320 61 330 63C356 68 373 84 380 108C381 114 381 119 381 149C382 188 381 190 374 204C368 218 356 227 340 232C328 236 321 237 290 237C264 237 258 237 250 235Z M312 186C318 184 321 181 323 177C325 173 325 170 325 151C325 139 325 128 324 126C323 121 315 114 310 113C308 113 299 112 290 112C274 112 272 113 268 115C258 120 256 127 256 154C257 171 257 173 259 177C261 181 265 184 270 186C274 187 308 187 312 186Z\"/><path fill=\"#373c3e\" fill-rule=\"evenodd\" d=\"M396 292C396 289 396 63 397 62C398 62 425 62 457 62C523 62 522 61 538 70C555 77 565 90 570 106C572 114 572 116 572 150C572 189 572 191 565 204C559 217 548 226 534 231C521 236 512 237 480 237L452 237 452 265L452 292 424 293C402 293 397 293 396 292Z M507 184C510 182 512 180 514 177C516 173 516 172 516 150C516 129 516 127 514 123C513 121 510 118 508 116L504 114 478 113L452 113 452 150L452 187 477 187C502 187 503 186 507 184Z\"/><path fill=\"#373c3e\" fill-rule=\"evenodd\" d=\"M600 295C599 295 599 284 599 271L599 247 621 247C632 246 650 246 659 247C688 248 699 245 703 235C704 232 705 229 705 227L705 224 673 224C638 223 635 223 622 217C608 210 598 200 593 184L590 176 589 121C588 91 588 65 589 64L589 61 617 61L645 61 645 109C645 163 645 166 651 170C656 175 660 176 683 175L704 175 705 118L705 61 734 61L762 61 762 148C761 235 761 236 759 244C752 269 736 286 711 293C704 295 701 295 652 296C624 296 600 296 600 295Z\"/><path fill=\"#0b7a4b\" fill-rule=\"evenodd\" transform=\"translate(812 0)\" d=\"M82 236C48 231 22 214 10 188C3 172 2 170 2 122C2 80 3 78 5 70C8 55 16 42 28 31C35 24 41 20 52 15C63 9 75 6 90 5C102 4 165 4 178 5L186 5 186 33L186 61 145 61C122 61 102 61 98 62C81 65 69 74 63 88C61 96 60 141 62 152C65 163 71 171 82 177C91 181 99 182 145 182L187 182 187 209L186 236 138 237C111 237 86 236 82 236Z\"/><path fill=\"#0b7a4b\" transform=\"translate(8 0)\" d=\"M1018 3h55c2 0 3 1 3 3v231c0 2-1 3-3 3h-55c-2 0-3-1-3-3V6c0-2 1-3 3-3Z\"/><path fill=\"#0b7a4b\" fill-rule=\"evenodd\" transform=\"translate(-415 0) rotate(180 1605 149.5)\" d=\"M1561 239C1530 235 1513 217 1513 187C1513 164 1521 150 1538 142C1556 133 1583 130 1631 134L1640 134 1640 128C1640 121 1637 116 1630 113L1626 110 1574 110L1524 110 1523 90C1523 78 1523 70 1524 68C1527 61 1533 60 1584 59C1609 59 1623 59 1630 60C1669 64 1689 80 1695 111C1697 118 1697 128 1697 179L1697 197C1697 226 1688 239 1656 239L1561 239Z M1640 201C1640 200 1641 175 1640 175C1637 172 1598 170 1585 172C1571 174 1565 179 1566 188C1567 195 1571 199 1580 201C1585 202 1639 202 1640 201Z\"/><path fill=\"#0b7a4b\" fill-rule=\"evenodd\" transform=\"translate(-218 0)\" d=\"M1561 239C1530 235 1513 217 1513 187C1513 164 1521 150 1538 142C1556 133 1583 130 1631 134L1640 134 1640 128C1640 121 1637 116 1630 113L1626 110 1574 110L1524 110 1523 90C1523 78 1523 70 1524 68C1527 61 1533 60 1584 59C1609 59 1623 59 1630 60C1669 64 1689 80 1695 111C1697 118 1697 128 1697 179L1697 239 1693 239C1645 240 1566 240 1561 239Z M1640 201C1640 200 1641 175 1640 175C1637 172 1598 170 1585 172C1571 174 1565 179 1566 188C1567 195 1571 199 1580 201C1585 202 1639 202 1640 201Z\"/><path fill=\"#0b7a4b\" fill-rule=\"evenodd\" transform=\"translate(-218 0)\" d=\"M1823 183C1823 130 1823 126 1821 122C1820 120 1818 117 1816 116C1813 114 1811 113 1800 113C1793 113 1784 113 1779 113L1771 114 1771 176L1770 238 1742 239L1713 239 1713 158C1713 78 1714 77 1716 73C1718 68 1722 64 1728 62C1733 60 1817 59 1827 61C1851 65 1868 76 1876 94C1882 106 1882 108 1883 176C1883 226 1883 238 1882 239C1881 240 1868 240 1852 240L1823 240 1823 183Z\"/></svg>"},
    "Humani": {"ko": "Humani", "en": "휴머나이", "domain": "humanai.io.kr", "op": "성균관컨설팅", "color": "#155eef", "soft": "#eaf0fe", "img": "assets/img/humani-head.png", "imgAs": "logo", "wm": "Humani", "engine": "Humani 판별 엔진", "crit": "Humani 판정 기준 1.6"},
    "AIHuman": {"ko": "AIHuman", "en": "", "domain": "aihuman.ai.kr", "op": "성균관컨설팅", "color": "#0b63f6", "soft": "#e8f0fe", "img": "assets/img/logo.png?v=20261126c", "imgH": 31, "wm": "AIHuman", "engine": "AIHuman 판별 엔진", "crit": "AIHuman 판정 기준 1.6"},
    "카피체크": {"ko": "카피체크", "en": "CopyCheck", "domain": "copycheck.skkc.co.kr", "op": "성균관컨설팅", "color": "#0d9a6c", "soft": "#e6f6ef", "img": "assets/img/cc-logo.png?v=20261126d", "imgH": 28, "logoText": true, "wm": "CopyCheck", "engine": "카피체크 판별 엔진", "crit": "카피체크 판정 기준 1.6"}
  };
  function certSlim(a) {
    a = a || {};
    return { cn: a.cn || '', v: a.v || '', s: (a.sentences || []).map(function (x) { return { t: x.t, p: x.p, g: x.g, ai: x.ai ? 1 : 0, para: x.para, skip: x.skip ? 1 : 0, lock: x.lock ? 1 : 0 }; }),
      f: (a.feat || []).map(function (x) { return { cat: x.cat, name: x.name, n: x.n || 0, segs: x.segs || 0, lock: x.lock ? 1 : 0 }; }) };
  }
  function certNo(s) {   /* 조각이 여럿이면 조각 검사 번호들로 하나(같은 글이면 같은 번호) */
    var h = function (seed) { var x = seed >>> 0; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return ('0000000' + x.toString(16)).slice(-8).toUpperCase(); };
    return 'D-' + h(2166136261).slice(0, 5) + '-' + h(3735928559).slice(0, 5);
  }
  function certSrc(rs, A) {
    try {
      var S = [], FT = [], cns = [], v = '';
      for (var i = 0; i < rs.length; i++) {
        var c = rs[i] && rs[i].c;
        if (!c || !c.s || !c.s.length) return null;   /* 이 판 전에 시작해 저장된 조각(문장 없음)이 있으면 결과확인서 없이 */
        c.s.forEach(function (x) { S.push({ t: x.t, p: x.p, g: x.g, ai: x.ai, para: i * 100000 + (+x.para || 0), skip: x.skip, lock: x.lock }); });
        (c.f || []).forEach(function (x) { FT.push(x); });
        if (c.cn) cns.push(c.cn);
        if (c.v) v = c.v;
      }
      var lv = A.lv || {};
      return { no: cns.length === 1 ? cns[0] : certNo(cns.length ? cns.join('|') : S.map(function (x) { return x.t; }).join(' ')), v: v,
        chars: A.chars, n: A.n, rate: A.rate, band: A.band ? A.band.key : '', stats: { aiN: A.aiN, hi: lv.hi || 0, mid: lv.mid || 0, low: lv.low || 0, segN: A.segN, segAi: A.segAi },
        s: S, f: FT, at: Date.now(), doc: '', order: '' };
    } catch (e) { return null; }
  }
  function certLib() {
    if (window.AMCert && window.AMCert.doc) return Promise.resolve(window.AMCert);
    if (CERT_LIB) return CERT_LIB;
    CERT_LIB = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = (CFG.root || '/') + 'assets/cert.js?v=' + CERT_V; s.async = true;
      s.onload = function () { if (window.AMCert && window.AMCert.doc) ok(window.AMCert); else { CERT_LIB = null; no(new Error('cert')); } };
      s.onerror = function () { CERT_LIB = null; no(new Error('cert')); };
      document.head.appendChild(s);
    });
    return CERT_LIB;
  }
  function dataUrl(u) {
    if (CERT_IMG[u]) return Promise.resolve(CERT_IMG[u]);
    return fetch(u, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw new Error('img'); return r.blob(); }).then(function (b) {
      if (!b || !b.size || b.size > 400 * 1024) throw new Error('img');
      return new Promise(function (ok, no) { var fr = new FileReader(); fr.onload = function () { var s = String(fr.result || ''); if (/^data:image\//.test(s)) { CERT_IMG[u] = s; ok(s); } else no(new Error('img')); }; fr.onerror = function () { no(fr.error); }; fr.readAsDataURL(b); });
    });
  }
  function certBrand() {
    var b0 = CERT_BR[CFG.brand || '카피클린'] || CERT_BR[Object.keys(CERT_BR)[0]], B = {};
    Object.keys(b0).forEach(function (k) { if (k !== 'img' && k !== 'imgH' && k !== 'imgAs') B[k] = b0[k]; });
    if (!b0.img) return Promise.resolve(B);
    return within(dataUrl((CFG.root || '/') + b0.img), 6000, '').then(function (u) {
      if (u) { if (b0.imgAs === 'logo') B.logo = u; else B.logoHtml = '<img src="' + u + '" alt="' + esc(b0.wm || b0.ko) + '" style="height:' + (b0.imgH || 28) + 'px;width:auto">'; }
      return B;
    }, function () { return B; });
  }
  function certD(cs, AM, B, mail) {
    return {
      no: cs.no, doc: cs.doc || '붙여 넣은 글', user: { label: '주문 번호', id: cs.order || '', email: mail || '' },
      chars: cs.chars, noSp: 1, n: cs.n, rate: cs.rate, band: { key: cs.band }, stats: cs.stats,
      checkedAt: AM.stamp(cs.at), issuedAt: AM.stamp(Date.now()), engine: 'DET ' + ((String(cs.v || '').match(/^\d+\.\d+/) || ['1.4'])[0]), critName: B.crit,
      thr: { risk: J.RISK_RATE, unfit: J.UNFIT_RATE, mid: J.MID }, sentences: cs.s, feat: cs.f, madeBy: mail === '%%KC_TO%%' ? 'mail' : ''
    };
  }
  function certHtml(cs) {
    return certLib().then(function (AM) { return certBrand().then(function (B) { return AM.doc(certD(cs, AM, B, '%%KC_TO%%'), B); }); })
      .then(function (h) { return h && h.length < 3800000 ? h : ''; }, function () { return ''; });
  }
  function kcRound(name) { var b = String(name || '').replace(/\.[^.]+$/, ''), m = /_(\d{1,2})차개선본$/.exec(b), k = 0; if (m) return +m[1]; while (/_개선본$/.test(b)) { b = b.replace(/_개선본$/, ''); k++; } return k; }
  function kcBase0(name) { return String(name || '').replace(/\.[^.]+$/, '').replace(/_\d{1,2}차개선본$/, '').replace(/(_개선본)+$/, ''); }
  function kcOutName(name, ext) { var r = kcRound(name), b = kcBase0(name).replace(/[\\\/:*?"<>|]/g, ' ').trim().slice(0, 60) || '문서'; return b + (r ? '_' + (r + 1) + '차개선본.' : '_개선본.') + ext; }
  function certName(name) { var r = kcRound(name), b = kcBase0(name).trim() || '문서'; return b + (r >= 2 ? '_' + r + '차' : '') + '_AI작성률검사_결과확인서.pdf'; }
  function certPrint(cs) {
    certLib().then(function (AM) {
      return certBrand().then(function (B) { AM.print(certD(cs, AM, B, F.mail || ''), B, { title: certName(FIN.name).replace(/\.pdf$/, '') }); });
    }).then(null, function () { toast('결과확인서를 열지 못했어요. 메일의 첨부 파일을 확인해 주세요.'); });
  }
  /* 2026.12.02 밤 대표 19:58 '같이 다운로드 받게 해야지 왜 2개는 안되는거야?': 개선본을 내려받은 뒤 결과확인서도 PDF 파일로 저절로 내려받음.
     cert.js(AMCert.doc)로 만든 한 장짜리 HTML 을 서버(am.certpdf, 메일 첨부와 같은 변환 · 저장하지 않음)가 PDF 로 바꿔 돌려줌.
     '결과확인서 PDF 다운로드' 단추도 같은 파일(한 번 받은 PDF 는 이 브라우저에 두고 다시 씀). 못 받으면 단추로 누를 때만 예전 인쇄 창 */
  function b64Blob(b, type) { var bin = atob(b), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return new Blob([u8], { type: type }); }
  var PDF_RUN = null;
  function certDl(cs, auto) {
    var name = certName(FIN.name), pass = F.pass || ((lget('kc_fin') || {}).pass) || '';
    if (FIN.pdf) { if (!saveBlob(FIN.pdf, name) && !auto) certPrint(cs); return Promise.resolve(true); }
    if (!cs) { if (!auto) toast('이 브라우저에 결과확인서 자료가 남아 있지 않아요. 메일의 첨부 파일을 확인해 주세요.'); return Promise.resolve(false); }
    if (PDF_RUN) return PDF_RUN;
    var btn = $('[data-kc-cert]'); if (btn) btn.disabled = true;
    if (!auto) toast('결과확인서 PDF를 만드는 중이에요.');
    PDF_RUN = certLib().then(function (AM) { return certBrand().then(function (B) { return AM.doc(certD(cs, AM, B, F.mail || ''), B); }); })
      .then(function (h) {
        if (!h || h.length > 3800000 || !pass) throw new Error('cert');
        return post({ action: 'am.certpdf', _o: location.hostname, cid: cid(), pass: pass, cert: { name: name, html: h } }, 120000);
      })
      .then(function (r) {
        if (!r || !r.ok || !r.b64) throw r || new Error('pdf');
        FIN.pdf = b64Blob(r.b64, 'application/pdf');
        saveBlob(FIN.pdf, name);
        dbGet('res').then(function (x) { if (x && ((F.no && x.no === F.no) || (pass && x.pass === pass))) { x.pdf = FIN.pdf; dbPut('res', x); } }, function () { /* 그대로 */ });
        toast(auto ? '결과확인서 PDF도 함께 내려받았어요. 다운로드 폴더를 확인해 주세요.' : '결과확인서 PDF를 내려받았어요. 다운로드 폴더를 확인해 주세요.');
        return true;
      })
      .then(null, function () {
        if (auto) toast('결과확인서 PDF는 아래 \'결과확인서 PDF 다운로드\' 버튼으로 받아 주세요.');
        else certPrint(cs);
        return false;
      })
      .then(function (ok) { PDF_RUN = null; var b2 = $('[data-kc-cert]'); if (b2) b2.disabled = false; return ok; });
    return PDF_RUN;
  }
  function certCss(box) {   /* 예전 아임웹 위젯 CSS 에는 이 단추 모양이 없어 스크립트가 넣음(새 위젯 · 형제 auto.css 에는 kc.css 의 같은 규칙이 있어 넣지 않음) */
    var btn = box && $('[data-kc-cert]', box);
    if (!btn || document.getElementById('kc-cert-css')) return;
    try { if (String(getComputedStyle(btn).getPropertyValue('--kc-cert') || '').trim()) return; } catch (e) { return; }
    var dl = $('.kc-fin__dl', box), c = 'rgb(11, 122, 75)';
    try { if (dl) c = getComputedStyle(dl).backgroundColor || c; } catch (e2) { /* 그대로 */ }
    var cl = c.replace(/^rgba?\(([^)]+)\)$/, function (m, v) { return 'rgba(' + v.split(',').slice(0, 3).join(',') + ',.3)'; });
    var s = document.createElement('style'); s.id = 'kc-cert-css';
    s.textContent = 'html body .kc .kc-fin__cert{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;width:100%!important;height:50px!important;margin:10px 0 0!important;padding:0 12px!important;border-radius:14px!important;background:#fff!important;border:1px solid ' + cl + '!important;color:' + c + '!important;font-size:15px!important;font-weight:750!important;letter-spacing:-.015em!important;cursor:pointer!important;box-shadow:none!important}' +
      'html body .kc .kc-fin__cert:hover{border-color:' + c + '!important}' +
      'html body .kc .kc-fin__cert svg{display:block!important;width:18px!important;height:18px!important;flex:none!important}' +
      '@media (max-width:640px){html body .kc .kc-fin__pre{display:none!important}}';
    (document.head || document.documentElement).appendChild(s);
  }
  function mailOk(fin) { return ico('check') + '<span><b>결과 파일을 이메일로 발송했습니다</b>' + (fin.to || fin.mc ? '<small>' + (fin.to ? esc(fin.to) : '') + (fin.to && fin.mc ? ' · ' : '') + (fin.mc ? '결과확인서 포함' : '') + '</small>' : '') + '</span>'; }
  function mailWait() { return ico('mail') + '<span><b>결과 파일을 이메일로 발송하고 있습니다</b><small>잠시만 기다려 주세요.</small></span>'; }
  function mailBad(fin) { return ico('mail') + '<span><b>' + (fin && fin.mail === 'big' ? '파일이 커서 이메일로 보내지 못했습니다' : '이메일 발송이 지연되고 있습니다') + '</b><small>아래 버튼으로 바로 내려받아 주세요.</small></span>'; }
  /* 2026.12.19 서버 이어받기(KC 3.5.0, 대표 12:36 '화면에는 나가지말라고는 되어있지만 나가더라도 작업은 이어서 진행되어 결과는 메일로 가게끔'):
     개선을 시작할 때 문서를 서버에 한 번 더 맡김(am.kcwatch). 서버는 이 화면의 신호(am.kcbeat, 10초마다)를 지켜보다가 30초 넘게 끊기면
     (창을 닫음 · 다른 앱으로 가서 화면이 멈춤 · 파일을 못 만듦) 같은 개선을 이어서 돌려 결과를 메일로 보냄. 화면이 끝까지 가면 '끝' 신호로 서버는 아무것도 안 함.
     서버는 그 요청이 도는 동안만 문서를 메모리에 두고 저장하지 않음. 아주 큰 문서(30조각 넘음)는 맡기지 않음(서버가 다시 돌릴 시간이 모자라서)
     KC 3.5.1(대표 13:35 '업로드한 서식 확장자 그대로 받아야지 결과확인서도 pdf같이'): 서버도 이 화면과 같은 파일을 만들도록 buildFile 이 쓰는 것을 함께 맡김.
     한글 · hwpx · 워드는 원본 파일(같은 형식으로 다시 만들 때 필요), PDF · 텍스트는 파일이 있다는 표시만, 브랜드 · 주문 번호(결과확인서). 원본이 14MB 를 넘으면
     (화면도 메일로 못 보내는 크기) 맡기지 않음 */
  var BG = { on: false, t: 0, MAX: 30 };
  function bgBeat(done) { if (!F.pass) return; post({ action: 'am.kcbeat', _o: location.hostname, cid: cid(), pass: F.pass, done: done ? 1 : 0 }, 15000).then(null, function () { /* 그대로 */ }); }
  function bgStart(C) {
    try {
      if (!F.pass || !F.job || !F.job.id || F.job.cut || !C || !C.parts || !C.parts.length || C.parts.length > BG.MAX) return;
      BG.on = true; clearInterval(BG.t); BG.t = setInterval(function () { if (BG.on) bgBeat(false); }, 10000);
      var job = F.job, kind = job.file ? (job.kind || '') : '', same = !!(job.file && job.hasDoc && (kind === 'hwp' || kind === 'hwpx' || kind === 'docx'));
      var body = { action: 'am.kcwatch', _o: location.hostname, cid: cid(), pass: F.pass, id: job.id, parts: C.parts, seps: C.seps, kind: kind, name: job.name || '', before: typeof job.rate === 'number' ? job.rate : null, en: EN_DOC ? 1 : 0,
        hasDoc: job.hasDoc ? 1 : 0, hasFile: 0, brand: CFG.brand || '', root: CFG.root || '', order: F.no || '' };
      if (F.mail) body.mail = F.mail;
      var send = function () { if (BG.on) post(body, 360000).then(null, function () { /* 그대로: 이어받기는 덤이라 화면 흐름과 상관없음 */ }); };
      if (!job.file) { send(); return; }
      (F.src && F.src.file ? Promise.resolve(F.src.file) : dbGet('f')).then(null, function () { return null; }).then(function (file) {   /* buildFile 의 getFile 과 같은 파일 */
        if (!file) { send(); return; }
        body.hasFile = 1;
        if (!same) { send(); return; }
        if (!file.size || file.size > 14 * 1024 * 1024) { bgStop(false); return; }
        return b64(file).then(function (s) { if (!s) { bgStop(false); return; } body.file = s; send(); });
      }).then(null, function () { bgStop(false); });
    } catch (e) { /* 그대로 */ }
  }
  function bgStop(done) { if (!BG.on) return; BG.on = false; clearInterval(BG.t); BG.t = 0; if (done) bgBeat(true); }
  function humRun(C) {
    if (F.busy) return; F.busy = true;
    bgStart(C);
    var id = F.job.id, total = C.parts.length, done = {}, tn = 'auto', nDone = 0, saveT = 0, auto = 0;
    var paint = function () { P.target = Math.max(P.target, 10 + 78 * nDone / total); flowShow(3, 'AI 작성률을 낮추고 있어요', null, total > 1 ? nDone + '/' + total : ''); };
    var save = function (now) { clearTimeout(saveT); var w = function () { dbPut('out', { id: id, pass: F.pass, tn: tn, done: done, at: Date.now() }); }; if (now) w(); else saveT = setTimeout(w, 400); };
    var run = function () {
      paint();
      return parTone(C.parts, function (part, i) {
        if (done[i]) return Promise.resolve(done[i]);
        var body = { action: 'am.humanize', _o: location.hostname, cid: cid(), text: part, tone: tn, variant: 0, pass: F.pass, rid: id + '.' + i };
        return hedge(body, 150000).then(function (r) {
          if (!r || !r.ok) throw r || { message: '' };
          if (tn === 'auto' && r.tone) tn = r.tone;
          done[i] = { text: r.text == null ? part : String(r.text), a: aiSlim(r.ai), b: aiSlim(r.aiAfter), c: certSlim(r.aiAfter) };
          nDone++; paint(); save(false);
          return done[i];
        });
      }, function () { return tn !== 'auto'; });
    };
    /* 높게 남은 구간만 한 번 더 다듬음(손님에게는 한 번의 개선). 남은 분량 안에서만 하고, 안 되면 첫 결과 그대로 끝냄 */
    var second = function (rs) {
      var cand = [], rateOf = function (b) { return b && b.chars ? b.aiChars / b.chars * 100 : 0; };
      rs.forEach(function (r, i) { var c = rateOf(r.b); if (!r.p2 && c >= J.RISK_RATE && r.text && r.text.length >= J.SHORT) cand.push([i, c]); });
      if (!cand.length) return Promise.resolve(rs);
      cand.sort(function (x, y) { return y[1] - x[1]; });
      return post({ action: 'am.pass', _o: location.hostname, cid: cid(), pass: F.pass }, 30000).then(function (r) { return r && r.ok && r.pass && typeof r.pass.cr === 'number' ? r.pass.cr : 0; }, function () { return 0; }).then(function (left) {
        var pick = [];
        cand.forEach(function (x) { var c = costOf([rs[x[0]].text]); if (c <= left) { left -= c; pick.push(x[0]); } });
        if (!pick.length) return rs;
        P.target = Math.max(P.target, 89); flowShow(4, '최종 품질을 검수하고 있어요', null, '');
        return parTone(pick, function (i) {
          var keep = function () { rs[i].p2 = 1; done[i] = rs[i]; save(false); };
          return hedge({ action: 'am.humanize', _o: location.hostname, cid: cid(), text: rs[i].text, tone: tn, variant: 0, pass: F.pass, rid: id + '.' + i + '.b' }, 150000).then(function (r) {
            if (r && r.ok && r.text != null) { var nb = aiSlim(r.aiAfter); if (nb.chars && rateOf(nb) < rateOf(rs[i].b)) { rs[i].text = String(r.text); rs[i].b = nb; rs[i].c = certSlim(r.aiAfter); } }
            keep();
          }, keep);
        }, null).then(function () { return rs; }, function () { return rs; });
      });
    };
    dbGet('out').then(function (o) {
      if (o && o.id === id && o.pass === F.pass && o.done) { done = o.done; tn = o.tn || 'auto'; nDone = Object.keys(done).length; }
      var attempt = function () {
        return run().then(second).then(function (rs) {
          save(true);
          var text = rs.map(function (r, i) { return (i ? C.seps[i - 1] : '') + r.text; }).join('');
          var A = merge(rs.map(function (r) { return { ai: r.b }; })), B = merge(rs.map(function (r) { return { ai: r.a }; }));
          var before = F.job && typeof F.job.rate === 'number' ? F.job.rate : B.rate;
          return finish(text, before, A.rate, A.band, certSrc(rs, A));
        }, function (e) {
          save(true);
          var code = e && e.code;
          if (code === 'PASS_USED' || code === 'PASS_END') { F.busy = false; bgStop(true); askMsg('file', '이 주문의 개선은 끝났어요', '메일로 보낸 파일을 확인해 주세요.', btnChat(BN() + ' 문서 개선을 끝까지 받지 못했어요.' + (F.no ? ' 주문 번호 ' + F.no : ''))); return; }
          if (code === 'PASS') { F.busy = false; bgStop(true); askMsg('chat', '이 주문은 지금 쓸 수 없어요', esc((e && e.message) || ''), btnChat(BN() + ' 문서 개선 주문 확인이 필요해요.' + (F.no ? ' 주문 번호 ' + F.no : ''))); return; }
          if (auto++ < 3) { flowShow(3, 'AI 작성률을 낮추고 있어요', '연결이 잠깐 끊겼어요. 받은 곳부터 이어서 해요.', total > 1 ? nDone + '/' + total : ''); return new Promise(function (ok) { setTimeout(ok, 3500 * auto); }).then(attempt); }
          F.busy = false; bgStop(false);
          askMsg('redo', '잠시 멈췄어요', '받은 곳부터 이어서 해요. 다시 눌러 주세요.', '<button type="button" class="kc-btn2 kc-btn2--g" data-kc-fretry>' + ico('redo') + '이어서 하기</button>' + btnChat(BN() + ' 문서 개선이 중간에 멈췄어요.' + (F.no ? ' 주문 번호 ' + F.no : '')));
        });
      };
      return attempt();
    });
  }
  /* 같은 형식의 파일 만들기: 한글 · 워드는 원본 위에서 바뀐 문단만, PDF 는 새 PDF, 텍스트는 그대로, 붙여 넣은 글은 워드 */
  /* 받는 파일 이름: 처음 '_개선본', 개선본을 다시 개선하면 '_2차개선본' · '_3차개선본'(kcOutName) */
  function buildFile(text) {
    var job = F.job || {}, base = kcBase0(job.name || '문서').replace(/[\\\/:*?"<>|]/g, ' ').trim().slice(0, 60) || '문서', kind = job.file ? job.kind : '';
    var name = function (ext) { return kcOutName(job.name || '문서', ext); };
    var getFile = function () { return F.src && F.src.file ? Promise.resolve(F.src.file) : dbGet('f'); };
    return textIn().then(function (T) {
      return getFile().then(function (file) {
        var tail = function () { return job.cut && file ? T.read(file).then(function (r) { return text + String(r.text || '').slice(job.cutAt || 0); }, function () { return text; }) : Promise.resolve(text); };
        var docx = function () { return T.newDocx(text, base).then(function (b) { return { blob: b, name: name('docx'), ext: 'docx', kept: 0 }; }); };
        if (!file || !kind) return docx();
        if (kind === 'txt' || kind === 'md') return tail().then(function (t) { return { blob: new Blob([t.replace(/\n/g, '\r\n')], { type: 'text/plain;charset=utf-8' }), name: name(kind), ext: kind, kept: 0 }; });
        if (kind === 'pdf') return tail().then(function (t) { return T.newPdf(t, base); }).then(function (b) { return { blob: b, name: name('pdf'), ext: 'pdf', kept: 0 }; }, docx);
        if (job.hasDoc && (kind === 'hwp' || kind === 'hwpx' || kind === 'docx')) {
          return T.read(file).then(function (src) { return T.exportSame(src, text, { cutAt: job.cut ? job.cutAt : 0 }); }).then(function (r) {
            if (r && r.blob) return { blob: r.blob, name: name(r.ext || kind), ext: r.ext || kind, kept: r.kept || 0 };
            return docx();
          }, docx);
        }
        return docx();
      });
    });
  }
  function saveBlob(blob, name) {
    try { if (window.AMTextIn && typeof window.AMTextIn.save === 'function') { window.AMTextIn.save(blob, name); return true; } } catch (e) { /* 아래로 */ }
    try { var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name || 'copyclean'; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(function () { try { document.body.removeChild(a); URL.revokeObjectURL(u); } catch (e2) { /* 그대로 */ } }, 1500); return true; } catch (e3) { return false; }
  }
  function b64(blob) {
    return new Promise(function (ok, no) { var fr = new FileReader(); fr.onload = function () { var s = String(fr.result || ''), i = s.indexOf(','); ok(i >= 0 ? s.slice(i + 1) : ''); }; fr.onerror = function () { no(fr.error); }; fr.readAsDataURL(blob); });
  }
  var FIN = { blob: null, name: '', text: '', cert: null, pdf: null };
  function finish(text, before, after, band, cs) {
    P.target = 92; flowShow(5, '결과 파일을 만들고 있어요', null);
    return buildFile(text).then(function (o) { return o; }, function () { return null; }).then(function (o) {
      F.busy = false;
      if (cs) { cs.doc = (F.job && F.job.name) || ''; cs.order = F.no || ''; }
      FIN = { blob: o && o.blob, name: o ? o.name : '', text: text, cert: cs || null, pdf: null };
      var fin = { no: F.no, pass: F.pass, at: Date.now(), name: o ? o.name : '', ext: o ? o.ext : '', before: before, after: after, band: band ? band.key : '', kept: o ? o.kept : 0, to: '', mail: '', cert: cs ? 1 : 0 };
      fin.xd = (function () { var jk = F.job && F.job.file ? F.job.kind : '', fam = function (x) { return x === 'hwpx' ? 'hwp' : x === 'md' ? 'txt' : x; }; return !o || !jk || fam(o.ext) !== fam(jk) ? 1 : 0; })();   // 2026.12.18 올린 형식과 다르게 줄 때만 1(단추에 형식 적기)
      lset('kc_fin', fin); lset('kc_run', null);
      dbPut('res', { no: F.no, pass: F.pass, blob: o && o.blob, name: fin.name, text: text, cert: cs || null });
      lset('kc_job', null); dbPut('t', null); dbPut('f', null); dbPut('out', null); try { sessionStorage.removeItem('kc_t'); } catch (eS) { /* 그대로 */ }
      /* 2026.12.18: 메일을 먼저 보내고(손님이 내려받자마자 창을 닫아도 메일은 감) 그다음 끝난 화면 · 내려받기. 메일이 45초 넘게 걸리면 먼저 보여 주고 메일은 이어서 */
      var shown = false, show = function () {
        if (shown) return; shown = true;
        P.target = 100; P.shown = 100; flowPaint(); keepOff();
        finShow(fin, false);
        if (o && o.blob) saveBlob(o.blob, o.name);
        if (cs) setTimeout(function () { certDl(cs, true); }, o && o.blob ? 1200 : 300);   /* 2026.12.02 밤: 결과확인서 PDF 도 함께 */
      };
      if (!FIN.blob) { show(); sendMail(fin, null); bgStop(false); }
      else {
        P.target = 96; flowShow(5, '결과 파일을 이메일로 보내고 있어요', '결과 파일 · 결과확인서 이메일 발송');
        var tm = setTimeout(show, 45000);
        sendMail(fin, cs ? certHtml(cs) : null).then(function () { clearTimeout(tm); show(); bgStop(fin.mail === 'ok' || fin.mail === 'big'); });
      }
      try { if (typeof window.ChannelIO === 'function') window.ChannelIO('track', 'KcDone', { before: before, after: after, chars: text.length }); } catch (e2) { /* 그대로 */ }
    });
  }
  function sendMail(fin, certP) {
    var st = function (m, cls) { var e = $('[data-kc-mailst]'); if (e) { e.innerHTML = m; e.className = 'kc-fin__mail kc-fin__top' + (cls ? ' ' + cls : ''); e.hidden = !m; } };
    if (!FIN.blob) { st('', ''); return Promise.resolve(); }
    if (FIN.blob.size > 14 * 1024 * 1024) { fin.mail = 'big'; lset('kc_fin', fin); st(mailBad(fin), 'is-bad'); return Promise.resolve(); }
    st(mailWait(), '');
    var b0 = '';
    return Promise.all([b64(FIN.blob), within((certP || Promise.resolve('')).then(null, function () { return ''; }), 20000, '')]).then(function (x) {
      b0 = x[0];
      var body = { action: 'am.kcsend', _o: location.hostname, cid: cid(), pass: fin.pass, name: fin.name, b64: x[0], before: fin.before, after: fin.after };
      if (F.mail) body.mail = F.mail;
      if (x[1]) body.cert = { name: certName(fin.name), html: x[1] };   /* 결과확인서(서버가 PDF 로 바꿔 파일 다음에 첨부) */
      return post(body, x[1] ? 180000 : 120000);
    }).then(function (r) {
      if (r && r.ok) {
        fin.to = (r.to || [])[0] || ''; fin.mail = 'ok'; fin.mc = r.cert ? 1 : 0; if (r.r) fin.r = String(r.r); lset('kc_fin', fin); st(mailOk(fin), 'is-ok');
        if (r.r && b0) { var rb = b0; setTimeout(function () { post({ action: 'am.kcresput', _o: location.hostname, cid: cid(), pass: fin.pass, r: fin.r, name: fin.name, b64: rb }, 120000).then(null, function () { /* 그대로 */ }); }, 8000); }
        if (!r.dup) mailWatch(fin);
      }
      else { fin.mail = 'no'; lset('kc_fin', fin); st((r && r.code === 'KC_TO') ? '' : mailBad(fin), 'is-bad'); }
    }, function () { fin.mail = 'no'; lset('kc_fin', fin); st(mailBad(fin), 'is-bad'); });
  }
  /* 결과 메일이 반송되면(주소 오타 등) 끝난 화면에서 바로 다른 주소를 받아 다시 보냄 */
  function mailWatch(fin) {
    if (!fin || !fin.pass || F.mw) return;
    F.mw = 1;
    var at = [45, 100, 180, 300], i = 0;
    var tick = function () {
      if (i >= at.length) { F.mw = 0; return; }
      var wait = (at[i] - (i ? at[i - 1] : 0)) * 1000; i++;
      setTimeout(function () {
        post({ action: 'am.kcmailst', _o: location.hostname, cid: cid(), pass: fin.pass }, 30000).then(function (r) {
          if (r && r.ok && r.st === 'bnc') { F.mw = 0; mailFixShow(r.to || ''); return; }
          tick();
        }, tick);
      }, wait);
    };
    tick();
  }
  function mailFixShow(to) {
    var e = $('[data-kc-mailst]'); if (!e) return;
    pxCss();
    e.hidden = false; e.className = 'kc-fin__mail kc-fin__top is-bad kc-fin__fix';
    e.innerHTML = ico('mail') + '<span><b>입력하신 이메일' + (to ? '(' + esc(to) + ')' : '') + '로 결과 파일을 전달하지 못했어요</b><small>올바른 이메일 주소를 입력하시면 즉시 재발송됩니다.</small>' +
      '<span class="kc-fin__fixrow"><input type="email" data-kc-fixin placeholder="이메일" autocomplete="email" inputmode="email"><button type="button" data-kc-fixgo>이메일 재발송</button></span></span>';
  }
  function finShow(fin, again) {
    var T = F.T, box = T.resBox, EXT = { hwp: '한글', hwpx: '한글', docx: '워드', pdf: 'PDF', txt: '텍스트', md: '텍스트' };
    if (F.el) F.el.hidden = true; clearInterval(P.timer); P.timer = 0; flowHead(false); skq(false);
    if (T.body) T.body.hidden = true;
    var a = typeof fin.after === 'number' ? fin.after : null, b = typeof fin.before === 'number' ? fin.before : null, key = a == null ? 'n' : a >= J.UNFIT_RATE ? 'u' : a >= J.RISK_RATE ? 'r' : 's';
    if (T.doneEl) { T.doneEl.hidden = false; T.doneEl.innerHTML = '<span class="kc-pill is-s">개선 완료</span>' + (a != null ? '<span class="kc-done__v is-' + key + '" style="color:var(--kcb)">' + a + '<small>%</small></span>' : '') + '<p>문서 개선이 끝났어요.</p><div class="kc-done__row"><button type="button" class="kc-btn2 kc-btn2--g" data-kc-dl>' + ico('dl') + '파일 내려받기</button><button type="button" class="kc-btn2 kc-btn2--w" data-kc-new>' + ico('redo') + '다른 글 검사</button></div>'; tagSet(T.tool, 'new'); }
    if (!box) return;
    box.innerHTML = '<div class="kc-res kc-fin"><div class="kc-fin__card kc-rise">' +
      '<span class="kc-eb">COMPLETE' + (kcRound(fin.name) >= 2 ? ' · ' + kcRound(fin.name) + '차' : '') + '</span><h2>' + (kcRound(fin.name) >= 2 ? kcRound(fin.name) + '차 개선이 끝났어요' : '문서 개선이 끝났어요') + '</h2>' +
      '<p class="kc-fin__mail kc-fin__top' + (fin.mail === 'ok' ? ' is-ok' : (fin.mail === 'no' || fin.mail === 'big') ? ' is-bad' : '') + '" data-kc-mailst' + (fin.mail === 'ok' || fin.mail === 'no' || fin.mail === 'big' || !again ? '' : ' hidden') + '>' + (fin.mail === 'ok' ? mailOk(fin) : (fin.mail === 'no' || fin.mail === 'big') ? mailBad(fin) : mailWait()) + '</p>' +
      (a != null && b != null ? '<div class="kc-fin__ba"><div class="kc-fin__v is-b"><small>개선 전</small><b>' + b + '<i>%</i></b></div><span class="kc-fin__ar">' + ico('arrow') + '</span><div class="kc-fin__v is-a is-' + key + '"><small>개선 후</small><b>' + a + '<i>%</i></b></div></div>' : '') +
      '<div class="kc-fin__ck"><div class="kc-fin__cki">' + ico('scan') + '</div><div class="kc-fin__ckt"><b>카피킬러에서도 개선 결과를 확인해 보세요.</b><span>한 번 더 개선하면 AI 작성률을 더욱 낮출 수 있어요.</span><button type="button" data-kc-more>이 문서 AI 작성률 더 낮추기' + ico('arrow') + '</button></div></div>' +
      '<button type="button" class="kc-fin__dl" data-kc-dl>' + ico('dl') + '<span>개선된 파일 내려받기' + (fin.ext && fin.xd ? ' · ' + (EXT[fin.ext] || fin.ext) : '') + '</span></button>' +
      (fin.cert ? '<button type="button" class="kc-fin__cert" data-kc-cert>' + ico('rpt') + '<span><span class="kc-fin__pre">AI 작성률 검사 </span>결과확인서 PDF 다운로드</span></button>' : '') +

      '<p class="kc-fin__fine">제출 전에 숫자 · 인용 · 고유명사만 한 번 확인해 주세요.' + (fin.kept ? ' 중요 문장들은 그대로 두었어요.' : '') + '</p>' +
      '<div class="kc-fin__sub"><button type="button" data-kc-copy>' + ico('copy') + '개선된 글 복사</button><button type="button" data-kc-again>' + ico('redo') + '다른 글 검사</button>' + (PREM() ? '<a href="' + esc(CFG.chatUrl || 'https://skcdesk.channel.io/home') + '" target="_blank" rel="noopener" data-kc-chat="fin" data-kc-msg="전문 에디터 직접 첨삭(프리미엄) 견적을 받고 싶어요.">전문 에디터 직접 첨삭 · 프리미엄' + ico('arrow') + '</a>' : '') + '</div>' +
      '</div></div>';
    box.hidden = false; certCss(box); pxCss();
    setTimeout(function () { scrollToEl(again ? T.tool : box, !!again); }, 80);
    if (again && !FIN.blob) dbGet('res').then(function (r) { if (r && ((fin.no && r.no === fin.no) || (fin.pass && r.pass === fin.pass))) FIN = { blob: r.blob || null, name: r.name || fin.name, text: r.text || '', cert: r.cert || null, pdf: r.pdf || null }; resend(); });
    else if (again) resend();
    function resend() { if (again && fin.mail !== 'ok' && fin.mail !== 'big' && FIN.blob && fin.pass) { var m = $('[data-kc-mailst]'); if (m) m.hidden = false; sendMail(fin, FIN.cert ? certHtml(FIN.cert) : null); } }   /* 2026.12.18 못 간 메일 다시 보내기 */
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-kc-dl]')) {
      if (FIN.blob) { if (!saveBlob(FIN.blob, FIN.name)) toast('내려받지 못했어요. 메일의 첨부 파일을 확인해 주세요.'); }
      else if (FIN.text) { copyText(FIN.text); toast('파일을 만들지 못해 개선된 글을 복사했어요. 붙여 넣어 쓰세요.'); }
      else toast('이 브라우저에 파일이 남아 있지 않아요. 메일의 첨부 파일을 확인해 주세요.');
    }
    if (e.target.closest && e.target.closest('[data-kc-cert]')) {   /* 2026.12.02 결과확인서 PDF 저장 → 밤: PDF 파일로 내려받기(못 받으면 인쇄 창) */
      var cgo = function (cs) { if (cs || FIN.pdf) certDl(cs, false); else toast('이 브라우저에 결과확인서 자료가 남아 있지 않아요. 메일의 첨부 파일을 확인해 주세요.'); };
      if (FIN.cert) cgo(FIN.cert); else dbGet('res').then(function (r) { cgo(r && r.cert); }, function () { cgo(null); });
    }
    if (e.target.closest && e.target.closest('[data-kc-more]')) {   /* 끝난 화면 '이 문서 AI 작성률 더 낮추기'(결과 메일 버튼과 같은 길) */
      var mf = lget('kc_fin') || {}, m6 = String(mf.no || F.no || '').replace(/\D/g, '').slice(-6);
      location.href = location.pathname + '?kcgo=more' + (m6 ? '&n=' + m6 : '') + (mf.r ? '&r=' + encodeURIComponent(mf.r) : '');
    }
    if (e.target.closest && e.target.closest('[data-kc-fixgo]')) {   /* 반송된 결과 메일: 받을 이메일을 다시 받아 보냄 */
      var fi = $('[data-kc-fixin]'), fv = fi ? String(fi.value || '').trim().toLowerCase() : '', ff = lget('kc_fin') || {};
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fv)) { if (fi) fi.focus(); toast('이메일 주소를 확인해 주세요.'); }
      else if (FIN.blob && ff.pass) { F.mail = fv; ff.mail = ''; sendMail(ff, FIN.cert ? certHtml(FIN.cert) : null); }
      else if (ff.pass) { post({ action: 'am.kcfix', _o: location.hostname, cid: cid(), pass: ff.pass, mail: fv }, 120000).then(function (r) { if (r && r.ok) { var me = $('[data-kc-mailst]'); ff.to = r.to || ''; if (me) { me.className = 'kc-fin__mail kc-fin__top is-ok'; me.innerHTML = mailOk(ff); } } else toast((r && r.message) || '보내지 못했어요. 잠시 뒤 다시 시도해 주세요.'); }, function () { toast('보내지 못했어요. 잠시 뒤 다시 시도해 주세요.'); }); }
    }
    if (e.target.closest && e.target.closest('[data-kc-copy]')) { if (FIN.text) { copyText(FIN.text); toast('개선된 글을 복사했어요.'); } else toast('이 브라우저에 글이 남아 있지 않아요.'); }
  });

  /* 결제하러 갔다가 그냥 돌아온 경우: 다시 검사하지 않고 결과를 그대로 보여 줌 */
  function restore(T) {
    var j = jobGet();
    if (!j || !j.slim || !T.resBox) return;
    within(jobText(), 3000, '').then(function (t) {
      if (!t || t.length !== j.chars || ST.res) return;
      ST.res = j.slim; ST.text = t; ST.name = j.name || '';
      (j.file ? dbGet('f') : Promise.resolve(null)).then(function (f) {
        ST.src = f ? { name: j.name, kind: j.kind, hasDoc: j.hasDoc, cut: j.cut, cutAt: j.cutAt, text: t, file: f } : null;
        T.doneCard(j.slim); render(j.slim, T.resBox);
      });
    });
  }
  function boot() {
    readCfg();
    var Ts = $$('[data-kc-tool]').map(init);
    if (!Ts.length) return;
    ST.tool = Ts[0];
    /* 2026.12.03 12:48 대표 '이제 자동으로 메일 발송되고 자동 다운로드 되니깐 나갔다 들어오면 새문서 검사로 되게 해줘 저렇게 저장되지말고':
       그냥 다시 들어오면(결제 완료 ?kcpaid · 메일 단추 · 결제한 개선을 이어서 하는 경우가 아니면) 지난 검사 결과 · 끝난 화면을 다시 띄우지 않고 새 문서 검사 화면으로.
       결제하러 가며 맡긴 문서(kc_job)는 결제하고 돌아올 때(?kcpaid) 쓰려고 하루 동안 그대로 둠. 예전 동작: 끝난 화면(kc_fin) 또는 restore()로 지난 결과 보이기 */
    /* 2026.12.19 대표 17:25 '밑에 버튼들 누르면 어디로 연결되는거야? 바로 편리하게 되게끔' · 17:34 '이거 자동으로 업로드 되야지 개선된걸로 그리고 결제까지':
       결과 메일 버튼(?kcgo=more 이 문서 더 낮추기 · ?kcgo=new 다른 문서, n=주문 번호 끝 6자리)으로 오면 이미 끝난 주문을 이어서 하지 않게 남은 진행(kc_run)을 지움.
       more: 이 브라우저에 남은 개선본(끝날 때 dbPut('res') 한 파일, 주문 번호가 맞을 때만)을 그대로 올려 검사하고, 검사가 끝나면 바로 결제 화면으로.
             개선본이 없으면(다른 기기 · 서버가 이어받아 보낸 경우) 메일 첨부를 올리라는 안내, 올려서 검사가 끝나면 역시 바로 결제로.
       new: 새 문서 검사 칸으로 내려가 안내. 손님 문서는 이 브라우저 안에서만 다룸(서버에 두지 않음) */
    var gq0 = null; try { gq0 = new URLSearchParams(location.search); } catch (eg) { gq0 = null; }
    var kcgo = gq0 ? String(gq0.get('kcgo') || '') : '', kcgn = gq0 ? String(gq0.get('n') || '').replace(/\D/g, '').slice(-6) : '', kcgr = gq0 ? String(gq0.get('r') || '').replace(/[^0-9a-f]/g, '').slice(0, 24) : '';
    if (kcgo !== 'more' && kcgo !== 'new') kcgo = '';
    if (kcgo) {
      lset('kc_run', null);
      try { gq0.delete('kcgo'); gq0.delete('n'); gq0.delete('r'); var gs = gq0.toString(); history.replaceState(null, '', location.pathname + (gs ? '?' + gs : '') + location.hash); } catch (eh) { /* 그대로 */ }
    }
    var kcfx = gq0 ? String(gq0.get('kcfix') || '') : '';
    if (/^[rcp]\.\d{8,20}\.\d{9,11}\.[0-9a-f]{20}$/.test(kcfx)) {
      try { gq0.delete('kcfix'); var gs2 = gq0.toString(); history.replaceState(null, '', location.pathname + (gs2 ? '?' + gs2 : '') + location.hash); } catch (ef2) { /* 그대로 */ }
      fixPage(Ts[0], kcfx); return;
    }
    route(Ts[0]);
    if (kcgo) {
      var gb = Ts[0].tool && Ts[0].tool.querySelector('[data-kc-body]'), gh = null;
      var ghint = function (m) {   /* 올리는 칸 위 안내(문서를 고르거나 글을 넣으면 거둠) */
        try {
          if (!gb) return;
          if (!gh) {
            gh = document.createElement('p'); gh.setAttribute('data-kc-gohint', ''); gh.setAttribute('role', 'note');
            gh.style.cssText = 'display:block !important;margin:0 0 12px !important;padding:11px 14px !important;border-radius:12px !important;background:#f6f8fa !important;border:1px solid #e3e8ef !important;color:#0f172a !important;font-size:14px !important;line-height:1.6 !important;font-weight:650 !important;text-align:left !important;word-break:keep-all !important';
            gb.insertBefore(gh, gb.firstChild);
            var grm = function () { if (gh && gh.parentNode) gh.parentNode.removeChild(gh); gb.removeEventListener('change', grm); gb.removeEventListener('input', grm); };
            gb.addEventListener('change', grm); gb.addEventListener('input', grm);
          }
          gh.textContent = m;
        } catch (ei) { /* 그대로 */ }
      };
      var gtop = function (m) { setTimeout(function () { scrollToEl(Ts[0].tool, true); toast(m); }, 400); };
      if (kcgo === 'new') { var gm1 = '개선할 문서를 올려 주세요. 검사가 끝나면 바로 결제로 이어져요.'; ghint(gm1); gtop(gm1); }
      else {
        ST.autoPay = true;
        var gm2 = '메일에 첨부된 개선 문서를 올려 주세요. 검사가 끝나면 바로 결제 화면으로 이어져요.';
        within(dbGet('res'), 3000, null).then(function (r) {
          var rn = r ? String(r.no || '').replace(/\D/g, '').slice(-6) : '', gf = null;
          if (r && r.blob && r.name && (!kcgn || rn === kcgn) && typeof Ts[0].take === 'function') { try { gf = new File([r.blob], r.name, { type: r.blob.type || '' }); } catch (ef) { gf = null; } }
          var gtake = function (f) { var rr = kcRound(f.name), m = rr ? rr + '차 개선본(' + f.name + ')을 불러와 검사하고 있어요. 검사가 끝나면 ' + (rr + 1) + '차 개선 결제 화면으로 이어져요.' : '방금 개선한 문서를 불러와 검사하고 있어요. 검사가 끝나면 바로 결제 화면으로 이어져요.'; ghint(m); gtop(m); Ts[0].take(f); };
          if (gf) { gtake(gf); return; }
          if (kcgr && typeof Ts[0].take === 'function') {   /* 이 브라우저에 없으면 서버 보관함에서(다른 기기) */
            post({ action: 'am.kcresget', _o: location.hostname, cid: cid(), r: kcgr }, 90000).then(function (x) { var vf = vaultFile(x); if (vf) gtake(vf); else { ghint(gm2); gtop(gm2); } }, function () { ghint(gm2); gtop(gm2); });
            return;
          }
          ghint(gm2); gtop(gm2);
        }, function () { ghint(gm2); gtop(gm2); });
      }
    }
    if (CFG.brand && /^#kcchange\b/.test(location.hash)) {   /* 2026.12.03 주문서 '다른 파일로 바꾸기'로 돌아온 경우: 새 문서 검사 칸으로 가서 안내 */
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e3) { /* 그대로 */ }
      setTimeout(function () { scrollToEl(Ts[0].tool, true); toast('개선할 문서를 올려 주세요. 검사가 끝나면 바로 결제로 이어져요.'); }, 400);
    }
    /* 뒤로 가기로 돌아와 브라우저가 떠날 때 화면을 그대로 되살린 경우(bfcache)도 새로 열어 새 문서 검사로(결제한 개선이 이어지는 중이면 그대로) */
    window.addEventListener('pageshow', function (e) { if (e && e.persisted && !F.no && !F.pass && !lget('kc_run')) { try { location.reload(); } catch (e2) { /* 그대로 */ } } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* 2026.12.18 대표: 손님 화면의 '단추'는 '버튼'으로. 아임웹 코드 위젯(카피클린 /ai-humanizer · /ai-detector 자주 묻는 질문)에 남은 옛 문구 '메일의 단추로'를 화면에서 '메일의 버튼으로'로 바꿔 보여 줌.
   위젯 원본(_src/skkc/dist/kc_ai-*_widget.html)은 이미 고쳤고, 다음에 위젯 코드를 아임웹에 다시 넣으면 이 줄은 할 일이 없어짐
   2026.12.18 밤 대표 '20만자 이런건 굳이 적지마' · 한도 50만 자: 위젯 자주 묻는 질문의 '문서 1건(20만 자까지)'도 화면(과 구조화 데이터 글)에서 '문서 1건'으로 */
(function () {
  var FIX = [['메일의 단추로', '메일의 버튼으로'], ['문서 1건(20만 자까지) ', '문서 1건 '], [' 문서 1건은 20만 자(A4 약 160쪽)까지예요.', ''],
    ['글을 문장 단위로 나누는 중', '문서 구조 분석'], ['문장마다 AI 작성 패턴 분석', '생성형 AI 패턴 DB 대조'], ['AI 작성률 계산 · 판정', 'AI 작성률 산출'],
    ['글 길이에 따라 몇 초에서 1분쯤 걸려요. 창을 닫지 마세요.', '잠시만 기다려 주세요. 긴 문서는 1분쯤 걸릴 수 있어요.'], ['업로드 문서 저장 없음', '철저한 문서 보안 · 자동 삭제'], ['AI Pattern', 'AI 패턴']];
  function fixStr(s) { FIX.forEach(function (p) { if (s.indexOf(p[0]) >= 0) s = s.split(p[0]).join(p[1]); }); return s; }
  function fixWord() {
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, list = [];
      while ((n = w.nextNode())) if (n.parentNode && n.parentNode.nodeName !== 'SCRIPT' && fixStr(n.nodeValue) !== n.nodeValue) list.push(n);
      list.forEach(function (t) { t.nodeValue = fixStr(t.nodeValue); });
      Array.prototype.forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (s) { var v = s.textContent || '', v2 = fixStr(v); if (v2 !== v) s.textContent = v2; });
    } catch (e) { /* 그대로 */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixWord); else fixWord();
})();
