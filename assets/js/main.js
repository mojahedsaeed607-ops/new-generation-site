(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  // ---- Mobile menu ----
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  }
  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // ---- Reveal on scroll ----
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Counter in hero ----
  var counter = document.querySelector('[data-count]');
  if (counter && 'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var target = parseInt(counter.getAttribute('data-count'), 10);
    var co = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      co.disconnect();
      var start = null, dur = 1400;
      function tick(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        counter.textContent = '+' + Math.round(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    co.observe(counter);
  }

  // ---- Contact form -> WhatsApp ----
  var form = document.getElementById('contactForm');
  var err = document.getElementById('formErr');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var name = f.name.value.trim();
      var msg = f.msg.value.trim();
      if (!name || !msg) { err.hidden = false; return; }
      err.hidden = true;
      var lines = [
        'السلام عليكم، أرغب في الاستفسار عن خدمات الجيل الجديد للاستشارات الهندسية.',
        '',
        'الاسم: ' + name,
        f.phone.value.trim() ? 'الجوال: ' + f.phone.value.trim() : null,
        'نوع الخدمة: ' + f.service.value,
        'التفاصيل: ' + msg
      ].filter(function (l) { return l !== null; });
      var url = 'https://wa.me/966560614499?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });
  }

  // ---- Year ----
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
