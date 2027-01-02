/* «آخر التحديثات» — بيتجمع لوحده من أخبار الموقع وخريطة الموقع، مش مكتوب بإيد */
(function () {
  var listEl = document.getElementById('updList');
  if (!listEl) return;

  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function arNum(n) {
    return String(n).split('').map(function (c) { return AR[+c] !== undefined ? AR[+c] : c; }).join('');
  }
  function arDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    return arNum(+m[3]) + ' ' + MONTHS[+m[2] - 1] + ' ' + arNum(m[1]);
  }

  var LABELS = {
    '/': 'الصفحة الرئيسية',
    '/notes.html': 'صفحة المذكرات والملفات',
    '/exams.html': 'صفحة مواعيد الامتحانات',
    '/atlas.html': 'صفحة أطلس الخرائط',
    '/apps.html': 'صفحة التطبيقات',
    '/contact.html': 'صفحة التواصل',
    '/news.html': 'صفحة الأخبار',
    '/game.html': 'لعبة الذاكرة',
    '/quiz.html': 'اختبر نفسك',
    '/about.html': 'صفحة عن الموقع',
    '/app/': 'تطبيق الفهد'
  };

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function render(items) {
    items.sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0); });
    var seen = {}, out = [];
    items.forEach(function (it) {
      var k = it.kind + '|' + it.text;
      if (seen[k]) return;
      seen[k] = 1;
      out.push(it);
    });
    out = out.slice(0, 3);
    if (!out.length) {
      listEl.innerHTML = '<li class="upd-item upd-wait">التحديثات هتظهر هنا أول ما ينزل جديد.</li>';
      return;
    }
    listEl.innerHTML = out.map(function (it) {
      return '<li class="upd-item"><a href="' + esc(it.href) + '">' +
        '<span class="upd-kind">' + esc(it.kind) + '</span>' +
        '<b class="upd-text">' + esc(it.text) + '</b>' +
        '<time class="upd-date" datetime="' + esc(it.date) + '">' + arDate(it.date) + '</time>' +
        '</a></li>';
    }).join('');
  }

  var items = [];

  var news = fetch('news.html', { credentials: 'same-origin' })
    .then(function (r) { return r.text(); })
    .then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var arts = doc.querySelectorAll('article.news-item');
      for (var i = 0; i < arts.length && i < 5; i++) {
        var t = arts[i].querySelector('time[datetime]');
        var h = arts[i].querySelector('h3');
        if (!t || !h) continue;
        items.push({ date: t.getAttribute('datetime'), kind: 'خبر جديد', text: h.textContent.trim(), href: 'news.html' });
      }
    })
    .catch(function () {});

  var pages = fetch('sitemap.xml', { credentials: 'same-origin' })
    .then(function (r) { return r.text(); })
    .then(function (xml) {
      var doc = new DOMParser().parseFromString(xml, 'text/xml');
      var urls = doc.querySelectorAll('url');
      for (var i = 0; i < urls.length; i++) {
        var loc = urls[i].querySelector('loc');
        var lm = urls[i].querySelector('lastmod');
        if (!loc || !lm) continue;
        var path = loc.textContent.trim().replace('https://mrhazemelfahd.github.io', '') || '/';
        var label = LABELS[path];
        if (!label) continue;
        items.push({ date: lm.textContent.trim().slice(0, 10), kind: 'تحديث صفحة', text: label, href: path, page: true });
      }
    })
    .catch(function () {});

  Promise.all([news, pages]).then(function () {
    var newsDates = {};
    items.forEach(function (it) { if (!it.page) newsDates[it.date] = 1; });
    render(items.filter(function (it) {
      if (it.page && it.href === 'news.html' && newsDates[it.date]) return false;
      return true;
    }));
  });
})();
