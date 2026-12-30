/* effects.js —— 新增的互動功能（不影響原有 Bootstrap 程式） */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ready(f) { d.readyState !== 'loading' ? f() : d.addEventListener('DOMContentLoaded', f); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  ready(function () {
    /* 閱讀進度條 */
    var bar = d.createElement('div'); bar.id = 'fxProgress'; d.body.appendChild(bar);

    /* 右下角工具列：字級切換、回到頂端 */
    var tools = d.createElement('div'); tools.id = 'fxTools';
    var fontBtn = d.createElement('button'); fontBtn.type = 'button'; fontBtn.title = '切換文字大小'; fontBtn.setAttribute('aria-label', '切換文字大小'); fontBtn.textContent = 'A+';
    var topBtn = d.createElement('button'); topBtn.type = 'button'; topBtn.id = 'fxTop'; topBtn.title = '回到頂端'; topBtn.setAttribute('aria-label', '回到頂端'); topBtn.textContent = '↑';
    tools.appendChild(fontBtn); tools.appendChild(topBtn); d.body.appendChild(tools);

    var sizes = [100, 112, 125], labels = ['A+', 'A++', 'A'], lv = parseInt(store('fxFont'), 10) || 0;
    function applyFont() { d.documentElement.style.fontSize = sizes[lv] + '%'; fontBtn.textContent = labels[lv]; }
    applyFont();
    fontBtn.addEventListener('click', function () { lv = (lv + 1) % sizes.length; store('fxFont', lv); applyFont(); });
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

    /* 捲動：進度條、導覽列陰影、回頂端按鈕 */
    var nav = d.querySelector('.navbar');
    function onScroll() {
      var st = window.pageYOffset || d.documentElement.scrollTop;
      var max = d.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(100, st / max * 100) : 0) + '%';
      if (nav) nav.classList.toggle('fx-scrolled', st > 10);
      topBtn.classList.toggle('fx-show', st > 300);
    }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    /* 圖片延遲載入（輪播圖與 logo 除外） */
    [].forEach.call(d.querySelectorAll('img'), function (im) {
      if (!im.closest('.carousel') && !im.closest('.navbar')) im.setAttribute('loading', 'lazy');
    });

    /* 圖片放大檢視 */
    var box = d.createElement('div'); box.id = 'fxLightbox';
    box.innerHTML = '<span aria-hidden="true">&times;</span><img alt="">'; d.body.appendChild(box);
    var boxImg = box.querySelector('img');
    function closeBox() { box.classList.remove('fx-open'); }
    box.addEventListener('click', closeBox);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeBox(); });
    d.addEventListener('click', function (e) {
      var im = e.target.closest ? e.target.closest('.card-img-top, .rounded-circle, .img-fluid') : null;
      if (!im || im.tagName !== 'IMG') return;
      boxImg.src = im.currentSrc || im.src; boxImg.alt = im.alt || '';
      box.classList.add('fx-open');
    });

    /* 捲動顯示動畫 */
    var targets = [].slice.call(d.querySelectorAll(
      '.container-fluid .row > [class*="col-"], .accordion-item, .container-fluid h1'));
    [].forEach.call(d.querySelectorAll('.container-fluid .row'), function (r) {
      if (r.querySelector(':scope > .col-xxl-2')) targets.push(r);
    });
    if (reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; io.unobserve(el);
        el.classList.add('fx-in');
        var done = function () { el.style.transitionDelay = ''; el.classList.add('fx-done'); };
        el.addEventListener('transitionend', done, { once: true });
        setTimeout(done, 1500);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) {
      if (el.closest('.navbar') || el.closest('footer')) return;
      var sibs = el.parentNode ? [].slice.call(el.parentNode.children) : [el];
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 90 + 'ms';
      el.classList.add('fx-reveal'); io.observe(el);
    });
  });
})();
