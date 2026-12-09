/* theme, mobile nav, scroll reveals. Everything else is CSS. */
(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var btn = d.querySelector('.thm');
  if (btn) {
    btn.setAttribute('aria-pressed', root.dataset.theme === 'dark' ? 'true' : 'false');
    btn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      btn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  var burger = d.querySelector('.burger'), hd = d.querySelector('.hd');
  if (burger && hd) {
    burger.addEventListener('click', function () {
      var open = hd.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.forEach.call(d.querySelectorAll('.nav a'), function (a) {
      a.addEventListener('click', function () {
        hd.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var zooms = [].slice.call(d.querySelectorAll('img.zoom'));
  if (zooms.length) {
    var lb = d.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<button class="lb-x" type="button" aria-label="Close">&times;</button><img alt="">';
    d.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var close = function () { lb.classList.remove('on'); d.body.style.overflow = ''; };
    zooms.forEach(function (im) {
      im.addEventListener('click', function () {
        var best = im.srcset ? im.srcset.split(',').map(function (x) { return x.trim().split(' ')[0]; }).pop() : null;
        lbImg.src = best || im.currentSrc || im.src;
        lbImg.alt = im.alt;
        lb.classList.add('on');
        d.body.style.overflow = 'hidden';
      });
    });
    lb.addEventListener('click', function (e) { if (e.target !== lbImg) close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  var items = [].slice.call(d.querySelectorAll('[data-reveal]'));
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  items.forEach(function (el) { io.observe(el); });
})();
