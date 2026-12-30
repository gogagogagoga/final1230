/* effects-extra.js —— 單元小測驗＋延伸閱讀 */
(function () {
  'use strict';
  var d = document;
  function ready(f) { d.readyState !== 'loading' ? f() : d.addEventListener('DOMContentLoaded', f); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  var file = (location.pathname.split('/').pop() || 'index.html'); if (!/\.html?$/i.test(file)) file = 'index.html';
  var stem = file.replace(/\.html?$/i, '');

  ready(function () {
    var anchor = d.querySelector('.fx-pager') || d.querySelector('footer'); if (!anchor) return;
    var parent = anchor.parentNode, made = [];
    var idx = {}; (window.FX_INDEX || []).forEach(function (it) { idx[it.u.replace(/\.html?$/i, '')] = it; });

    /* ---------- 延伸閱讀 ---------- */
    var rel = (window.FX_RELATED || {})[stem];
    if (rel) {
      var sec = d.createElement('section'); sec.className = 'fx-related'; sec.setAttribute('aria-label', '延伸閱讀');
      var cards = rel.filter(function (k) { return idx[k]; }).map(function (k) {
        var it = idx[k], s = it.x; if (s.indexOf(it.t) === 0) s = s.slice(it.t.length).trim();
        var m = s.match(/^[^。]+。?/); s = m ? m[0] : s.slice(0, 40);
        return '<a href="' + esc(it.u) + '">' + (it.s ? '<em>' + esc(it.s) + '</em>' : '') + '<b>' + esc(it.t) + '</b><span>' + esc(s) + '</span><i aria-hidden="true">閱讀 →</i></a>';
      }).join('');
      if (cards) { sec.innerHTML = '<h2>📖 延伸閱讀</h2><div class="fx-rel-grid">' + cards + '</div>'; parent.insertBefore(sec, anchor); made.push(sec); }
    }

    /* ---------- 單元小測驗 ---------- */
    var data = (window.FX_QUIZ || {})[file];
    if (data) {
      var box = d.createElement('section'); box.className = 'fx-quiz'; box.setAttribute('aria-label', '單元小測驗');
      parent.insertBefore(box, made[0] || anchor); made.push(box);
      var key = 'fxBest_' + stem, qs, i, score, miss;
      var start = function () {
        qs = data.qs.map(function (q) { return { q: q.q, e: q.e, p: q.p, o: shuffle(q.o.map(function (t, n) { return { t: t, ok: n === 0 }; })) }; });
        i = 0; score = 0; miss = []; render();
      };
      var head = function () {
        var best = store(key);
        return '<div class="fx-q-head"><h2>🧠 小測驗：' + esc(data.title) + '</h2><span>' + (best !== null ? '最佳成績 ' + best + ' / ' + data.qs.length : '共 ' + data.qs.length + ' 題') + '</span></div>';
      };
      var render = function () {
        if (i >= qs.length) return result();
        var q = qs[i];
        var dots = qs.map(function (_, n) { return '<i class="' + (n < i ? 'done' : n === i ? 'now' : '') + '"></i>'; }).join('');
        box.innerHTML = head() + '<div class="fx-q-dots">' + dots + '</div><p class="fx-q-text">第 ' + (i + 1) + ' 題　' + esc(q.q) + '</p><div class="fx-q-opts">' +
          q.o.map(function (o, n) { return '<button type="button" data-n="' + n + '">' + esc(o.t) + '</button>'; }).join('') + '</div><div class="fx-q-fb" hidden></div>';
        [].forEach.call(box.querySelectorAll('.fx-q-opts button'), function (b) {
          b.addEventListener('click', function () { choose(+b.getAttribute('data-n')); });
        });
      };
      var choose = function (n) {
        var q = qs[i], ok = q.o[n].ok;
        [].forEach.call(box.querySelectorAll('.fx-q-opts button'), function (b, k) {
          b.disabled = true; if (q.o[k].ok) b.classList.add('ok'); else if (k === n) b.classList.add('bad');
        });
        if (ok) score++; else miss.push(q);
        var fb = box.querySelector('.fx-q-fb'); fb.hidden = false; fb.className = 'fx-q-fb ' + (ok ? 'ok' : 'bad');
        fb.innerHTML = '<strong>' + (ok ? '✅ 答對了！' : '❌ 再想想看') + '</strong><p>' + esc(q.e) + '</p>' +
          '<div><a href="' + esc(q.p) + '">看相關頁面</a><button type="button" class="fx-q-next">' + (i + 1 < qs.length ? '下一題 →' : '看結果 →') + '</button></div>';
        fb.querySelector('.fx-q-next').addEventListener('click', function () { i++; render(); });
        fb.querySelector('.fx-q-next').focus();
      };
      var result = function () {
        var total = qs.length, best = +store(key);
        if (store(key) === null || score > best) store(key, score);
        var msg = score === total ? '太厲害了！你是林口小達人 🏆' : score >= total - 1 ? '不錯喔！再複習一下就能拿滿分 👍' : '再看看這個單元的內容，然後再挑戰一次吧 💪';
        box.innerHTML = head() + '<div class="fx-q-result"><div class="fx-q-score"><b>' + score + '</b> / ' + total + '</div><p>' + msg + '</p>' +
          (miss.length ? '<div class="fx-q-miss"><small>建議複習：</small>' + miss.map(function (q) { return '<a href="' + esc(q.p) + '">' + esc(q.q) + '</a>'; }).join('') + '</div>' : '') +
          '<button type="button" class="fx-q-again">再玩一次 ↻</button></div>';
        box.querySelector('.fx-q-again').addEventListener('click', start);
      };
      start();
    }

    /* ---------- 進場動畫 ---------- */
    if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); en.target.classList.add('fx-in'); setTimeout(function () { en.target.classList.add('fx-done'); }, 1200); } });
    }, { threshold: 0.12 });
    made.forEach(function (el) { el.classList.add('fx-reveal'); io.observe(el); });
  });
})();
