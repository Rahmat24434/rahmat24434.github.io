/* Saring tema menurut acara. */
(function () {
  'use strict';
  var C = window.Cabang, b = C.qa('.saring button'), l = C.qa('.tema li');
  b.forEach(function (x) { x.addEventListener('click', function () { var j = x.getAttribute('data-j'); b.forEach(function (y) { y.setAttribute('aria-pressed', y === x); }); l.forEach(function (i) { var c = !j || (' ' + i.getAttribute('data-u') + ' ').indexOf(' ' + j + ' ') >= 0; i.hidden = !c; if (c) C.qa('a', i).forEach(function (a) { var t = i.getAttribute('data-k'), jn = j || i.getAttribute('data-j'); a.href = a.hasAttribute('data-buat') ? '/undangan/buat/#' + jn + '-' + t : '/u/' + jn + '-' + t + '/'; }); }); }); });
})();
