/* extra-more.js —— 本頁目錄、收藏本頁、首頁問候、相簿翻牌遊戲 */
(function () {
  'use strict';
  var d = document;
  var file = location.pathname.split('/').pop() || 'index.html'; if (!/\.html?$/i.test(file)) file = 'index.html';
  function ready(f) { d.readyState !== 'loading' ? f() : d.addEventListener('DOMContentLoaded', f); }
  function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function favs() { try { return JSON.parse(localStorage.getItem('fxFav')) || {}; } catch (e) { return {}; } }

  ready(function () {
    var crumb = d.querySelector('.fx-crumb');

    /* 首頁問候 */
    if (file === 'index.html') {
      var spot = d.querySelector('.fx-stats');
      if (spot) {
        var h = new Date().getHours();
        var g = h < 5 ? '夜深了 🌙' : h < 11 ? '早安 🌤️' : h < 14 ? '午安 ☀️' : h < 18 ? '下午好 🍵' : '晚安 🌆';
        var hi = el('div', 'fx-hello'); hi.appendChild(el('b', '', g)); hi.appendChild(el('span', '', '歡迎來到林口，今天想從哪裡開始逛？'));
        spot.parentNode.insertBefore(hi, spot);
      }
    }

    if (crumb) {
      var bar = el('div', 'fx-actions'); crumb.parentNode.insertBefore(bar, crumb.nextSibling);

      /* 收藏本頁（清單顯示在探索護照裡） */
      var title = (d.title || '').trim();
      var active = d.querySelector('.navbar .dropdown-item[href="' + file + '"]');
      if (active) title = active.textContent.trim() === '單元總覽' ? active.closest('.dropdown').querySelector('.dropdown-toggle').textContent.trim() : active.textContent.trim();
      var fav = btn('fx-fav', '', function () {
        var f = favs(); if (f[file]) delete f[file]; else f[file] = title;
        try { localStorage.setItem('fxFav', JSON.stringify(f)); } catch (e) {} paint();
      });
      var paint = function () { var on = !!favs()[file]; fav.textContent = on ? '★ 已收藏' : '☆ 收藏本頁'; fav.setAttribute('aria-pressed', on); };
      paint(); bar.appendChild(fav);

      /* 本頁目錄：有兩個以上的摺疊段落才顯示 */
      var heads = [].slice.call(d.querySelectorAll('.accordion-header .accordion-button'));
      if (heads.length > 1) heads.forEach(function (h) {
        var t = h.textContent.trim(); if (!t) return;
        bar.appendChild(btn('fx-toc', t, function () {
          if (h.classList.contains('collapsed')) h.click();
          setTimeout(function () { window.scrollTo({ top: h.getBoundingClientRect().top + window.pageYOffset - 110, behavior: 'smooth' }); }, 400);
        }));
      });

      /* 相簿翻牌遊戲（使用相簿的照片） */
      if (file === 'gallery.html') bar.appendChild(btn('fx-play', '🃏 玩翻牌配對', play));
    }

    function play() {
      var pics = [].map.call(d.querySelectorAll('img[src*="images/gallery-"]'), function (i) {
        var c = i.closest('.card'), t = c && c.querySelector('.card-title');
        return { src: i.getAttribute('src'), name: t ? t.textContent.trim() : '照片' };
      }).filter(function (p, n, a) { return a.findIndex(function (q) { return q.src === p.src; }) === n; });
      if (pics.length < 2) return;
      var deck = pics.concat(pics);
      for (var i = deck.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = deck[i]; deck[i] = deck[j]; deck[j] = x; }
      var dlg = el('dialog', 'fx-game'), info = el('p', '', '翻開兩張相同的照片'), grid = el('div', 'fx-game-grid');
      var open = [], done = 0, moves = 0;
      dlg.appendChild(btn('fx-game-close', '✕', function () { dlg.close(); }));
      dlg.lastChild.setAttribute('aria-label', '關閉');
      dlg.appendChild(el('h2', '', '🃏 翻牌配對')); dlg.appendChild(info); dlg.appendChild(grid);
      deck.forEach(function (p) {
        var card = btn('', '', function () {
          if (open.length === 2 || card.classList.contains('up')) return;
          card.classList.add('up'); card.setAttribute('aria-label', p.name); open.push({ c: card, p: p });
          if (open.length < 2) return;
          moves++;
          if (open[0].p.src === open[1].p.src) {
            open = []; done++;
            info.textContent = done === pics.length ? '🎉 全部配對成功，共翻了 ' + moves + ' 次' : '配對成功：' + p.name;
          } else setTimeout(function () {
            open.forEach(function (o) { o.c.classList.remove('up'); o.c.setAttribute('aria-label', '蓋著的牌'); }); open = [];
          }, 800);
        });
        card.setAttribute('aria-label', '蓋著的牌');
        var img = el('img'); img.src = p.src; img.alt = ''; card.appendChild(img); grid.appendChild(card);
      });
      dlg.addEventListener('close', function () { dlg.remove(); });
      d.body.appendChild(dlg); dlg.showModal();
    }
  });
})();

/* ===== 第三批：單元專屬色、今日推薦、相簿幻燈片 ===== */
(function () {
  'use strict';
  var d = document;
  var file = location.pathname.split('/').pop() || 'index.html'; if (!/\.html?$/i.test(file)) file = 'index.html';
  function ready(f) { d.readyState !== 'loading' ? f() : d.addEventListener('DOMContentLoaded', f); }
  function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  ready(function () {
    /* 單元專屬色：依導覽列的單元順序指定 */
    var units = [].slice.call(d.querySelectorAll('.navbar .nav-item.dropdown'));
    units.forEach(function (u, i) {
      if (u.querySelector('.dropdown-item[href="' + file + '"]')) d.documentElement.setAttribute('data-unit', i % 9);
    });

    /* 首頁今日推薦：每天換一頁 */
    var spot = d.querySelector('.fx-hello');
    if (file === 'index.html' && spot && window.FX_INDEX && units.length) {
      var pool = window.FX_INDEX.filter(function (p) { return d.querySelector('.navbar .dropdown-item[href="' + p.u + '"]'); });
      if (pool.length) {
        var now = new Date(), day = Math.floor((now - now.getTimezoneOffset() * 60000) / 864e5), p = pool[day % pool.length];
        var text = p.x.indexOf(p.t) === 0 ? p.x.slice(p.t.length).trim() : p.x, m = text.match(/^[^。]+。?/);
        var a = el('a', 'fx-today'); a.href = p.u;
        a.appendChild(el('em', '', '今日推薦')); a.appendChild(el('b', '', p.t)); a.appendChild(el('span', '', m ? m[0] : text.slice(0, 40)));
        spot.appendChild(a);
      }
    }

    /* 相簿幻燈片 */
    var bar = d.querySelector('.fx-actions');
    if (file !== 'gallery.html' || !bar) return;
    var pics = [].map.call(d.querySelectorAll('.card img[src*="images/gallery-"]'), function (i) {
      var t = i.closest('.card').querySelector('.card-title'); return { src: i.getAttribute('src'), name: t ? t.textContent.trim() : '' };
    });
    if (pics.length < 2) return;
    var b = el('button', 'fx-play', '▶ 幻燈片播放'); b.type = 'button'; bar.appendChild(b);
    b.addEventListener('click', function () {
      var dlg = el('dialog', 'fx-slides'), img = el('img'), cap = el('p'), x = el('button', 'fx-game-close', '✕'), pause = el('button', 'fx-slides-pause', '⏸ 暫停');
      var n = 0, timer = null;
      function paint() { img.classList.remove('in'); void img.offsetWidth; img.src = pics[n].src; img.alt = pics[n].name; img.classList.add('in'); cap.textContent = pics[n].name + '　' + (n + 1) + ' / ' + pics.length; }
      function run() { timer = setInterval(function () { n = (n + 1) % pics.length; paint(); }, 3500); pause.textContent = '⏸ 暫停'; }
      x.type = pause.type = 'button'; x.setAttribute('aria-label', '關閉');
      x.addEventListener('click', function () { dlg.close(); });
      pause.addEventListener('click', function () { if (timer) { clearInterval(timer); timer = null; pause.textContent = '▶ 繼續'; } else run(); });
      dlg.addEventListener('close', function () { clearInterval(timer); dlg.remove(); });
      [x, img, cap, pause].forEach(function (e) { dlg.appendChild(e); });
      d.body.appendChild(dlg); paint(); run(); dlg.showModal();
    });
  });
})();

/* ===== 景點地圖：要增加頁面，在 spots 加一行「檔名: 地點名稱」 ===== */
(function () {
  'use strict';
  var d = document;
  var spots = {
    'oldstreet.html': '新北市林口老街',
    'temple.html': '林口竹林山觀音寺',
    'outlet.html': 'MITSUI OUTLET PARK 林口',
    'sportpark.html': '新北市林口運動公園',
    'gym.html': '國立體育大學綜合體育館'
  };
  var name = spots[location.pathname.split('/').pop()];
  if (!name) return;
  function add() {
    var anchor = d.querySelector('.fx-related') || d.querySelector('.fx-pager') || d.querySelector('footer');
    if (!anchor) return;
    var q = encodeURIComponent(name), box = d.createElement('section');
    box.className = 'fx-map';
    box.innerHTML = '<h2>📍 地圖位置</h2>' +
      '<iframe title="' + name + '地圖" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + q + '&hl=zh-TW&z=15&output=embed"></iframe>' +
      '<a href="https://www.google.com/maps/search/?api=1&query=' + q + '" target="_blank" rel="noopener">在 Google 地圖開啟 →</a>';
    anchor.parentNode.insertBefore(box, anchor);
  }
  d.readyState !== 'loading' ? add() : d.addEventListener('DOMContentLoaded', add);
})();
