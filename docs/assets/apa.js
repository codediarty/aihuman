/* 참고문헌 만들기(APA 7판, 2026.12.12). 넣은 정보는 이 브라우저 안에서만 다룹니다. 목록은 이 브라우저에만 남습니다. */
(function () {
  'use strict';
  var root = document.getElementById('tkRef');
  if (!root) return;
  var form = root.querySelector('[data-form]');
  var outRef = root.querySelector('[data-out-ref]');
  var outP = root.querySelector('[data-out-p]');
  var outN = root.querySelector('[data-out-n]');
  var listEl = root.querySelector('[data-list]');
  var listWrap = root.querySelector('[data-listwrap]');
  var msg = root.querySelector('[data-msg]');
  var KEY = 'tk_refs_v1';
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var cur = null;
  var refs = load();

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function v(name) { var el = form.querySelector('[name="' + name + '"]'); if (!el) return ''; if (el.type === 'radio') { var c = form.querySelector('[name="' + name + '"]:checked'); return c ? c.value : ''; } if (el.type === 'checkbox') return el.checked; return (el.value || '').trim(); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(refs)); } catch (e) { /* 저장이 막힌 브라우저 */ } }
  function say(t) { msg.textContent = t; clearTimeout(msg._t); msg._t = setTimeout(function () { msg.textContent = ''; }, 2600); }
  function hasJong(ch) { var c = ch.charCodeAt(0) - 0xAC00; return c >= 0 && c < 11172 && c % 28 !== 0; }
  function endDot(s) { s = s.trim(); return /[.?!]$/.test(s) ? s : s + '.'; }

  function initials(g) {
    g = g.replace(/\./g, '. ').trim();
    if (!g) return '';
    return g.split(/\s+/).filter(Boolean).map(function (part) {
      return part.split('-').filter(Boolean).map(function (x) {
        x = x.replace(/\./g, '');
        return x ? x.charAt(0).toUpperCase() + '.' : '';
      }).join('-');
    }).join(' ');
  }

  function authors(raw, lang, org) {
    var lines = raw.split(/\n|;/).map(function (s) { return s.trim(); }).filter(Boolean);
    return lines.map(function (s) {
      if (org) return { org: s };
      if (lang === 'ko' || /[가-힣]/.test(s)) return { ko: s.replace(/\s+/g, '') };
      var last, given;
      if (s.indexOf(',') >= 0) { last = s.split(',')[0].trim(); given = s.split(',').slice(1).join(' ').trim(); }
      else { var p = s.split(/\s+/); last = p.pop(); given = p.join(' '); }
      return { last: last, init: initials(given) };
    });
  }

  function nameRef(a) { return a.org || a.ko || (a.last + (a.init ? ', ' + a.init : '')); }
  function nameCite(a) { return a.org || a.ko || a.last; }

  function authorsRef(list, lang) {
    var s = list.map(nameRef);
    if (!s.length) return '';
    if (lang === 'ko') return s.length > 20 ? s.slice(0, 19).join(', ') + ', . . . ' + s[s.length - 1] : s.join(', ');
    if (s.length === 1) return s[0];
    if (s.length === 2) return s[0] + ', & ' + s[1];
    if (s.length <= 20) return s.slice(0, -1).join(', ') + ', & ' + s[s.length - 1];
    return s.slice(0, 19).join(', ') + ', . . . ' + s[s.length - 1];
  }

  function dateStr(lang, y, d) {
    if (!y && !d) return lang === 'ko' ? '연도 미상' : 'n.d.';
    if (d) {
      var m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        if (lang === 'ko') return m[1] + '. ' + (+m[2]) + '. ' + (+m[3]) + '.';
        return m[1] + ', ' + MON[+m[2] - 1] + ' ' + (+m[3]);
      }
    }
    return y;
  }

  function doiUrl(s) {
    s = (s || '').trim();
    if (!s) return '';
    var m = s.match(/(10\.\d{4,9}\/\S+)/);
    if (m && !/^https?:\/\/(?!(dx\.)?doi\.org)/i.test(s)) return 'https://doi.org/' + m[1].replace(/[.,;]+$/, '');
    return s;
  }

  function ordinal(n) {
    n = parseInt(n, 10);
    if (!n) return '';
    var s = ['th', 'st', 'nd', 'rd'], v2 = n % 100;
    return n + (s[(v2 - 20) % 10] || s[v2] || s[0]);
  }

  function pages(p, lang) { p = (p || '').trim(); return lang === 'ko' ? p.replace(/\s*[–—~]\s*/g, '-') : p.replace(/\s*[-~—]\s*/g, '–'); }

  function build() {
    var type = v('type'), lang = v('lang'), org = v('org');
    var emph = v('emph') || 'i';
    var I = function (s) {
      if (!s) return '';
      if (lang === 'ko' && emph === 'b') return '<b>' + s + '</b>';
      if (lang === 'ko' && emph === 'n') return s;
      return '<i>' + s + '</i>';
    };
    var A = authors(v('authors'), lang, org);
    var y = v('year'), d = v('date');
    var title = esc(v('title'));
    if (!title) return null;
    var dt = dateStr(lang, esc(y), d);
    var parts = [];
    var who = esc(authorsRef(A, lang));
    var titleFirst = !who;
    var head;
    if (lang === 'ko') head = who ? who + ' (' + dt + '). ' : '';
    else head = who ? (/[.]$/.test(who) ? who : who + '.') + ' (' + dt + '). ' : '';
    var url = esc(doiUrl(v('doi')));
    var src = '', t = '';
    if (type === 'journal') {
      t = endDot(title);
      var jn = esc(v('journal')), vol = esc(v('vol')), iss = esc(v('issue')), pg = esc(pages(v('pages'), lang));
      if (jn && vol) src = I(jn) + ', ' + I(vol);
      else if (jn) src = I(jn);
      else if (vol) src = I(vol);
      if (iss) src += '(' + iss + ')';
      if (pg) src += (src ? ', ' : '') + pg;
      src = src ? src + '.' : '';
      parts = titleFirst ? [t + ' (' + dt + ').', src, url] : [head + t, src, url];
    } else if (type === 'book') {
      var ed = v('edition');
      var edS = ed ? (lang === 'ko' ? ' (' + esc(ed.replace(/판$/, '')) + '판)' : ' (' + esc(ordinal(ed) || ed) + ' ed.)') : '';
      t = I(title) + edS;
      t = /[.?!](<\/[ib]>)?$/.test(t) ? t : t + '.';
      var pub = esc(v('publisher'));
      parts = titleFirst ? [t + ' (' + dt + ').', pub ? pub + '.' : '', url] : [head + t, pub ? pub + '.' : '', url];
    } else if (type === 'thesis') {
      var deg = v('degree'), uni = esc(v('univ')), db = esc(v('db'));
      var lab = lang === 'ko' ? (deg === 'doc' ? '박사학위논문' : '석사학위논문') : (deg === 'doc' ? 'Doctoral dissertation' : "Master's thesis");
      t = I(title) + ' [' + lab + (uni ? ', ' + uni : '') + '].';
      parts = titleFirst ? [t + ' (' + dt + ').', db ? db + '.' : '', url] : [head + t, db ? db + '.' : '', url];
    } else if (type === 'web') {
      var site = esc(v('site'));
      t = I(title);
      t = /[.?!](<\/[ib]>)?$/.test(t) ? t : t + '.';
      var siteS = site && site !== who ? site + '.' : '';
      var rd = v('retrieved'), rds = '';
      if (rd && url) {
        var m = rd.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (m) rds = lang === 'ko' ? m[1] + '. ' + (+m[2]) + '. ' + (+m[3]) + '. 검색, ' + url : 'Retrieved ' + MON[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1] + ', from ' + url;
      }
      parts = titleFirst ? [t + ' (' + dt + ').', siteS, rds || url] : [head + t, siteS, rds || url];
    } else if (type === 'report') {
      var no = esc(v('repno')), pub2 = esc(v('publisher'));
      t = I(title) + (no ? (lang === 'ko' ? ' (보고서 번호 ' + no + ')' : ' (Report No. ' + no + ')') : '');
      t = /[.?!](<\/[ib]>)?$/.test(t) ? t : t + '.';
      var pubS = pub2 && pub2 !== who ? pub2 + '.' : '';
      parts = titleFirst ? [t + ' (' + dt + ').', pubS, url] : [head + t, pubS, url];
    }
    var html = parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
    var plain = html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    // 본문 인용
    var yC = (y || (d ? d.slice(0, 4) : '')) || (lang === 'ko' ? '연도 미상' : 'n.d.');
    var names = A.map(nameCite);
    var pc, nc;
    if (!names.length) {
      var short = v('title').split(/\s+/).slice(0, 4).join(' ');
      pc = '(' + '"' + short + '", ' + yC + ')';
      nc = '"' + short + '"(' + yC + ')';
    } else if (lang === 'ko') {
      if (names.length === 1) { pc = '(' + names[0] + ', ' + yC + ')'; nc = names[0] + '(' + yC + ')'; }
      else if (names.length === 2) { var j = hasJong(names[0].slice(-1)) ? '과' : '와'; pc = '(' + names[0] + ', ' + names[1] + ', ' + yC + ')'; nc = names[0] + j + ' ' + names[1] + '(' + yC + ')'; }
      else { pc = '(' + names[0] + ' 외, ' + yC + ')'; nc = names[0] + ' 외(' + yC + ')'; }
    } else {
      if (names.length === 1) { pc = '(' + names[0] + ', ' + yC + ')'; nc = names[0] + ' (' + yC + ')'; }
      else if (names.length === 2) { pc = '(' + names[0] + ' & ' + names[1] + ', ' + yC + ')'; nc = names[0] + ' and ' + names[1] + ' (' + yC + ')'; }
      else { pc = '(' + names[0] + ' et al., ' + yC + ')'; nc = names[0] + ' et al. (' + yC + ')'; }
    }
    var key = (names[0] || v('title') || '').toString();
    return { html: html, plain: plain, pc: pc, nc: nc, lang: lang, key: key + ' ' + yC };
  }

  function showFields() {
    var type = v('type'), lang = v('lang');
    root.querySelectorAll('[data-for]').forEach(function (el) {
      var ok = el.getAttribute('data-for').split(' ').indexOf(type) >= 0;
      el.style.display = ok ? '' : 'none';
    });
    root.querySelectorAll('[data-lang-only]').forEach(function (el) { el.style.display = el.getAttribute('data-lang-only') === lang ? '' : 'none'; });
    var ph = form.querySelector('[name=authors]');
    if (ph) ph.placeholder = v('org') ? '기관 이름을 한 줄에 하나씩\n예: 교육부' : (lang === 'ko' ? '한 줄에 한 명씩\n예: 홍길동\n김철수' : 'One author per line (Last, First)\ne.g. Kim, Min-su\nSmith, John A.');
  }

  function render() {
    showFields();
    cur = build();
    if (!cur) {
      outRef.innerHTML = '<span class="tk-empty">제목을 넣으면 여기에 참고문헌이 만들어져요.</span>';
      outP.textContent = '-'; outN.textContent = '-';
      return;
    }
    outRef.innerHTML = cur.html;
    outP.textContent = cur.pc;
    outN.textContent = cur.nc;
  }

  function copyRich(html, plain, done) {
    try {
      if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        var item = new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([plain], { type: 'text/plain' }) });
        navigator.clipboard.write([item]).then(done, function () { fb(); });
        return;
      }
    } catch (e) { /* 아래 방식으로 */ }
    fb();
    function fb() {
      var box = document.createElement('div');
      box.contentEditable = 'true'; box.innerHTML = html;
      box.style.position = 'fixed'; box.style.left = '-9999px';
      document.body.appendChild(box);
      var r = document.createRange(); r.selectNodeContents(box);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      try { document.execCommand('copy'); done(); } catch (e) { /* 복사가 막힌 브라우저 */ }
      s.removeAllRanges(); document.body.removeChild(box);
    }
  }

  function sorted() {
    return refs.slice().sort(function (a, b) {
      if (a.lang !== b.lang) return a.lang === 'ko' ? -1 : 1;
      return a.plain.localeCompare(b.plain, a.lang === 'ko' ? 'ko' : 'en', { sensitivity: 'base' });
    });
  }

  function drawList() {
    listWrap.hidden = !refs.length;
    listEl.innerHTML = refs.map(function (r, i) {
      return '<li><p class="tk-hang">' + r.html + '</p><button type="button" class="tk-x" data-rm="' + i + '" aria-label="이 문헌 빼기">×</button></li>';
    }).join('');
    var c = root.querySelector('[data-count]');
    if (c) c.textContent = refs.length;
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);
  root.querySelector('[data-copy]').addEventListener('click', function () {
    if (!cur) { say('먼저 제목을 넣어 주세요.'); return; }
    copyRich('<p style="padding-left:2em;text-indent:-2em">' + cur.html + '</p>', cur.plain, function () { say('참고문헌을 복사했어요. 기울임까지 함께 붙여 넣어집니다.'); });
  });
  root.querySelector('[data-add]').addEventListener('click', function () {
    if (!cur) { say('먼저 제목을 넣어 주세요.'); return; }
    if (refs.some(function (r) { return r.plain === cur.plain; })) { say('이미 목록에 있는 문헌이에요.'); return; }
    refs.push({ html: cur.html, plain: cur.plain, lang: cur.lang });
    save(); drawList(); say('목록에 넣었어요. 모두 ' + refs.length + '개입니다.');
  });
  root.querySelector('[data-reset]').addEventListener('click', function () {
    form.querySelectorAll('input[type=text],input[type=date],input[type=number],textarea').forEach(function (x) { x.value = ''; });
    render(); say('입력 칸을 비웠어요.');
  });
  listEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rm]');
    if (!b) return;
    refs.splice(+b.getAttribute('data-rm'), 1);
    save(); drawList();
  });
  root.querySelector('[data-sort]').addEventListener('click', function () { refs = sorted(); save(); drawList(); say('국문은 가나다순, 영문은 ABC순으로 정렬했어요.'); });
  root.querySelector('[data-copyall]').addEventListener('click', function () {
    if (!refs.length) return;
    var html = refs.map(function (r) { return '<p style="padding-left:2em;text-indent:-2em">' + r.html + '</p>'; }).join('');
    var plain = refs.map(function (r) { return r.plain; }).join('\n');
    copyRich(html, plain, function () { say('목록 ' + refs.length + '개를 복사했어요.'); });
  });
  root.querySelector('[data-clearall]').addEventListener('click', function () {
    if (!refs.length || !window.confirm('목록을 모두 비울까요?')) return;
    refs = []; save(); drawList();
  });
  drawList();
  render();
})();
