/* Input — выбор в префиксе: поведение кнопки .input__picker и панели .input__menu (с 1.4.0).
   Разметка и вид — в input-*.css и SKILL.md, раздел «Выбор в префиксе».

   Что делает браузер сам (popover="auto" + popovertarget, Baseline 2024):
     • открытие и закрытие по кнопке, закрытие по Esc и щелчку мимо;
     • возврат фокуса на кнопку после закрытия.
   Что делает этот скрипт:
     • ставит панель под поле (над ним, если снизу не хватает места) — три переменные
       --input-menu-top / --input-menu-left / --input-menu-width на панели;
     • aria-expanded на кнопке и разворот шеврона;
     • клавиатура в списке: стрелки, Home, End — фокус по строкам; Enter и пробел
       выбирают (строка — <button>);
     • выбор: aria-selected и тон строки (accent-selected / transparent), флаг и подпись
       кнопки, плейсхолдер поля из data-placeholder, значение скрытого поля из data-value;
       событие input-picker-change на кнопке с detail { value, option }.

   Подключить один раз; для разметки, добавленной позже, вызвать awdsInputPickerInit(root). */
(function () {
  var SELECTED = 'list-item-accent-selected';
  var PLAIN = 'list-item-transparent';

  function gap() {
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--awds-space-1')) || 4;
  }

  /* Под полем, а если снизу не помещается и сверху места больше — над ним. */
  function place(field, menu) {
    var r = field.getBoundingClientRect();
    var g = gap();
    var h = menu.offsetHeight;
    var top = r.bottom + g;
    if (top + h > window.innerHeight && r.top - g - h > window.innerHeight - r.bottom - g) top = r.top - g - h;
    menu.style.setProperty('--input-menu-top', top + 'px');
    menu.style.setProperty('--input-menu-left', r.left + 'px');
    menu.style.setProperty('--input-menu-width', r.width + 'px');
  }

  function choose(btn, field, menu, opt) {
    var options = menu.querySelectorAll('[role="option"]');
    for (var i = 0; i < options.length; i++) {
      var on = options[i] === opt;
      options[i].setAttribute('aria-selected', on ? 'true' : 'false');
      options[i].classList.toggle(SELECTED, on);
      options[i].classList.toggle(PLAIN, !on);
    }
    var flag = opt.querySelector('.list-item__prefix img');
    var mark = btn.querySelector('img');
    if (flag && mark) mark.src = flag.src;
    var title = opt.querySelector('.list-item__title');
    var code = opt.querySelector('.list-item__suffix-text');
    if (btn.dataset.label && title) {
      btn.setAttribute('aria-label', btn.dataset.label + ': ' + title.textContent + (code ? ' ' + code.textContent : ''));
    }
    var input = field.querySelector('.input__field');
    // Поле с постоянной маской (input-mask.js) получает шаблон страны, введённые цифры
    // перекладываются в него; без маски меняется плейсхолдер.
    if (input && opt.dataset.mask && input.hasAttribute('data-mask')) {
      input.dataset.mask = opt.dataset.mask;
      if (window.awdsInputMaskRefresh) window.awdsInputMaskRefresh(input);
    } else if (input && (opt.dataset.mask || opt.dataset.placeholder)) {
      input.placeholder = opt.dataset.mask || opt.dataset.placeholder;
    }
    var hidden = field.querySelector('input[type="hidden"]');
    if (hidden && opt.dataset.value) hidden.value = opt.dataset.value;
    btn.dispatchEvent(new CustomEvent('input-picker-change', { bubbles: true, detail: { value: opt.dataset.value, option: opt } }));
  }

  /* «Назад» закрывает открытую панель, а не уводит со страницы (жест на iPhone, кнопка
     Android и браузера). Открылась — свой шаг истории на том же адресе; «назад» — панель
     закрывается; закрыли иначе (Esc, выбор, щелчок мимо) — шаг убираем сами, и следующее
     «назад» снова уводит со страницы. Приём тот же, что у modal.js, но панель одна. */
  var KEY = 'awdsInputPicker';
  var openMenu = null;   // панель с шагом в истории
  var ownBack = false;   // history.back() наш, его popstate не закрывает панель

  function pushStep(menu) {
    if (!window.history || !history.pushState) return;
    var s = history.state, next = {};
    if (s && typeof s === 'object') for (var k in s) next[k] = s[k];
    next[KEY] = true;
    history.pushState(next, '');
    openMenu = menu;
  }

  function dropStep(menu) {
    if (openMenu !== menu) return;
    openMenu = null;
    if (menu.__byHistory) { menu.__byHistory = false; return; }
    ownBack = true;
    history.back();
  }

  window.addEventListener('popstate', function () {
    if (ownBack) { ownBack = false; return; }
    if (openMenu && openMenu.matches(':popover-open')) {
      openMenu.__byHistory = true;
      openMenu.hidePopover();
    }
  });

  function bind(btn) {
    if (btn.dataset.pickerReady) return;
    var menu = document.getElementById(btn.getAttribute('popovertarget'));
    var field = btn.closest('.input');
    if (!menu || !field) return;
    btn.dataset.pickerReady = '1';
    var follow = function () { place(field, menu); };

    menu.addEventListener('beforetoggle', function (e) {
      var open = e.newState === 'open';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        // Координаты ставятся до показа: событие toggle приходит уже после первой отрисовки,
        // и при первом открытии панель кадр стояла у верхнего края окна, а потом прыгала
        // под поле (со второго раза помогали координаты прошлого открытия). Высоту панели
        // до показа не измерить, поэтому сначала — под поле, а переворот вверх делает
        // place() в кадре показа, до отрисовки (requestAnimationFrame).
        var r = field.getBoundingClientRect();
        menu.style.setProperty('--input-menu-top', (r.bottom + gap()) + 'px');
        menu.style.setProperty('--input-menu-left', r.left + 'px');
        menu.style.setProperty('--input-menu-width', r.width + 'px');
        requestAnimationFrame(follow);
      }
    });

    menu.addEventListener('toggle', function (e) {
      if (e.newState === 'open') {
        place(field, menu);
        window.addEventListener('scroll', follow, { passive: true });
        window.addEventListener('resize', follow);
        var cur = menu.querySelector('[role="option"][aria-selected="true"]') || menu.querySelector('[role="option"]');
        if (cur) cur.focus({ preventScroll: true });
        pushStep(menu);
      } else {
        window.removeEventListener('scroll', follow);
        window.removeEventListener('resize', follow);
        dropStep(menu);
      }
    });

    menu.addEventListener('keydown', function (e) {
      var options = Array.prototype.slice.call(menu.querySelectorAll('[role="option"]'));
      var i = options.indexOf(document.activeElement);
      var next = null;
      if (e.key === 'ArrowDown') next = options[Math.min(i + 1, options.length - 1)];
      else if (e.key === 'ArrowUp') next = options[Math.max(i - 1, 0)];
      else if (e.key === 'Home') next = options[0];
      else if (e.key === 'End') next = options[options.length - 1];
      if (next) { e.preventDefault(); next.focus(); }
    });

    menu.addEventListener('click', function (e) {
      var opt = e.target.closest('[role="option"]');
      if (!opt || !menu.contains(opt)) return;
      choose(btn, field, menu, opt);
      menu.hidePopover();
      btn.focus();
    });
  }

  function init(root) {
    var btns = (root || document).querySelectorAll('.input__picker[popovertarget]');
    for (var i = 0; i < btns.length; i++) bind(btns[i]);
  }

  window.awdsInputPickerInit = init;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(document); });
  else init(document);
})();
