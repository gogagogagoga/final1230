/* extra-polish.js —— 探索護照、頁尾網站地圖、語音朗讀、隨機探索（不需要時移除引用即可） */
(function () {
  'use strict';
  var d = document;
  var file = location.pathname.split('/').pop() || 'index.html'; if (!/\.html?$/i.test(file)) file = 'index.html';
  function ready(f) { d.readyState !== 'loading' ? f() : d.addEventListener('DOMContentLoaded', f); }
  function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function load() { try { return JSON.parse(localStorage.getItem('fxSeen')) || {}; } catch (e) { return {}; } }
  function save(v) { try { localStorage.setItem('fxSeen', JSON.stringify(v)); } catch (e) {} }

  ready(function () {
    /* 由導覽列取得單元與頁面，之後新增頁面不用改這裡 */
    var units = [].map.call(d.querySelectorAll('.navbar .nav-item.dropdown'), function (dd) {
      return { name: dd.querySelector('.dropdown-toggle').textContent.trim(),
        pages: [].map.call(dd.querySelectorAll('.dropdown-item'), function (a) { return { u: a.getAttribute('href'), t: a.textContent.trim() }; }) };
    });
    if (!units.length) return;
    var all = [].concat.apply([], units.map(function (u) { return u.pages; }));
    var seen = load(); if (all.some(function (p) { return p.u === file; })) { seen[file] = 1; save(seen); }
    var tools = d.getElementById('fxTools');
    function tool(icon, label, fn) {
      if (!tools) return null;
      var b = el('button', '', icon); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label);
      b.addEventListener('click', fn); tools.insertBefore(b, tools.firstChild); return b;
    }

    /* 探索護照 */
    var dlg = el('dialog', 'fx-pass'); d.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    function openPass() {
      var s = load(), n = all.filter(function (p) { return s[p.u]; }).length;
      dlg.innerHTML = '';
      var box = el('div', 'fx-pass-box');
      var close = el('button', 'fx-pass-close', '✕'); close.type = 'button'; close.setAttribute('aria-label', '關閉');
      close.addEventListener('click', function () { dlg.close(); });
      box.appendChild(close);
      box.appendChild(el('h2', '', '🎫 林口探索護照'));
      box.appendChild(el('p', 'fx-pass-sum', '已走訪 ' + n + ' / ' + all.length + ' 頁，逛完整個單元就能蓋章'));
      var grid = el('div', 'fx-pass-grid');
      units.forEach(function (u) {
        var got = u.pages.filter(function (p) { return s[p.u]; }).length;
        var next = u.pages.filter(function (p) { return !s[p.u]; })[0] || u.pages[0];
        var a = el('a', got === u.pages.length ? 'done' : ''); a.href = next.u;
        a.appendChild(el('i', '', got === u.pages.length ? '✔' : got + '/' + u.pages.length));
        a.appendChild(el('b', '', u.name)); grid.appendChild(a);
      });
      box.appendChild(grid);
      var fv = {}; try { fv = JSON.parse(localStorage.getItem('fxFav')) || {}; } catch (e) {}
      var list = el('div', 'fx-pass-favs'); list.appendChild(el('b', '', '★ 我的收藏'));
      Object.keys(fv).forEach(function (k) { var a = el('a', '', fv[k]); a.href = k; list.appendChild(a); });
      if (list.children.length === 1) list.appendChild(el('span', '', '在任一內頁按「收藏本頁」就會出現在這裡'));
      box.appendChild(list); dlg.appendChild(box); dlg.showModal();
    }

    /* 語音朗讀（使用瀏覽器內建語音） */
    if ('speechSynthesis' in window) {
      var on = false, btn;
      var stop = function () { on = false; speechSynthesis.cancel(); if (btn) btn.textContent = '🔊'; };
      btn = tool('🔊', '朗讀本頁', function () {
        if (on) return stop();
        var list = [].filter.call(d.querySelectorAll('h1,h2,h3,h4,h5,p'), function (e) {
          return e.offsetParent && e.textContent.trim() && !e.closest('nav,footer,dialog,.carousel,.fx-quiz,.fx-related,.fx-pager');
        });
        if (!list.length) return;
        speechSynthesis.cancel(); on = true; btn.textContent = '⏹';
        list.forEach(function (e, i) {
          var u = new SpeechSynthesisUtterance(e.textContent.trim()); u.lang = 'zh-TW';
          if (i === list.length - 1) u.onend = stop;
          speechSynthesis.speak(u);
        });
      });
      window.addEventListener('pagehide', stop);
    }

    /* 隨機探索：優先帶到還沒看過的頁面 */
    tool('🎲', '隨機探索', function () {
      var s = load(), pool = all.filter(function (p) { return !s[p.u] && p.u !== file; });
      if (!pool.length) pool = all.filter(function (p) { return p.u !== file; });
      location.href = pool[Math.floor(Math.random() * pool.length)].u;
    });
    tool('🎫', '探索護照', openPass);

    /* 頁尾網站地圖 */
    var footer = d.querySelector('footer'); if (!footer) return;
    var map = el('div', 'fx-sitemap');
    units.forEach(function (u) {
      var col = el('div'); col.appendChild(el('b', '', u.name));
      u.pages.forEach(function (p) {
        var a = el('a', p.u === file ? 'now' : '', p.t === '單元總覽' ? '總覽' : p.t); a.href = p.u; col.appendChild(a);
      });
      map.appendChild(col);
    });
    footer.insertBefore(map, footer.firstChild);
    footer.classList.add('fx-wave');
  });
})();
