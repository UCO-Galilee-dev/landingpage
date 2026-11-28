/* ============ تعديل الفعاليات هنا / EDIT EVENTS HERE ============
   One block per event. To add an event, copy a block and change it.
   To remove one, delete its block (past events hide themselves).
     date     'YYYY-MM-DD'
     time     free text, e.g. '19:30'
     register true  = shows a Register button
              false = info only ("stay in the loop")
     form     Google Form link. Leave '' and the button opens an
              Instagram chat with a ready message instead.
   =============================================================== */
var EVENTS = [
  { title: 'القدّاس', date: '2026-12-07', time: '[الوقت]', place: '[المكان]',
    desc: 'انضمّوا إلينا في القدّاس. الجميع مرحَّب بهم — لا حاجة للتسجيل.',
    register: false, form: '' },
  { title: 'يوم أعمال الرحمة', date: '2026-12-19', time: '[الوقت]', place: '[المكان]',
    desc: 'يوم نحوّل فيه الإيمان إلى عمل، ونخدم من حولنا.',
    register: true, form: '' },
  { title: 'حفلة عيد الميلاد', date: '2026-12-29', time: '[الوقت]', place: 'التخنيون · [القاعة]',
    desc: 'نحتفل بالميلاد وببداية السنة الجديدة معًا مع الجماعة كلها.',
    register: true, form: '' }
];

/* ---------- Do not edit below this line ---------- */
(function () {
  var CHAT = 'https://ig.me/m/ucogalilee';
  var days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var months = ['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
  var root = document.getElementById('events-root');
  if (!root) return;
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var list = EVENTS.map(function (e) {
    var p = e.date.split('-').map(Number);
    return { e: e, dt: new Date(p[0], p[1] - 1, p[2]) };
  }).filter(function (x) { return x.dt >= today; })
    .sort(function (a, b) { return a.dt - b.dt; });

  if (!list.length) {
    root.innerHTML = '<p style="color:#4d493f;font-size:17px">لا توجد فعاليات مجدولة حاليًا — تابعونا على إنستغرام لمعرفة الجديد.</p>';
    return;
  }
  var html = '';
  if (list.length > 3) {
    html += '<div class="ev-arrows">' +
      '<button type="button" class="ev-arrow" id="ev-prev" aria-label="الفعاليات السابقة"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"></polyline></svg></button>' +
      '<button type="button" class="ev-arrow" id="ev-next" aria-label="الفعاليات التالية"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 6 9 12 15 18"></polyline></svg></button></div>';
  }
  html += '<div class="ev-scroll" id="ev-scroll" tabindex="0" role="region" aria-label="الفعاليات القادمة">';
  list.forEach(function (x, i) {
    var e = x.e;
    var dateText = days[x.dt.getDay()] + ' ' + x.dt.getDate() + ' ' + months[x.dt.getMonth()];
    var message = 'أريد التسجيل في فعالية «' + e.title + '» — ' + dateText + '، ' + e.time + '، ' + e.place + '. اسمي: ';
    var action;
    if (!e.register) {
      action = '<a class="pill outline" href="#join">ابقَ على اطّلاع</a>';
    } else if (e.form) {
      action = '<a class="pill primary" href="' + esc(e.form) + '" target="_blank" rel="noopener">سجّل</a>';
    } else {
      action = '<div class="ev-steps">' +
        '<p class="ev-steps-label">التسجيل بخطوتين:</p>' +
        '<button type="button" class="ev-step s1 ev-copy" data-msg="' + esc(message) + '">' +
          '<span class="ev-num">١</span><span class="ev-step-t">انسخ الرسالة</span></button>' +
        '<a class="ev-step s2 ev-chat" data-msg="' + esc(message) + '" href="' + CHAT + '" target="_blank" rel="noopener">' +
          '<span class="ev-num">٢</span><span class="ev-step-t">افتح المحادثة والصق</span></a>' +
        '<p class="ev-status" role="status" aria-live="polite"></p>' +
        '<p class="ev-note">الرسالة الجاهزة: «' + esc(message) + '»</p></div>';
    }
    html += '<div class="ev-card"><div class="ev-title">' + esc(e.title) + '</div>' +
      '<div class="ev-time">' + esc(dateText + ' · ' + e.time) + '</div>' +
      '<div class="ev-place">' + esc(e.place) + '</div>' +
      '<p style="margin:12px 0 16px;color:#4d493f;font-size:15px;line-height:1.8">' + esc(e.desc) + '</p>' + action + '</div>';
  });
  html += '</div>';
  root.innerHTML = html;

  function copyText(t, done) {
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand('copy'); document.body.removeChild(ta); done(ok);
      } catch (err) { done(false); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(function () { done(true); }, fallback);
    } else { fallback(); }
  }
  Array.prototype.forEach.call(root.querySelectorAll('.ev-chat, .ev-copy'), function (el) {
    el.addEventListener('click', function () {
      var card = el.closest('.ev-card');
      var status = card.querySelector('.ev-status');
      var label = card.querySelector('.ev-step.s1 .ev-step-t');
      copyText(el.getAttribute('data-msg'), function (ok) {
        if (ok) {
          card.classList.add('copied');
          label.textContent = 'تم نسخ الرسالة';
          status.className = 'ev-status ok';
          status.textContent = 'الخطوة ٢: افتح المحادثة والصق الرسالة وأرسلها.';
        } else {
          status.className = 'ev-status err';
          status.textContent = 'تعذّر النسخ — انسخ الرسالة المكتوبة أدناه يدويًا.';
        }
      });
    });
  });
  var sc = document.getElementById('ev-scroll');
  function go(dir) { return function () { sc.scrollBy({ left: dir * 320, behavior: 'smooth' }); }; }
  var prev = document.getElementById('ev-prev'), next = document.getElementById('ev-next');
  if (prev) prev.addEventListener('click', go(1));
  if (next) next.addEventListener('click', go(-1));
})();
