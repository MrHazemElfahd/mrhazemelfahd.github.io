/* عدّاد منصة الفهد — تتبّع نقرات التحميل، بدون كوكيز وبدون أي حاجة ظاهرة للزائر */
(function () {
  'use strict';
  function send(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch (e) {}
  }
  function fileName(href) {
    try {
      var u = new URL(href, location.href);
      var parts = u.pathname.split('/');
      return decodeURIComponent(parts[parts.length - 1] || u.hostname);
    } catch (e) { return ''; }
  }
  function hostOf(href) { try { return new URL(href, location.href).hostname; } catch (e) { return ''; } }
  function onClick(ev) {
    var el = ev.target;
    while (el && el.tagName !== 'A') el = el.parentElement;
    if (!el) return;
    var href = el.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return;
    var isFile = /\.(pdf|docx?|pptx?|xlsx?|zip|png|jpe?g)(\?|#|$)/i.test(href);
    if (!el.hasAttribute('download') && !isFile) return;
    send('file_download', {
      file_name: fileName(href),
      link_url: el.href,
      link_domain: hostOf(href),
      page_path: location.pathname
    });
  }
  document.addEventListener('click', onClick, true);
})();
