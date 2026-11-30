// نشتري المكيفات المستعملة بالرياض - main.js

// Mobile menu
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('nav.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('visible'); });
  }
  // Fallback: never leave content hidden if the observer misses
  setTimeout(function () {
    els.forEach(function (el) { el.classList.add('visible'); });
  }, 900);

  // Counters
  var counters = document.querySelectorAll('.stat .num[data-count]');
  var counted = false;
  function runCounters() {
    if (counted) return;
    counters.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var start = 0, dur = 1600, t0 = null;
      function tick(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        el.textContent = Math.floor(start + (target - start) * p) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    counted = true;
  }
  var stats = document.querySelector('.stats');
  if (stats && counters.length && 'IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { runCounters(); io2.disconnect(); }
    }, { threshold: 0.3 });
    io2.observe(stats);
  } else if (counters.length) {
    runCounters();
  }
  setTimeout(runCounters, 1200);

  // WhatsApp contact form
  var form = document.getElementById('wa-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = form.querySelector('[name="name"]').value.trim();
      var phone = form.querySelector('[name="phone"]').value.trim();
      var type = form.querySelector('[name="type"]').value;
      var area = form.querySelector('[name="area"]').value.trim();
      var msg = form.querySelector('[name="message"]').value.trim();

      var text = 'السلام عليكم، أريد بيع مكيف مستعمل' + '\n' +
        'الاسم: ' + name + '\n' +
        'رقم الجوال: ' + phone + '\n' +
        'نوع المكيف / المعدة: ' + type + '\n' +
        'الحي: ' + area + '\n' +
        'تفاصيل إضافية: ' + msg;

      var url = 'https://wa.me/966560248677?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  }
});
