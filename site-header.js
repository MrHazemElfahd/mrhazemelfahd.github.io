/* بحث الموقع المشترك في الشريط العلوي */
(function(){
  "use strict";
  var input = document.getElementById("fh-search-input");
  var box = document.getElementById("fh-results");
  if (!input || !box) return;

  var here = location.pathname.split("/").pop() || "index.html";
  if (here === "") here = "index.html";

  var index = [
    { label:"الرئيسية", hint:"الصفحة الرئيسية", target:"index.html" },
    { label:"اختار صفك", hint:"الصفوف الستة", target:"index.html#grades" },
    { label:"المراجعات النهائية وزتونة الفهد", hint:"تحميل", target:"index.html#reviews" },
    { label:"سؤال اليوم", hint:"اختبر نفسك", target:"index.html#quiz" },
    { label:"العد التنازلي للامتحانات", hint:"المواعيد", target:"index.html#countdown" },
    { label:"أسئلة بتتكرر", hint:"إجابات سريعة", target:"index.html#faq" },
    { label:"المذكرات والملفات", hint:"تحميل PDF", target:"notes.html" },
    { label:"مذكرات أولى إعدادي", hint:"ملفات", target:"notes.html#prep1" },
    { label:"مذكرات ثانية إعدادي", hint:"ملفات", target:"notes.html#prep2" },
    { label:"مذكرات ثالثة إعدادي", hint:"ملفات", target:"notes.html#prep3" },
    { label:"مذكرات أولى ثانوي", hint:"ملفات", target:"notes.html#sec1" },
    { label:"مذكرات ثانية ثانوي", hint:"ملفات", target:"notes.html#sec2" },
    { label:"مذكرات ثالثة ثانوي", hint:"ملفات", target:"notes.html#sec3" },
    { label:"مواعيد الامتحانات", hint:"الجداول", target:"exams.html" },
    { label:"أطلس الفهد للخرائط", hint:"خرائط", target:"atlas.html" },
    { label:"الأخبار", hint:"آخر الأخبار", target:"news.html" },
    { label:"الفيديوهات", hint:"قصص تاريخية", target:"videos.html" },
    { label:"لعبة الذاكرة", hint:"تدريب", target:"game.html" },
    { label:"اختبر نفسك", hint:"أسئلة على المنهج", target:"quiz.html" },
    { label:"التطبيقات", hint:"منصة الفهد", target:"apps.html" },
    { label:"تواصل", hint:"كلم المستر", target:"contact.html" },
    { label:"عن الموقع", hint:"تعريف", target:"about.html" }
  ];

  function norm(s){
    return (s || "")
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/\s+/g, " ")
      .trim();
  }

  function render(q){
    var query = norm(q);
    box.innerHTML = "";
    if (!query){ box.classList.remove("open"); return; }
    var matches = index.filter(function(item){
      return norm(item.label).indexOf(query) !== -1 || norm(item.hint).indexOf(query) !== -1;
    });
    if (!matches.length){
      var empty = document.createElement("div");
      empty.className = "fh-empty";
      empty.textContent = "مفيش نتائج لـ«" + q.trim() + "» — جرّب «مراجعات» أو اسم صفك";
      box.appendChild(empty);
    } else {
      matches.slice(0, 8).forEach(function(item){
        var a = document.createElement("a");
        a.href = item.target;
        a.setAttribute("role", "option");
        var name = document.createElement("b");
        name.textContent = item.label;
        name.style.fontWeight = "800";
        var hint = document.createElement("span");
        hint.textContent = item.hint;
        a.appendChild(name);
        a.appendChild(hint);
        a.addEventListener("click", function(){ box.classList.remove("open"); input.value = ""; });
        box.appendChild(a);
      });
    }
    box.classList.add("open");
  }

  input.addEventListener("input", function(){ render(input.value); });
  input.addEventListener("focus", function(){ render(input.value); });
  input.addEventListener("keydown", function(e){
    if (e.key === "Escape"){ box.classList.remove("open"); input.blur(); }
    if (e.key === "Enter"){
      var first = box.querySelector("a");
      if (first){ e.preventDefault(); window.location.href = first.href; }
    }
  });
  document.addEventListener("click", function(e){
    if (!e.target.closest(".fh-search")) box.classList.remove("open");
  });
})();
