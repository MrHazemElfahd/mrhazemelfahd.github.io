/* يخلي الهيدر ثابت فوق + ظل خفيف لما الصفحة تتحرك */
(function () {
  var wrap = document.querySelector('.site-head-sticky');
  if (!wrap) return;
  function measure() {
    document.documentElement.style.setProperty('--head-h', wrap.offsetHeight + 'px');
  }
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      wrap.classList.toggle('is-stuck', window.scrollY > 6);
      ticking = false;
    });
  }, { passive: true });
})();
