(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var Q = window.KIGEN_Q, ROWS = window.KIGEN_ROWS;
  var ans = {};
  Q.forEach(function (q) { ans[q.k] = q.def; });

  function buildQs() {
    var box = $('qs');
    Q.forEach(function (q) {
      var d = document.createElement('div'); d.className = 'q';
      var b = document.createElement('b'); b.textContent = q.t; d.appendChild(b);
      q.opts.forEach(function (o) {
        var l = document.createElement('label'), r = document.createElement('input');
        r.type = 'radio'; r.name = q.k; r.value = o[0]; r.checked = o[0] === q.def;
        r.onchange = function () { ans[q.k] = o[0]; show(); };
        l.appendChild(r); l.appendChild(document.createTextNode(o[1])); d.appendChild(l);
      });
      box.appendChild(d);
    });
  }
  function hit(row) {
    if (!row.if) return true;
    return Object.keys(row.if).every(function (k) { return row.if[k].indexOf(ans[k]) >= 0; });
  }
  function fmt(d) { var w = '日月火水木金土'[new Date(d + 'T00:00:00').getDay()]; return d.slice(5).replace('-', '/') + '（' + w + '）'; }
  function show() {
    var tb = $('rows'); tb.innerHTML = ''; var cnt = 0;
    ROWS.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }).forEach(function (r) {
      if (!hit(r)) return; cnt++;
      var tr = document.createElement('tr');
      var tags = (r.guess ? '<span class="tag w">推測・要確認</span>' : '') + (r.local ? '<span class="tag">自治体で違う</span>' : '');
      tr.innerHTML = '<td class="d">' + fmt(r.d) + '</td><td>' + esc(r.t) + tags + (r.n ? '<div class="note">' + esc(r.n) + '</div>' : '') +
        '</td><td class="s src">' + (r.u ? '<a href="' + r.u + '" target="_blank" rel="noopener">' + esc(r.src || '公式') + '</a>' : '') + '</td>';
      tb.appendChild(tr);
    });
    $('cnt').textContent = cnt;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  function next(d) { var x = new Date(d + 'T00:00:00'); x.setDate(x.getDate() + 1); return x.getFullYear() + ('0' + (x.getMonth() + 1)).slice(-2) + ('0' + x.getDate()).slice(-2); }
  // iCalendar の決まり：1行は75バイトまで。長い行は折り返し、続きの行は空白で始める
  function fold(line) {
    var enc = new TextEncoder(), out = '', n = 0;
    Array.from(line).forEach(function (c) {
      var b = enc.encode(c).length;
      if (n + b > 74) { out += '\r\n '; n = 1; }
      out += c; n += b;
    });
    return out;
  }
  function makeIcs() {
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//aprie//kigen-2027//JA', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:個人事業主の期限2027'];
    var stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    ROWS.forEach(function (r, i) {
      if (!hit(r)) return;
      var desc = (r.n || '') + (r.guess ? '\n※推測：公式の発表前。前の年の例から置いた日付です。' : '') + (r.local ? '\n※自治体で違います。お住まいの市区町村の通知を正としてください。' : '') + (r.u ? '\n' + r.u : '');
      L.push('BEGIN:VEVENT', 'UID:kigen2027-' + i + '-' + r.d + '@aprie', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + r.d.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + next(r.d),
        'SUMMARY:' + icsEsc((r.guess ? '【期限・仮】' : '【期限】') + r.t), 'DESCRIPTION:' + icsEsc(desc.trim()),
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc('1週間前：' + r.t), 'TRIGGER:-P7D', 'END:VALARM',
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc('明日：' + r.t), 'TRIGGER:-PT15H', 'END:VALARM',
        'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  }
  function dl() {
    var blob = new Blob([makeIcs()], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'kigen_2027.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  $('ics').onclick = dl; $('ics0').onclick = dl;
  $('gc').onclick = function () { $('gcnote').hidden = !$('gcnote').hidden; };
  buildQs(); show();
})();
