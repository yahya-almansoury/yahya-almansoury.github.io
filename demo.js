/* حدود النسخة التجريبية: بانر ثابت + تنبيه عند التسجيل + قفل رفع الملفات + وسم «تجريبي» على الطلبات */
(function () {
  var BANNER = 'نسخة تجريبية: ممنوع إدخال بيانات مرضى حقيقية أو تقارير أو أشعة حقيقية. البيانات هنا للاختبار فقط.';
  var SIGNUP = 'نسخة تجريبية — استخدم بيانات وهمية بس. ممنوع كتابة اسم مريض حقيقي أو رفع تقرير حقيقي.';
  var UPLOAD = 'رفع الملفات مقفول في النسخة التجريبية لحد ما التخزين الخاص يتأمّن — ممنوع رفع أشعة أو تحاليل حقيقية.';
  var ROWS = 'كل الطلبات اللي تحت دي بيانات تجريبية من اختباراتنا، مش مرضى حقيقيين.';

  function el(cls, text) {
    var d = document.createElement('div');
    d.className = cls;
    d.setAttribute('dir', 'rtl');
    d.textContent = text;
    return d;
  }

  function banner() {
    if (document.getElementById('demo-bar') || !document.body) return;
    var b = document.createElement('div');
    b.id = 'demo-bar';
    b.setAttribute('role', 'alert');
    b.setAttribute('dir', 'rtl');
    b.innerHTML = '<b>نسخة تجريبية</b> · ' + BANNER.replace('نسخة تجريبية: ', '');
    document.body.insertBefore(b, document.body.firstChild);
  }

  function mark() {
    banner();

    // تنبيه فوق منطقة التسجيل/الدخول
    var pass = document.getElementById('rtb-pass');
    if (pass) {
      var card = pass.closest('section.file-group');
      if (card && !card.querySelector('.demo-note-signup')) {
        var n = el('demo-note demo-note-signup', SIGNUP);
        var anchor = card.querySelector('hgroup') || card.firstElementChild;
        if (anchor && anchor.nextSibling) card.insertBefore(n, anchor.nextSibling);
        else card.appendChild(n);
      }
    }

    // قفل رفع الملفات
    var ups = document.querySelectorAll('label.rtb-upload');
    for (var i = 0; i < ups.length; i++) {
      var label = ups[i];
      var input = label.querySelector('input[type=file]');
      if (input && !input.disabled) { input.disabled = true; }
      if (!label.classList.contains('is-demo-off')) {
        label.classList.add('is-demo-off');
        label.setAttribute('title', UPLOAD);
        var span = label.querySelector('.rtb-upload-in');
        if (span) span.textContent = 'الرفع مقفول في النسخة التجريبية';
      }
      var field = label.closest('.rtb-field');
      if (field && !field.querySelector('.demo-note-upload')) {
        field.insertBefore(el('demo-note demo-note-upload', UPLOAD), label);
      }
      if (field) {
        var cap = field.querySelector('.file-caption');
        if (cap && !cap.getAttribute('data-demo-off')) {
          cap.setAttribute('data-demo-off', '1');
          cap.textContent = 'الرفع مقفول في النسخة التجريبية، فمفيش أي ملف بيطلع من جهازك.';
        }
      }
    }

    // وسم الطلبات التجريبية في قوائم الطلبات ولوحة المالك
    var ids = document.querySelectorAll('.rtb-case-id, dt');
    for (var j = 0; j < ids.length; j++) {
      var node = ids[j];
      if (!/^BC-[A-Z0-9]{6,}/.test(node.textContent.trim())) continue;
      if (node.querySelector('.demo-chip')) continue;
      var chip = document.createElement('span');
      chip.className = 'demo-chip';
      chip.textContent = 'تجريبي';
      node.appendChild(chip);
    }

    // سطر توضيحي فوق قائمة الطلبات في لوحة المالك
    var groups = document.querySelectorAll('section.file-group');
    for (var k = 0; k < groups.length; k++) {
      var g = groups[k];
      var h = g.querySelector('.file-group-heading');
      if (!h || h.textContent.indexOf('كل الطلبات') !== 0) continue;
      if (g.querySelector('.demo-note-rows')) continue;
      var note = el('demo-note demo-note-rows', ROWS);
      var head = g.querySelector('hgroup') || g.firstElementChild;
      if (head && head.nextSibling) g.insertBefore(note, head.nextSibling); else g.appendChild(note);
    }
  }

  var t = null;
  function schedule() {
    if (t) return;
    t = setTimeout(function () { t = null; try { mark(); } catch (e) {} }, 120);
  }

  function start() {
    mark();
    try {
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
