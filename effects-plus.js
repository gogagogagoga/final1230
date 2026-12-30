/* effects-plus.js —— 進階功能：夜間模式、站內搜尋、麵包屑、閱讀時間、上下頁、首頁數字亮點、卡片光暈、列印、快捷鍵 */
(function () {
  'use strict';
  var d = document, de = d.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var file = (location.pathname.split('/').pop() || 'index.html'); if (!/\.html?$/i.test(file)) file = 'index.html';
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  if (store('fxDark') === '1') de.classList.add('fx-dark');
  function ready(f) { d.readyState !== 'loading' ? f() : d.addEventListener('DOMContentLoaded', f); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  ready(function () {
    /* ---------- 由導覽列整理出頁面順序與所屬單元 ---------- */
    var order = [], seen = {}, hubOf = {};
    [].forEach.call(d.querySelectorAll('.navbar a[href$=".html"]'), function (a) {
      var h = a.getAttribute('href'); if (seen[h]) return; seen[h] = 1;
      var t = a.textContent.replace(/\s*\(current\)/, '').trim(), dd = a.closest('.dropdown');
      if (dd && a.classList.contains('dropdown-item')) {
        var sec = dd.querySelector('.dropdown-toggle').textContent.trim(), first = dd.querySelector('.dropdown-item');
        hubOf[sec] = first.getAttribute('href');
        var hub = a === first; if (hub) t = sec + '（總覽）';
        order.push({ h: h, t: t, sec: sec, hub: hub });
      } else order.push({ h: h, t: t === 'Home' ? '首頁' : t, sec: '', hub: false });
    });
    var pos = -1; order.forEach(function (o, i) { if (o.h === file) pos = i; });
    var cur = pos > -1 ? order[pos] : null;

    /* ---------- 工具列新增按鈕 ---------- */
    var tools = d.getElementById('fxTools');
    function mk(label, title, cb) {
      var b = d.createElement('button'); b.type = 'button'; b.title = title; b.setAttribute('aria-label', title); b.textContent = label;
      b.addEventListener('click', cb); if (tools) tools.insertBefore(b, tools.firstChild); return b;
    }
    mk('🖨', '列印本頁', function () { window.print(); });
    var darkBtn = mk(de.classList.contains('fx-dark') ? '☀' : '🌙', '夜間模式', function () {
      var v = !de.classList.contains('fx-dark'); de.classList.toggle('fx-dark', v); darkBtn.textContent = v ? '☀' : '🌙'; store('fxDark', v ? '1' : '0');
    });
    mk('🔍', '站內搜尋（快捷鍵 /）', openSearch);

    /* ---------- 麵包屑＋閱讀時間 ---------- */
    var h1 = d.querySelector('.container-fluid h1');
    if (h1 && cur && file !== 'index.html') {
      var chars = 0;
      [].forEach.call(d.querySelectorAll('p, .accordion-body, .col-xxl-10'), function (el) {
        if (el.closest('.carousel, footer, .navbar, #fxSearch, #fxTools')) return;
        chars += el.textContent.replace(/\s+/g, '').length;
      });
      var c = d.createElement('nav'); c.className = 'fx-crumb'; c.setAttribute('aria-label', '麵包屑');
      var html = '<a href="index.html">首頁</a>';
      if (cur.sec) {
        html += ' › ' + (cur.hub ? '<b>' + esc(cur.sec) + '</b>' : '<a href="' + hubOf[cur.sec] + '">' + esc(cur.sec) + '</a> › <b>' + esc(cur.t) + '</b>');
      } else html += ' › <b>' + esc(cur.t) + '</b>';
      html += '<span class="fx-time">⏱ 約 ' + Math.max(1, Math.round(chars / 380)) + ' 分鐘閱讀</span>';
      c.innerHTML = html; h1.parentNode.insertBefore(c, h1);
    }

    /* ---------- 上一頁／下一頁 ---------- */
    var ft = d.querySelector('footer');
    if (ft && cur) {
      var p = order[pos - 1], n = order[pos + 1];
      var pg = d.createElement('div'); pg.className = 'fx-pager';
      pg.innerHTML = (p ? '<a class="fx-prev" href="' + p.h + '"><small>← 上一頁</small><b>' + esc(p.t) + '</b></a>' : '') +
                     (n ? '<a class="fx-next" href="' + n.h + '"><small>下一頁 →</small><b>' + esc(n.t) + '</b></a>' : '');
      ft.parentNode.insertBefore(pg, ft);
    }

    /* ---------- 首頁：數字亮點 ---------- */
    var car = d.getElementById('carouselExampleIndicators1');
    if (file === 'index.html' && car) {
      var items = [[54.15, 2, '平方公里', '全區面積', 0], [17, 0, '個里', '行政區劃', 0], [2016, 0, '年', '三井 Outlet 開幕', 1990], [2017, 0, '年', '機場捷運通車', 1990]];
      var st = d.createElement('section'); st.className = 'fx-stats'; st.setAttribute('aria-label', '林口數字亮點');
      st.innerHTML = items.map(function (it) {
        return '<div><strong data-to="' + it[0] + '" data-dec="' + it[1] + '" data-from="' + it[4] + '">0<small>' + it[2] + '</small></strong><span>' + it[3] + '</span></div>';
      }).join('');
      car.parentNode.insertBefore(st, car.nextSibling);
      var run = function (el) {
        var to = +el.dataset.to, dec = +el.dataset.dec, from = +el.dataset.from, unit = el.querySelector('small').outerHTML, t0 = null;
        function step(t) {
          if (t0 === null) t0 = t; var k = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - k, 3);
          el.innerHTML = (from + (to - from) * e).toFixed(dec) + unit; if (k < 1) requestAnimationFrame(step);
        }
        reduce ? (el.innerHTML = to.toFixed(dec) + unit) : requestAnimationFrame(step);
      };
      var els = [].slice.call(st.querySelectorAll('strong'));
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }); }, { threshold: 0.4 });
        els.forEach(function (e) { io.observe(e); });
      } else els.forEach(run);
    }

    /* ---------- 卡片滑鼠光暈 ---------- */
    d.addEventListener('pointermove', function (e) {
      var card = e.target.closest ? e.target.closest('.card') : null; if (!card) return;
      var r = card.getBoundingClientRect(); card.style.setProperty('--mx', (e.clientX - r.left) + 'px'); card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });

    /* ---------- 站內搜尋 ---------- */
    var box = d.createElement('div'); box.id = 'fxSearch'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '站內搜尋');
    box.innerHTML = '<div class="fx-panel"><input type="search" placeholder="搜尋全站，例如：機捷、三井、竹林山、世大運" autocomplete="off"><ul></ul></div>';
    d.body.appendChild(box);
    var inp = box.querySelector('input'), ul = box.querySelector('ul'), sel = -1;
    function openSearch() { box.classList.add('fx-open'); inp.value = ''; render(''); setTimeout(function () { inp.focus(); }, 50); }
    function closeSearch() { box.classList.remove('fx-open'); }
    box.addEventListener('mousedown', function (e) { if (e.target === box) closeSearch(); });
    function render(q) {
      q = q.trim(); sel = -1;
      if (!q) { ul.innerHTML = '<div class="fx-hint">輸入關鍵字即可搜尋所有頁面的標題與內容。按 Esc 關閉。</div>'; return; }
      var idx = window.FX_INDEX || [], ql = q.toLowerCase(), out = [];
      idx.forEach(function (it) {
        var tl = it.t.toLowerCase(), xl = it.x.toLowerCase(), ti = tl.indexOf(ql), xi = xl.indexOf(ql);
        if (ti < 0 && xi < 0) return;
        var score = (ti > -1 ? 100 : 0) + (xi > -1 ? 10 : 0), sn = '';
        if (xi > -1) { var a = Math.max(0, xi - 22), b = Math.min(it.x.length, xi + q.length + 54); sn = (a ? '…' : '') + it.x.slice(a, b) + (b < it.x.length ? '…' : ''); }
        else sn = it.x.slice(0, 70) + '…';
        out.push({ it: it, score: score, sn: sn });
      });
      out.sort(function (a, b) { return b.score - a.score; });
      var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      ul.innerHTML = out.length ? out.slice(0, 8).map(function (o) {
        return '<li><a href="' + o.it.u + '"><b>' + esc(o.it.t).replace(re, '<mark>$1</mark>') + '</b>' + (o.it.s ? '<em>' + esc(o.it.s) + '</em>' : '') +
               '<p>' + esc(o.sn).replace(re, '<mark>$1</mark>') + '</p></a></li>';
      }).join('') : '<div class="fx-hint">找不到「' + esc(q) + '」，換個關鍵字試試。</div>';
    }
    function mark(i) {
      var as = ul.querySelectorAll('a'); if (!as.length) return; sel = (i + as.length) % as.length;
      [].forEach.call(as, function (a, k) { a.classList.toggle('fx-on', k === sel); }); as[sel].scrollIntoView({ block: 'nearest' });
    }
    inp.addEventListener('input', function () { render(inp.value); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(sel + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(sel - 1); }
      else if (e.key === 'Enter') { var as = ul.querySelectorAll('a'); var t = as[sel > -1 ? sel : 0]; if (t) location.href = t.getAttribute('href'); }
    });

    /* ---------- 快捷鍵 ---------- */
    d.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase(), typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
      if (e.key === 'Escape') { closeSearch(); return; }
      if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); return; }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'ArrowLeft' && order[pos - 1]) location.href = order[pos - 1].h;
      if (e.key === 'ArrowRight' && order[pos + 1]) location.href = order[pos + 1].h;
    });
  });
})();
