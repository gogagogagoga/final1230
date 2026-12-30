/* effects-pro.js —— 開場畫面、換頁過場、燈箱上下張、探索磚／時間軸進場動畫 */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ready(f) { d.readyState !== 'loading' ? f() : d.addEventListener('DOMContentLoaded', f); }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; }

  /* 開場畫面：每次開啟網站（同一個分頁）只出現一次 */
  var file = (location.pathname.split('/').pop() || 'index.html');
  if (!reduce && ss('fxSplash') !== '1' && /^(index\.html?)?$/i.test(file)) {
    ss('fxSplash', '1');
    var sp = d.createElement('div'); sp.id = 'fxSplash';
    sp.innerHTML = '<img src="images/logo.png" alt="林口家鄉導覽"><i></i><p>歡迎來到林口</p>';
    (d.body || d.documentElement).appendChild(sp);
    var hide = function () { sp.classList.add('fx-hide'); setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 800); };
    window.addEventListener('load', function () { setTimeout(hide, 900); });
    setTimeout(hide, 3500);
  }

  ready(function () {
    /* 換頁過場 */
    var cur = d.createElement('div'); cur.id = 'fxCurtain'; d.body.appendChild(cur);
    window.addEventListener('pageshow', function () { cur.classList.remove('fx-on'); });
    d.addEventListener('click', function (e) {
      if (reduce || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      var h = a.getAttribute('href') || '';
      if (!/^[\w\-./]+\.html?$/i.test(h)) return;
      e.preventDefault(); cur.classList.add('fx-on');
      setTimeout(function () { location.href = a.href; }, 230);
    });

    /* 燈箱：上一張／下一張／張數／滑動 */
    var box = d.getElementById('fxLightbox');
    if (box) {
      var img = box.querySelector('img'), list = [], idx = 0;
      var prev = d.createElement('button'), next = d.createElement('button'), cnt = d.createElement('div');
      prev.className = 'fx-lb-prev'; prev.type = 'button'; prev.setAttribute('aria-label', '上一張'); prev.innerHTML = '&#8249;';
      next.className = 'fx-lb-next'; next.type = 'button'; next.setAttribute('aria-label', '下一張'); next.innerHTML = '&#8250;';
      cnt.className = 'fx-lb-count'; box.appendChild(prev); box.appendChild(next); box.appendChild(cnt);
      var sel = '.card-img-top, .rounded-circle, .img-fluid';
      function show() {
        var im = list[idx]; if (!im) return;
        img.src = im.currentSrc || im.src; img.alt = im.alt || '';
        cnt.textContent = idx + 1 + ' / ' + list.length;
        prev.style.display = next.style.display = list.length > 1 ? '' : 'none';
      }
      function go(n) { if (list.length < 2) return; idx = (idx + n + list.length) % list.length; show(); }
      d.addEventListener('click', function (e) {
        var im = e.target.closest ? e.target.closest(sel) : null; if (!im || im.tagName !== 'IMG') return;
        list = [].filter.call(d.querySelectorAll(sel), function (i) { return i.tagName === 'IMG' && !i.closest('.carousel, .navbar'); });
        idx = Math.max(0, list.indexOf(im)); show();
      });
      prev.addEventListener('click', function (e) { e.stopPropagation(); go(-1); });
      next.addEventListener('click', function (e) { e.stopPropagation(); go(1); });
      d.addEventListener('keydown', function (e) {
        if (!box.classList.contains('fx-open')) return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); go(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); go(1); }
      }, true);
      var x0 = null;
      box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); x0 = null; }, { passive: true });
    }

    /* 探索磚／時間軸 進場動畫 */
    var els = [].slice.call(d.querySelectorAll('.fx-tiles a, .fx-tl li, .fx-explore h2, .fx-timeline h2'));
    if (reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; var el = en.target; io.unobserve(el); el.classList.add('fx-in');
        var done = function () { el.style.transitionDelay = ''; el.classList.add('fx-done'); };
        el.addEventListener('transitionend', done, { once: true }); setTimeout(done, 1500);
      });
    }, { threshold: 0.12 });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 90 + 'ms'; el.classList.add('fx-reveal'); io.observe(el); });
  });
})();
