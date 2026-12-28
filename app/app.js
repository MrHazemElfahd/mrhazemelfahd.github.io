(function () {
  "use strict";
  var KEY = "elfahd.app.v1", DATA = null, view = document.getElementById("view");
  var toastEl = document.getElementById("toast"), toastT = null;
  var tab = "home", quiz = null;

  var AI = function (n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }
  function store() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function prog(id) { return store()[id] || null; }

  function lessons() {
    var out = [];
    DATA.units.forEach(function (u, ui) {
      u.lessons.forEach(function (l, li) { out.push({ u: ui, unit: u, l: l }); });
    });
    return out;
  }

  function render() {
    if (quiz) return renderQuiz();
    if (tab === "home") return renderHome();
    if (tab === "files") return renderFiles();
    return renderProgress();
  }

  /* ---------- home ---------- */
  function renderHome() {
    var all = lessons(), ready = all.filter(function (x) { return x.l.q && x.l.q.length; });
    var done = ready.filter(function (x) { var p = prog(x.l.id); return p && p.best / x.l.q.length >= 0.6; }).length;
    var pct = ready.length ? Math.round(done / ready.length * 100) : 0;
    var h = '<section class="hero"><h1>' + esc(DATA.grade.name) + " · " + esc(DATA.grade.subject) + "</h1>" +
      "<p>" + esc(DATA.grade.term) + " — اختبر نفسك في كل درس من المذكرة، والنتيجة بتتحفظ على جهازك.</p>" +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="row"><span>خلصت ' + AI(done) + " من " + AI(ready.length) + " دروس</span><span>" + AI(pct) + "٪</span></div></section>";

    DATA.units.forEach(function (u, ui) {
      h += '<div class="unit"><div class="unit-head"><span class="n">وحدة ' + AI(ui + 1) + "</span><h2>" + esc(u.title.replace(/^الوحدة [^:]+:\s*/, "")) + "</h2></div>";
      u.lessons.forEach(function (l, li) {
        var p = prog(l.id), n = (l.q || []).length;
        var cls = "lesson" + (n ? (p && p.best / n >= 0.6 ? " done" : "") : " soon");
        var meta = n ? (p ? "أفضل نتيجة " + AI(p.best) + " من " + AI(n) : AI(n) + " أسئلة · ابدأ الآن") : "الأسئلة بتتجهز";
        h += '<button class="' + cls + '" data-lesson="' + l.id + '">' +
          '<span class="ic">' + (p && n && p.best / n >= 0.6 ? "✓" : AI(li + 1)) + "</span>" +
          '<span class="tx"><b>' + esc(l.title) + "</b><small>" + meta + (l.pages ? " · ص " + esc(l.pages) : "") + "</small></span>" +
          '<span class="go">' + (n ? "‹" : "") + "</span></button>";
      });
      h += "</div>";
    });
    h += '<p class="hint" style="margin-top:16px">الأسئلة كلها من مذكرة مستر حازم الفهد نفسها — مش من برّه المنهج.</p>';
    view.innerHTML = h;
    Array.prototype.forEach.call(view.querySelectorAll("[data-lesson]"), function (b) {
      b.addEventListener("click", function () { startQuiz(b.getAttribute("data-lesson")); });
    });
    window.scrollTo(0, 0);
  }

  /* ---------- quiz ---------- */
  function findLesson(id) {
    var r = null;
    DATA.units.forEach(function (u) { u.lessons.forEach(function (l, li) { if (l.id === id) r = l; }); });
    return r;
  }
  function startQuiz(id) {
    var l = findLesson(id);
    if (!l) return;
    if (!l.q || !l.q.length) { toast("أسئلة الدرس ده لسه بتتجهز — قربت خلاص."); return; }
    quiz = { lesson: l, i: 0, picked: null, right: 0, answers: [] };
    render();
  }
  function renderQuiz() {
    var l = quiz.lesson, q = l.q[quiz.i], n = l.q.length;
    var h = '<div class="q-top"><button class="x" id="qClose" aria-label="رجوع">×</button>' +
      '<div class="ttl">' + esc(l.title) + '</div><span class="q-count">' + AI(quiz.i + 1) + " / " + AI(n) + "</span></div>" +
      '<div class="pbar"><i style="width:' + Math.round(quiz.i / n * 100) + '%"></i></div>' +
      '<div class="q">' + esc(q.q) + "</div><div class=\"opts\">";
    q.o.forEach(function (o, i) {
      var cls = "opt";
      if (quiz.picked !== null) {
        if (i === q.a) cls += " right";
        else if (i === quiz.picked) cls += " wrong";
      }
      h += '<button class="' + cls + '" data-opt="' + i + '"' + (quiz.picked !== null ? " disabled" : "") + ">" +
        '<span class="k">' + ["أ", "ب", "ج", "د"][i] + "</span><span>" + esc(o) + "</span></button>";
    });
    h += "</div>";
    if (quiz.picked !== null) {
      h += '<div class="why"><b>' + (quiz.picked === q.a ? "صح ✓" : "غلط") + "</b> — " + esc(q.w || ("الإجابة الصح: " + q.o[q.a])) + "</div>" +
        '<button class="next" id="qNext">' + (quiz.i === n - 1 ? "شوف نتيجتك" : "السؤال اللي بعده") + "</button>";
    }
    view.innerHTML = h;
    document.getElementById("qClose").addEventListener("click", function () { quiz = null; render(); });
    Array.prototype.forEach.call(view.querySelectorAll("[data-opt]"), function (b) {
      b.addEventListener("click", function () {
        if (quiz.picked !== null) return;
        quiz.picked = +b.getAttribute("data-opt");
        if (quiz.picked === q.a) quiz.right++;
        quiz.answers.push(quiz.picked);
        render();
      });
    });
    var nx = document.getElementById("qNext");
    if (nx) nx.addEventListener("click", function () {
      if (quiz.i === n - 1) return finish();
      quiz.i++; quiz.picked = null; render();
    });
    window.scrollTo(0, 0);
  }
  function finish() {
    var l = quiz.lesson, n = l.q.length, right = quiz.right, pct = Math.round(right / n * 100);
    var s = store(), prev = s[l.id] || { best: 0, tries: 0 };
    s[l.id] = { best: Math.max(prev.best || 0, right), total: n, tries: (prev.tries || 0) + 1, ts: Date.now() };
    save(s);
    var msg = pct === 100 ? "كامل العدد! ماشاء الله." : pct >= 80 ? "ممتاز — فاضل تفصيلة صغيرة." : pct >= 60 ? "كويس، بس راجع الدرس تاني." : "راجع الدرس من المذكرة وبعدين جرّب تاني.";
    view.innerHTML = '<div class="res"><div class="ring" style="--p:' + pct + '"><span>' + AI(pct) + "٪</span></div>" +
      "<h2>" + AI(right) + " من " + AI(n) + " صح</h2><p>" + msg + "</p>" +
      '<div class="btns"><button class="btn solid" id="again">جرّب تاني</button><button class="btn" id="back">رجوع للدروس</button></div></div>';
    document.getElementById("again").addEventListener("click", function () { startQuiz(l.id); });
    document.getElementById("back").addEventListener("click", function () { quiz = null; tab = "home"; setTab(); render(); });
    window.scrollTo(0, 0);
  }

  /* ---------- files ---------- */
  function renderFiles() {
    var h = '<h2 class="sect">ملفاتك للتحميل</h2><p class="hint">كل الملفات محمية: علامة مائية على كل صفحة، والطباعة شغالة من غير باسورد.</p>';
    DATA.files.forEach(function (f) {
      h += '<a class="fcard" href="' + esc(f.url) + '" target="_blank" rel="noopener">' +
        '<span class="ic">PDF</span><span class="tx"><b>' + esc(f.title) + (f.free ? '<span class="tagf">مجاني</span>' : "") +
        "</b><small>" + esc(f.meta) + "</small></span><span class=\"dl\">↓</span></a>";
    });
    h += '<p class="hint" style="margin-top:14px">الملفات الكبيرة بتفتح في تاب جديد — لو النت ضعيف استنى شوية لحد ما تنزّل.</p>';
    view.innerHTML = h; window.scrollTo(0, 0);
  }

  /* ---------- progress ---------- */
  function renderProgress() {
    var all = lessons(), ready = all.filter(function (x) { return x.l.q && x.l.q.length; });
    var answered = 0, totalQ = 0, done = 0;
    ready.forEach(function (x) {
      var p = prog(x.l.id); totalQ += x.l.q.length;
      if (p) { answered += p.best; if (p.best / x.l.q.length >= 0.6) done++; }
    });
    var h = '<h2 class="sect">تقدمك</h2><p class="hint">محفوظ على جهازك — يفتح زي ما هو حتى من غير نت.</p>';
    if (!ready.length) { h += '<div class="empty">لسه مفيش أسئلة.</div>'; }
    else {
      h += '<div class="hero" style="margin-bottom:14px"><h1>خلصت ' + AI(done) + " من " + AI(ready.length) + " دروس</h1>" +
        "<p>إجمالي إجاباتك الصح: " + AI(answered) + " من " + AI(totalQ) + "</p></div>";
      ready.forEach(function (x) {
        var p = prog(x.l.id), n = x.l.q.length, pct = p ? Math.round(p.best / n * 100) : 0;
        h += '<div class="prow"><span class="t">' + esc(x.l.title) + '<div class="mini"><i style="width:' + pct + '%"></i></div></span>' +
          '<span class="s">' + (p ? AI(p.best) + "/" + AI(n) : "—") + "<br><i>" + (p ? "أفضل نتيجة" : "لسه ما بدأتش") + "</i></span></div>";
      });
    }
    h += '<button class="ghost" id="reset">امسح تقدمي</button>';
    view.innerHTML = h; window.scrollTo(0, 0);
    document.getElementById("reset").addEventListener("click", function () {
      if (confirm("متأكد إنك عايز تمسح كل نتايجك؟")) { save({}); toast("اتمسح."); render(); }
    });
  }

  /* ---------- shell ---------- */
  function setTab() {
    Array.prototype.forEach.call(document.querySelectorAll(".tabs button"), function (b) {
      b.classList.toggle("on", b.getAttribute("data-tab") === tab);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll(".tabs button"), function (b) {
    b.addEventListener("click", function () { tab = b.getAttribute("data-tab"); quiz = null; setTab(); render(); });
  });

  var deferred = null, instBtn = document.getElementById("installBtn");
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferred = e; instBtn.hidden = false;
  });
  instBtn.addEventListener("click", function () {
    if (!deferred) return;
    deferred.prompt(); deferred = null; instBtn.hidden = true;
  });
  window.addEventListener("appinstalled", function () { instBtn.hidden = true; });

  fetch("data/prep1.json").then(function (r) { return r.json(); }).then(function (d) {
    DATA = d;
    document.getElementById("brandSub").textContent = d.grade.subject + " · " + (d.grade.short || d.grade.name);
    render();
  }).catch(function () {
    view.innerHTML = '<div class="empty">مش قادر أحمّل بيانات التطبيق. افتح الصفحة والنت شغال مرة واحدة، وبعدها هيشتغل من غير نت.</div>';
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
