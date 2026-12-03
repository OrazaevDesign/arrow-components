/* Input — постоянная маска ввода (с 1.5.0). Вид — .input__mask в input-*.css.

   Поле с атрибутом data-mask="+7 (000) 000-00-00": «0» — место цифры, всё остальное —
   постоянные знаки. Шаблон не пропадает при вводе:
     • в фокусе в поле сразу стоит начало шаблона до первой цифры («+7 (»), стереть его
       нельзя;
     • цифры встают на места нулей, скобки, пробелы и дефисы подставляются сами;
     • незаполненный остаток шаблона виден цветом плейсхолдера (слой .input__mask);
     • пустое поле без фокуса показывает весь шаблон, как плейсхолдер;
     • «Backspace» на знаке шаблона стирает предыдущую цифру;
     • вставка «+7 905…», «8 905…» или «905…» раскладывается так же.
   Сменить шаблон — поставить новый data-mask и вызвать awdsInputMaskRefresh(field):
   введённые цифры номера переложатся в новый шаблон. Так делает input-picker.js при выборе
   страны.

   Подключить один раз; для разметки, добавленной позже, вызвать awdsInputMaskInit(root). */
(function () {
  function parts(t) {
    var first = t.indexOf('0');
    var head = first < 0 ? t : t.slice(0, first);
    var slots = (t.match(/0/g) || []).length;
    return { head: head, code: head.replace(/\D/g, ''), slots: slots };
  }

  /* Цифры номера без кода страны. «8» в начале — привычный российский выход на межгород. */
  function national(raw, p) {
    var d = String(raw).replace(/\D/g, '');
    // Код из начала шаблона («+7 (») и код, который вставили вместе с номером.
    if (p.code && d.indexOf(p.code) === 0 && /^\s*\+/.test(raw)) d = d.slice(p.code.length);
    while (p.code && d.length > p.slots && d.indexOf(p.code) === 0) d = d.slice(p.code.length);
    if (p.code === '7' && d.length > p.slots && d.charAt(0) === '8') d = d.slice(1);
    return d.slice(0, p.slots);
  }

  function format(t, digits) {
    var out = '', i = 0;
    for (var k = 0; k < t.length; k++) {
      var ch = t.charAt(k);
      if (ch === '0') {
        if (i >= digits.length) break;
        out += digits.charAt(i++);
      } else {
        if (i >= digits.length && k >= t.indexOf('0')) break;
        out += ch;
      }
    }
    return out;
  }

  function place(field, mask) {
    mask.style.setProperty('--input-mask-left', field.offsetLeft + 'px');
    mask.style.setProperty('--input-mask-width', field.offsetWidth + 'px');
  }

  function paint(field) {
    var st = field.__awdsMask;
    if (!st) return;
    var t = field.dataset.mask;
    var shown = field.value;
    st.typed.textContent = shown;
    st.rest.textContent = t.slice(shown.length);
  }

  function apply(field, digits) {
    var t = field.dataset.mask, p = parts(t), st = field.__awdsMask;
    st.digits = digits.slice(0, p.slots);
    var focused = document.activeElement === field;
    field.value = st.digits || focused ? format(t, st.digits) : '';
    if (focused) { var end = field.value.length; field.setSelectionRange(end, end); }
    paint(field);
  }

  function bind(field) {
    if (field.__awdsMask || !field.dataset.mask) return;
    var box = field.closest('.input');
    if (!box) return;
    var mask = document.createElement('span');
    mask.className = 'input__mask';
    mask.setAttribute('aria-hidden', 'true');
    var typed = document.createElement('span');
    typed.className = 'input__mask-typed';
    var rest = document.createElement('span');
    rest.className = 'input__mask-rest';
    mask.appendChild(typed);
    mask.appendChild(rest);
    field.insertAdjacentElement('afterend', mask);
    field.__awdsMask = { mask: mask, typed: typed, rest: rest, digits: '' };
    // Шаблон теперь рисует слой: плейсхолдер дублировал бы его под ним.
    if (!field.getAttribute('aria-label') && field.placeholder) field.setAttribute('aria-label', field.placeholder);
    field.removeAttribute('placeholder');

    field.addEventListener('focus', function () { apply(field, field.__awdsMask.digits); });
    field.addEventListener('blur', function () { apply(field, field.__awdsMask.digits); });
    field.addEventListener('input', function (e) {
      var st = field.__awdsMask, p = parts(field.dataset.mask);
      var digits = national(field.value, p);
      // Стёрли знак шаблона — цифр столько же, сколько было: стираем последнюю цифру.
      if (e.inputType && e.inputType.indexOf('delete') === 0 && digits.length >= st.digits.length) {
        digits = st.digits.slice(0, -1);
      }
      apply(field, digits);
    });

    if (window.ResizeObserver) new ResizeObserver(function () { place(field, mask); }).observe(box);
    place(field, mask);
    apply(field, national(field.value, parts(field.dataset.mask)));
  }

  function init(root) {
    var fields = (root || document).querySelectorAll('.input__field[data-mask]');
    for (var i = 0; i < fields.length; i++) bind(fields[i]);
  }

  /* Шаблон сменился (выбрали другую страну): цифры номера — в новый шаблон. */
  function refresh(field) {
    if (!field.__awdsMask) { bind(field); return; }
    apply(field, field.__awdsMask.digits);
    place(field, field.__awdsMask.mask);
  }

  window.awdsInputMaskInit = init;
  window.awdsInputMaskRefresh = refresh;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(document); });
  else init(document);
})();
