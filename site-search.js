/* بحث الموقع المشترك — نفس البحث بتاع الصفحة الرئيسية */
(function(){
  "use strict";

  /* العد التنازلي: امتحان دراسات الشهادة الإعدادية، الأحد ١٧ يناير ٢٠٢٧، ٩ صباحًا بتوقيت القاهرة */
  var target = new Date("2027-01-17T09:00:00+02:00").getTime();
  var el = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    mins: document.getElementById("cd-mins"),
    secs: document.getElementById("cd-secs")
  };
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function tick(){
    var diff = target - Date.now();
    if (diff <= 0){
      el.days.textContent = "٠"; el.hours.textContent = "٠٠";
      el.mins.textContent = "٠٠"; el.secs.textContent = "٠٠";
      return;
    }
    var s = Math.floor(diff / 1000);
    el.days.textContent = Math.floor(s / 86400);
    el.hours.textContent = pad(Math.floor(s % 86400 / 3600));
    el.mins.textContent = pad(Math.floor(s % 3600 / 60));
    el.secs.textContent = pad(s % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* بيانات سؤال اليوم للصفوف الستة */
  var grades = [
    { name:"أولى إعدادي", subject:"دراسات اجتماعية",
      q:"مصر تقع في قارتين… إيه هما؟",
      options:["أفريقيا وأوروبا","أفريقيا وآسيا","آسيا وأوروبا","أفريقيا وأمريكا الشمالية"],
      answer:1,
      explain:"مصر معظمها في أفريقيا، وشبه جزيرة سيناء في آسيا، عشان كده بنقول إنها دولة عابرة للقارات." },
    { name:"ثانية إعدادي", subject:"دراسات اجتماعية",
      q:"إيه أكبر دولة عربية من حيث المساحة؟",
      options:["السعودية","ليبيا","الجزائر","مصر"],
      answer:2,
      explain:"الجزائر هي أكبر دولة عربية وأفريقية من حيث المساحة." },
    { name:"ثالثة إعدادي", subject:"دراسات اجتماعية",
      q:"ثورة ١٩١٩ قامت بعد نفي سعد زغلول ورفاقه إلى…؟",
      options:["جزيرة مالطا","جزيرة سيشل","إنجلترا","فرنسا"],
      answer:0,
      explain:"نفي سعد زغلول ورفاقه إلى مالطا في مارس ١٩١٩ كان الشرارة اللي ولّعت ثورة ١٩١٩. (النفي لسيشل كان سنة ١٩٢١.)" },
    { name:"أولى ثانوي", subject:"تاريخ",
      q:"مين الملك اللي وحّد قطري مصر (الشمال والجنوب) حوالي سنة ٣٢٠٠ ق.م؟",
      options:["خوفو","تحتمس الثالث","الملك مينا (نارمر)","رمسيس الثاني"],
      answer:2,
      explain:"الملك مينا، المعروف بنارمر، وحّد مملكتي الشمال والجنوب وأسس الأسرة الأولى." },
    { name:"ثانية ثانوي", subject:"تاريخ",
      q:"قامت الدولة العباسية سنة…؟",
      options:["٤١ هـ","١٣٢ هـ","٢٥٤ هـ","٦٥٦ هـ"],
      answer:1,
      explain:"قامت الدولة العباسية سنة ١٣٢ هـ (٧٥٠ م) بعد سقوط الدولة الأموية، وأول خلفائها أبو العباس السفاح." },
    { name:"ثالثة ثانوي", subject:"تاريخ",
      q:"افتُتحت قناة السويس للملاحة العالمية سنة…؟",
      options:["١٨٥٩","١٨٦٩","١٨٨٢","١٩٥٦"],
      answer:1,
      explain:"بدأ حفر القناة سنة ١٨٥٩ في عهد سعيد، وافتُتحت سنة ١٨٦٩ في عهد الخديوي إسماعيل. أما ١٩٥٦ فهي سنة التأميم." }
  ];

  var letters = ["أ","ب","ج","د"];
  var chipsBox = document.getElementById("quiz-chips");
  var qGrade = document.getElementById("quiz-grade");
  var qText = document.getElementById("quiz-q");
  var qOptions = document.getElementById("quiz-options");
  var qFeedback = document.getElementById("quiz-feedback");

  grades.forEach(function(g, i){
    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = g.name;
    chip.setAttribute("aria-pressed", i === 2 ? "true" : "false");
    chip.addEventListener("click", function(){ showQuestion(i); });
    chipsBox.appendChild(chip);
  });

  function goToQuestion(i){
    showQuestion(i);
    document.getElementById("quiz").scrollIntoView({ behavior:"smooth", block:"start" });
  }

  var gradeCards = document.querySelectorAll(".grade-card[data-grade]");
  gradeCards.forEach(function(card){
    card.addEventListener("click", function(){
      goToQuestion(parseInt(card.getAttribute("data-grade"), 10));
    });
  });

  function showQuestion(i){
    var g = grades[i];
    var chips = chipsBox.children;
    for (var c = 0; c < chips.length; c++){
      chips[c].setAttribute("aria-pressed", c === i ? "true" : "false");
    }
    qGrade.textContent = "سؤال اليوم — " + g.name + " · " + g.subject;
    qText.textContent = g.q;
    qFeedback.className = "quiz-feedback";
    qFeedback.textContent = "";
    qOptions.innerHTML = "";

    g.options.forEach(function(opt, oi){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.innerHTML = '<span class="letter" aria-hidden="true">' + letters[oi] + '</span><span></span>';
      b.children[1].textContent = opt;
      b.addEventListener("click", function(){
        var all = qOptions.children;
        for (var k = 0; k < all.length; k++){ all[k].disabled = true; }
        all[g.answer].classList.add("correct");
        if (oi === g.answer){
          qFeedback.className = "quiz-feedback show ok";
          qFeedback.textContent = "صح يا بطل! " + g.explain;
        } else {
          b.classList.add("wrong");
          qFeedback.className = "quiz-feedback show no";
          qFeedback.textContent = "مش دي الإجابة الصح، والإجابة الصح متعلم عليها بالأخضر. " + g.explain + " الغلطة دي مكانها بنك غلطاتك عشان ما تتكررش.";
        }
      });
      qOptions.appendChild(b);
    });
  }

  showQuestion(2); /* ثالثة إعدادي افتراضيًا في موسم الامتحانات */

  /* فلتر الصفوف + أسهم السلايدر */
  var slider = document.getElementById("grades-slider");
  var filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      filterBtns.forEach(function(b){ b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      var f = btn.getAttribute("data-filter");
      gradeCards.forEach(function(card){
        card.hidden = !(f === "all" || card.getAttribute("data-stage") === f);
      });
      slider.scrollTo({ left: 0, behavior: "smooth" });
    });
  });

  function slide(dir){
    var card = slider.querySelector(".grade-card:not([hidden])");
    var step = card ? card.offsetWidth + 18 : 340;
    /* في RTL التقدم لليسار بقيم سالبة */
    slider.scrollBy({ left: dir * step, behavior: "smooth" });
  }
  document.getElementById("slider-next").addEventListener("click", function(){ slide(-1); });
  document.getElementById("slider-prev").addEventListener("click", function(){ slide(1); });

  /* بحث الموقع */
  var index = [
    { label:"أخبار منصة الفهد", hint:"قسم", target:"#news" },
    { label:"اختار صفك", hint:"الصفوف الستة", target:"#grades" },
    { label:"إزاي هتذاكر مع الفهد؟", hint:"خطوات المذاكرة", target:"#how" },
    { label:"المراجعات النهائية وزتونة الفهد", hint:"تحميل", target:"#reviews" },
    { label:"العد التنازلي للامتحانات", hint:"المواعيد", target:"#countdown" },
    { label:"سؤال اليوم", hint:"اختبر نفسك", target:"#quiz" },
    { label:"رسالة لولي الأمر", hint:"قسم", target:"#parent-h" },
    { label:"أسئلة بتتكرر", hint:"إجابات سريعة", target:"#faq" },
    { label:"المذكرات والمراجعات", hint:"تحميل", target:"notes.html" },
    { label:"جداول الامتحانات", hint:"المواعيد", target:"exams.html" },
    { label:"أطلس الفهد للخرائط", hint:"خرائط", target:"atlas.html" },
    { label:"لعبة الذاكرة", hint:"تدريب", target:"game.html" },
    { label:"اختبر نفسك", hint:"أسئلة على المنهج", target:"quiz.html" },
    { label:"بكالوريا — التاريخ", hint:"مذكرة من كتاب الوزارة", target:"baccalaureate.html" },
    { label:"تطبيق منصة الفهد", hint:"المنصة", target:"apps.html" },
    { label:"من هو مستر حازم الفهد؟", hint:"تعريف", target:"about.html" }
  ];
  grades.forEach(function(g, i){
    index.push({ label:g.name + " — " + g.subject, hint:"سؤال اليوم", grade:i });
  });

  var searchInput = document.getElementById("site-search");
  var searchResults = document.getElementById("search-results");

  function renderResults(query){
    var q = query.trim();
    searchResults.innerHTML = "";
    if (!q){ searchResults.classList.remove("open"); return; }
    var matches = index.filter(function(item){ return item.label.indexOf(q) !== -1; });
    if (!matches.length){
      var empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "مفيش نتائج لـ«" + q + "»… جرّب اسم صفك أو «مراجعات»";
      searchResults.appendChild(empty);
    } else {
      matches.slice(0, 8).forEach(function(item){
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("role", "option");
        var name = document.createElement("span");
        name.textContent = item.label;
        name.style.color = "inherit";
        name.style.fontSize = "16px";
        var hint = document.createElement("span");
        hint.textContent = item.hint;
        b.appendChild(name);
        b.appendChild(hint);
        b.addEventListener("click", function(){
          searchResults.classList.remove("open");
          searchInput.value = "";
          if (typeof item.grade === "number"){
            goToQuestion(item.grade);
          } else {
            if (item.target.charAt(0) === "#"){
              var dest = document.querySelector(item.target);
              if (dest) dest.scrollIntoView({ behavior:"smooth", block:"start" });
            } else {
              window.location.href = item.target;
            }
          }
        });
        searchResults.appendChild(b);
      });
    }
    searchResults.classList.add("open");
  }

  searchInput.addEventListener("input", function(){ renderResults(searchInput.value); });
  searchInput.addEventListener("focus", function(){ renderResults(searchInput.value); });
  document.addEventListener("click", function(e){
    if (!e.target.closest(".search")) searchResults.classList.remove("open");
  });
  searchInput.addEventListener("keydown", function(e){
    if (e.key === "Escape"){
      searchResults.classList.remove("open");
      searchInput.blur();
    }
  });

  /* زر التواصل ما يغطيش زرار «ابدأ رحلتك مع الفهد» */
  var floatBtn = document.querySelector(".float-contact");
  var ctaTargets = document.querySelectorAll(".hero-cta, .cta .btn");
  if (floatBtn && "IntersectionObserver" in window && ctaTargets.length){
    var visible = new Set();
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target);
      });
      floatBtn.classList.toggle("float-hidden", visible.size > 0);
    }, { threshold: 0.35 });
    ctaTargets.forEach(function(t){ io.observe(t); });
  }
})();
