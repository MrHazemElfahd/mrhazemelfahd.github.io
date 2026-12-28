/* Lightbox for the booklet page previews on notes.html */
(function () {
  var lb = document.getElementById('lb');
  if (!lb) return;
  var im = lb.querySelector('img');

  function open(u, a) {
    im.src = u;
    im.alt = a || '';
    lb.classList.add('on');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lb.classList.remove('on');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(function () { im.removeAttribute('src'); }, 300);
  }

  document.querySelectorAll('.pv-shot').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      open(el.dataset.full, el.querySelector('img').alt);
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(el.dataset.full, el.querySelector('img').alt);
      }
    });
  });

  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
