// Back-to-top button.
(function () {
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    var onScroll = function () { toTop.classList.toggle('is-visible', window.scrollY > 600); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

})();

// One-page feed: a tile opens over the grid. The address keeps #slug so a work can still be shared.
(function () {
  var dlg = document.querySelector('.post');
  if (!dlg) return;
  var body = dlg.querySelector('.post__body'), prev = dlg.querySelector('.post__nav--prev'), next = dlg.querySelector('.post__nav--next');
  var clicked = false;
  function show() {
    var slug = decodeURIComponent(location.hash.slice(1));
    var tpl = slug && Array.prototype.find.call(document.querySelectorAll('template[data-post]'), function (t) { return t.dataset.post === slug; });
    if (!tpl) { if (dlg.open) dlg.close(); body.textContent = ''; return; }
    body.replaceChildren(tpl.content.cloneNode(true));
    if (!dlg.open) dlg.showModal();
    // Google Analytics (when on): which works get opened
    if (window.gtag) gtag('event', 'open_work', { work: slug });
    var s = body.querySelector('.post__slides'), n = s.children.length, count = body.querySelector('.post__count');
    var update = function () {
      var i = Math.round(s.scrollLeft / s.clientWidth);
      count.textContent = n > 1 ? (i + 1) + ' / ' + n : '';
      prev.hidden = i <= 0; next.hidden = i >= n - 1;
    };
    s.addEventListener('scroll', update, { passive: true });
    update(); s.focus({ preventScroll: true });
  }
  function close() {
    if (clicked) { clicked = false; history.back(); }
    else { history.replaceState(null, '', location.pathname + location.search); show(); }
  }
  function step(d) { var s = body.querySelector('.post__slides'); if (s) s.scrollBy({ left: d * s.clientWidth, behavior: 'smooth' }); }
  document.querySelectorAll('.tile').forEach(function (t) { t.addEventListener('click', function () { clicked = true; }); });
  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });
  dlg.querySelector('.post__close').addEventListener('click', close);
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  window.addEventListener('hashchange', show);
  show();
})();

// More works: the archive below the grid opens on demand, and the button then goes away.
(function () {
  var btn = document.querySelector('.more'), box = document.getElementById('more');
  if (!btn || !box) return;
  btn.addEventListener('click', function () {
    box.hidden = false; btn.setAttribute('aria-expanded', 'true'); btn.hidden = true;
  });
})();

// Contact: mailto link built here (keeps the address out of the HTML); a click also copies the address.
(function () {
  document.querySelectorAll('.mail').forEach(function (a) {
    var addr = a.dataset.u + '@' + a.dataset.d;
    a.href = 'mailto:' + addr + '?subject=' + encodeURIComponent('お問い合わせ（ichinoseyuta.com）');
    a.addEventListener('click', function () {
      if (window.gtag) gtag('event', 'contact_click');
      var done = a.nextElementSibling;
      if (navigator.clipboard) navigator.clipboard.writeText(addr).then(function () {
        if (!done) return;
        done.textContent = 'Address copied / アドレスをコピーしました';
        setTimeout(function () { done.textContent = ''; }, 3000);
      }, function () {});
    });
  });
})();
