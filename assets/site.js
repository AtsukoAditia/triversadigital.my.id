/* Triversa Digital — Lightweight vanilla JS (non-blocking, progressive enhancement) */
(function () {
  var WA_NUMBER = '6281322163148';

  /* Jakarta live clock */
  function updateClock() {
    try {
      var now = new Date().toLocaleTimeString('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit'
      }).replace(':', '.');
      var navClock = document.getElementById('clock');
      var footClock = document.getElementById('clock2');
      if (navClock) navClock.textContent = 'JKT ' + now;
      if (footClock) footClock.textContent = 'Waktu Jakarta: ' + now + ' WIB';
    } catch (e) {
      /* ignore */
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* Copyright year */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Scroll progress bar via GPU scaleX */
  var progressEl = document.getElementById('progress');
  if (progressEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressEl.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        ticking = false;
      });
    }, { passive: true });
  }

  /* Mobile menu drawer */
  var toggle = document.getElementById('navToggle');
  var drawer = document.getElementById('navDrawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Tutup' : 'Menu';
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Menu';
      });
    });
  }

  /* WhatsApp brief form builder */
  var form = document.getElementById('waBriefForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nama = (form.querySelector('[name="nama"]')?.value || '').trim();
      var layanan = (form.querySelector('[name="layanan"]')?.value || 'Layanan Digital').trim();
      var pesan = (form.querySelector('[name="pesan"]')?.value || '').trim();

      var lines = ['Halo Triversa Digital,'];
      if (nama) lines.push('Saya ' + nama + '.');
      lines.push('Saya ingin konsultasi mengenai: ' + layanan + '.');
      if (pesan) lines.push('Catatan kebutuhan: ' + pesan);

      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
