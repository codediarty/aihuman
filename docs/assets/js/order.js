/* 오늘증명 접수 화면(/order/): 결제를 마치고 돌아오면 맡겨 둔 사진과 주문번호를 묶어 접수 서버로 보낸다 */
(function () {
  'use strict';
  var root = document.getElementById('od'); if (!root || !window.AH) return;
  var $ = function (s, e) { return (e || document).querySelector(s); }, esc = AH.esc, q = new URLSearchParams(location.search);
  var no = String(q.get('no') || '').replace(/[^0-9A-Za-z-]/g, '').slice(0, 40), code = String(q.get('c') || '').replace(/[^0-9A-Za-z_-]/g, '').slice(0, 60);
  var paid = (/^ah-(\d+)$/.exec(q.get('p') || '') || [])[1] || 0, poll = 0, cur = null, DAY = 864e5;
  function show(k) { ['oW', 'oF', 'oD'].forEach(function (i) { $('#' + i).hidden = i !== k; }); }
  function pk(r) { return AH.packs[r.pack] || AH.packs.one; }
  function paidPack() { for (var k in AH.packs) if (String(AH.packs[k].price) === String(paid)) return k; return ''; }      // 실제로 결제한 상품
  function lim(r) { var p = pk(r); return p.t ? p.t + ' 안에' : '늦어도 ' + AH.hours + '시간 안에'; }
  function dl(L) { return L.filter(function (x) { return x[1]; }).map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join(''); }
  function rows(r) { return [['주문번호', esc(r.no || '')], ['상품', esc(pk(r).name + ' ' + pk(r).n + '장' + (pk(r).fast ? ', ' + pk(r).fast : ''))], ['옷', esc(AH.outfits[r.outfit] || '')], ['배경', esc(AH.bgs[r.bg] || '')], ['보정', esc(AH.skins[r.skin] || '')], ['올린 사진', r.n ? r.n + '장' : ''], ['접수번호', esc(r.receipt || '')]]; }
  var WHY = {
    offline: '인터넷 연결이 끊겨 보내지 못했어요. 연결을 확인하고 다시 눌러 주세요.', limit: '접수가 몰리고 있어요. 1분 뒤 다시 눌러 주세요.', busy: '접수가 몰리고 있어요. 1분 뒤 다시 눌러 주세요.',
    used: '이 주문번호로는 이미 다른 사진이 접수됐어요. 착오라면 ' + AH.contact + '로 주문번호를 알려 주세요.', canceled: '취소된 주문이에요. 다시 결제한 뒤 접수해 주세요.', skip: '사진이나 이메일이 비어 있어요. 아래에서 다시 채워 주세요.'
  };
  function send(o, list, orderNo) {
    if (orderNo === no && paidPack()) o.pack = paidPack();
    show('oW'); $('#oWs').innerHTML = dl(rows({ no: orderNo, pack: o.pack, outfit: o.outfit, bg: o.bg, skin: o.skin, n: list.length })); $('#oWe').hidden = true; $('#oWr').hidden = true; $('#oWb').parentNode.hidden = false; $('#oWt').hidden = false;
    var t0 = Date.now(), tot = list.reduce(function (n, f) { return n + (f.size || 0); }, 0), b = $('#oWb'), h = setInterval(function () { b.style.width = Math.round(4 + 90 * (1 - Math.exp(-(Date.now() - t0) / 1000 / (4 + tot / 1.2e6)))) + '%'; }, 200);
    return AHSend('paid', o, list, { orderNo: orderNo, orderCode: orderNo === no ? code : '', paid: paid }).then(function (r) {
      clearInterval(h);
      if (r.ok && r.st !== 'canceled') {
        b.style.width = '100%'; var rec = { no: orderNo, receipt: o.receipt, pack: o.pack, outfit: o.outfit, bg: o.bg, skin: o.skin, n: list.length, st: r.st, at: Date.now() };
        AH.ls('ah:sent', JSON.stringify(rec)); AH.ls('ah:pend', null); AH.ls('ah:opt', null); AH.ls('ah:ob', null); AH.del('draft'); return done(rec);
      }
      b.style.width = '0'; b.parentNode.hidden = true; $('#oWt').hidden = true; $('#oWe').hidden = false; $('#oWe').textContent = WHY[r.ok ? 'canceled' : r.st] || '접수하지 못했어요. 다시 눌러 주세요. 계속 안 되면 ' + AH.contact + '로 주문번호와 사진을 보내 주시면 바로 시작해요.';
      $('#oWr').hidden = false; $('#oWr').onclick = function () { r.st === 'skip' ? fill(o) : send(o, list, orderNo); };
    });
  }
  function done(r) {
    cur = r; show('oD'); var wait = r.st === 'waiting' || r.st === 'queued', h, t, L;
    if (r.st === 'waiting') { h = '입금을 기다리고 있어요'; t = '사진은 잘 받았어요. 입금이 확인되면 바로 제작을 시작하고 메일로 알려 드려요. 이 창은 닫아도 돼요.'; L = [['사진 접수', '', 1], ['입금 확인', '입금이 확인되면 10분 안에 알려 드려요.', 2], ['제작과 확인', '', 0], ['이메일로 받기', '입금 확인 뒤 ' + lim(r) + ' 보내 드려요.', 0]]; }
    else if (r.st === 'sent') { h = '접수가 끝났어요'; t = '이제 증명사진을 만들기 시작해요. 주문서에 적은 이메일로 접수 확인 메일을 보냈어요. 메일이 안 보이면 스팸함도 확인해 주세요.'; L = [['결제와 사진 접수', '', 1], ['제작', '고른 옷과 배경, 보정으로 증명사진을 만들어요.', 2], ['사람이 확인', '원본과 나란히 놓고 닮았는지 확인해요.', 0], ['이메일로 받기', lim(r) + ' 보내 드려요.', 0]]; }
    else { h = '사진을 잘 받았어요'; t = '결제를 확인하는 대로 제작을 시작하고 주문서에 적은 이메일로 알려 드려요. 이 창은 닫아도 돼요.'; L = [['사진 접수', '', 1], ['결제 확인', '보통 몇 분 안에 끝나요.', 2], ['제작과 확인', '', 0], ['이메일로 받기', '결제 확인 뒤 ' + lim(r) + ' 보내 드려요.', 0]]; }
    $('#oDh').textContent = h; $('#oDt').innerHTML = t; $('#oDs').innerHTML = dl(rows(r)); $('#oDl').innerHTML = L.map(function (x) { return '<li class="' + ['', 'done', 'now'][x[2]] + '"><b>' + x[0] + '</b>' + x[1] + '</li>'; }).join('');
    clearInterval(poll);
    if (wait && r.no) { var n = 0; poll = setInterval(function () { if (++n > 180) return clearInterval(poll); fetch(AH.api + '?s=' + encodeURIComponent(r.no) + '&r=' + encodeURIComponent(r.receipt)).then(function (x) { return x.text(); }).then(function (x) { var m = /^st:(\w+)/.exec(String(x)); if (m && m[1] !== r.st && /^(sent|manual)$/.test(m[1])) { r.st = m[1]; AH.ls('ah:sent', JSON.stringify(r)); done(r); } }).catch(function () {}); }, 20000); }
  }
  /* 직접 채우는 화면: 다른 기기에서 결제했거나 맡겨 둔 사진이 없을 때 */
  var F = $('#oFm'), fl = [];
  function fill(o) {
    show('oF'); if (no) F.no.value = no; if (o) { if (o.req) F.req.value = o.req; if (AH.outfits[o.outfit]) F.outfit.value = o.outfit; if (AH.bgs[o.bg]) F.bg.value = o.bg; if (AH.skins[o.skin]) F.skin.value = o.skin; }
  }
  function thumbs() { $('#oTh').innerHTML = fl.map(function (f, i) { return '<li><div class="im">' + (f.raw ? '<span class="nm">' + esc(f.name) + '</span>' : '<img src="' + URL.createObjectURL(AH.blob(f)) + '" alt="">') + '<button type="button" class="rm" data-i="' + i + '" aria-label="빼기">×</button></div></li>'; }).join(''); }
  $('#oPick').addEventListener('click', function () { $('#oUp').click(); });
  $('#oUp').addEventListener('change', function () { var L = Array.prototype.filter.call(this.files, AH.isPhoto).slice(0, AH.maxFiles - fl.length); this.value = ''; AH.pack(L).then(function (r) { fl = fl.concat(r); thumbs(); }); });
  $('#oTh').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { fl.splice(+b.dataset.i, 1); thumbs(); } });
  F.addEventListener('submit', function (e) {
    e.preventDefault(); var n = F.no.value.replace(/[^0-9A-Za-z-]/g, ''), er = $('#oFe'), t = !fl.length ? '사진을 1장 이상 올려 주세요.' : n.length < 6 ? '주문번호를 확인해 주세요.' : '';
    er.hidden = !t; er.textContent = t; if (t) return;
    send({ receipt: AH.receipt(), pack: 'one', use: 'etc', outfit: F.outfit.value, bg: F.bg.value, skin: F.skin.value, req: F.req.value.trim().slice(0, 1000), email: '', at: Date.now() }, fl, n);
  });
  $('#oNew').addEventListener('click', function () { fill(null); });

  var sent = null, pend = null;
  try { sent = JSON.parse(AH.ls('ah:sent') || 'null'); } catch (e) {} try { pend = JSON.parse(AH.ls('ah:pend') || 'null'); } catch (e) {}
  if (sent && sent.no && Date.now() - sent.at < 14 * DAY && (!no || sent.no === no)) return done(sent);
  AH.get('draft').then(function (d) {
    var ok = pend && pend.receipt && d && d.files && d.files.length && Date.now() - pend.at < 7 * DAY;
    if (ok && no) return send(pend, d.files, no);
    if (ok) fl = d.files.slice(); fill(pend); if (fl.length) thumbs();
  });
})();
