# Product Card — price-first

Карточка товара в раскладке **price-first**: цена → бренд → название → (рубрика) → (корзина) → рейтинг; отзывы всегда последней строкой, под корзиной, если она включена (с 1.4.2). Фото 3:4 с оверлеями (страна-поставщик, избранное, маркет-бейджи).

**Figma:** [product-card / price-first](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=468-59619)

## HTML

Корень — `<div>` (контейнер). Кликабельны **3 отдельные ссылки** со своим hover: фото → товар, бренд → бренд, название → товар. Строка отзывов `.pcard__feedback` — **статичный блок, не ссылка** (как в макете). Мобильная вью — добавь `.pcard--mobile`.

```html
<div class="pcard pcard-price-first">
  <div class="pcard__media theme-default theme-light">
    <!-- #1 фото → карточка товара (aria-label, т.к. ссылка без текста) -->
    <a class="pcard__image-link" href="/product/123" aria-label="Название товара">
      <img class="pcard__image" src="/img/123.jpg" alt="Название товара">
    </a>

    <div class="pcard__top">
      <!-- Флаг страны: страну называет alt картинки (тултипа нет с 3.0.0) -->
      <span class="pcard__country">
        <img src="/flags/de.svg" alt="Германия">
      </span>
      <!-- …или логотип бренда (с 3.4.0) — на том же месте, вместо флага, не вместе с ним.
           Украшение: alt пустой, бренд назван подписью .pcard__brand. Нет логотипа — плашку не выводить.
      <span class="pcard__brand-logo">
        <img src="/brands/logo.webp" alt="">
      </span> -->
      <!-- Избранное (awds-component-button-favorites) -->
      <button type="button" class="btn btn-favorites btn--icon-only" aria-pressed="false" aria-label="В избранное">
        <span class="btn-favorites__icon">
          <svg class="btn-favorites__solid" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M11.0928 3.05991C12.7287 1.82393 14.7348 1.67089 16.3496 2.5892C17.9639 3.50742 18.9999 5.38217 19 7.83041C19 10.3627 17.5048 12.5134 15.9102 14.1039C14.295 15.7147 12.4254 16.9035 11.3584 17.5189C10.935 17.765 10.5039 17.9945 10 17.9945C9.49607 17.9945 9.06496 17.765 8.6416 17.5189C7.57455 16.9035 5.70499 15.7147 4.08984 14.1039C2.49516 12.5134 1 10.3627 1 7.83041C1.0001 5.38314 2.03712 3.51291 3.65137 2.59702C5.26481 1.68165 7.26864 1.83336 8.90234 3.06088C9.40086 3.43548 9.74153 3.6909 9.9873 3.8558L10.0127 3.85678C10.2575 3.69164 10.5961 3.43517 11.0928 3.05991Z"/></svg>
          <svg class="btn-favorites__outline" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.0928 3.05991C12.7287 1.82393 14.7348 1.67089 16.3496 2.5892C17.9639 3.50742 18.9999 5.38217 19 7.83041C19 10.3627 17.5048 12.5134 15.9102 14.1039C14.295 15.7147 12.4254 16.9035 11.3584 17.5189C10.935 17.765 10.5039 17.9945 10 17.9945C9.49607 17.9945 9.06495 17.765 8.6416 17.5189C7.57455 16.9035 5.70499 15.7147 4.08984 14.1039C2.49516 12.5134 1 10.3627 1 7.83041C1.0001 5.38314 2.03712 3.51291 3.65137 2.59702C5.26481 1.68165 7.26864 1.83336 8.90234 3.06088C9.26444 3.33297 9.62329 3.61272 10 3.86459C10.375 3.61235 10.7323 3.33224 11.0928 3.05991ZM15.3613 4.32846C14.3526 3.7547 13.165 4.00159 12.2734 4.67514C11.8085 5.0264 11.4258 5.31503 11.1309 5.51401C10.794 5.74121 10.4222 5.96072 10.0029 5.96127C9.58341 5.96178 9.21066 5.74344 8.87305 5.51694C8.57711 5.31839 8.19345 5.02989 7.72656 4.67905C6.83401 4.00833 5.64645 3.7647 4.63867 4.33627C3.7728 4.82752 3.00009 5.95047 3 7.83041C3 9.56747 4.04271 11.2324 5.50195 12.6878C6.78251 13.965 8.29529 15.0576 9.88281 15.9242C9.9903 15.9828 10.0097 15.9828 10.1172 15.9242C11.7047 15.0576 13.2175 13.965 14.498 12.6878C15.9573 11.2324 17 9.56748 17 7.83041C16.9999 5.94766 16.2272 4.82117 15.3613 4.32846Z"/></svg>
        </span>
      </button>
    </div>

    <!-- Бейджи — компонент awds-component-badge (подключи badge.css). Mobile: .badge--50 -->
    <div class="pcard__badges">
      <span class="badge badge-market-percent badge--100">10%</span>
      <span class="badge badge-market-sale badge--100">Скидка</span>
    </div>
  </div>

  <div class="pcard__content">
    <!-- Цена — компонент awds-component-price (подключи price.css): price-default,
         размерного класса нет — размер задаёт карточка по вью (control 850/200, на мобиле 600/100).
         Цвет surface-on-highest задаёт сам компонент. -->
    <span class="price price-default">
      <span class="price__main"><span class="price__current">1 900</span><span class="price__currency">₽</span></span>
    </span>
    <!-- #2 бренд → страница бренда -->
    <a class="pcard__brand" href="/brand/nike">Brandname</a>
    <!-- #3 название → карточка товара -->
    <a class="pcard__name" href="/product/123">Название товара которое ложится в две строки</a>
    <!-- Отзывы — статичный блок (НЕ ссылка): ★ рейтинг · 💬 счётчик -->
    <div class="pcard__feedback">
      <svg class="pcard__rating-icon" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M6.37038 1.38338C6.65165 0.900473 7.34888 0.900473 7.63015 1.38338L9.261 4.1822L12.427 4.86775C12.9729 4.98622 13.1879 5.64935 12.8157 6.06599L10.6575 8.48201L10.9837 11.7047C11.04 12.2607 10.4755 12.6712 9.96413 12.4459L7.00026 11.1392L4.03542 12.4459C3.5241 12.671 2.9596 12.2606 3.01589 11.7047L3.34206 8.48201L1.18386 6.06599C0.811887 5.64925 1.02746 4.986 1.5735 4.86775L4.73952 4.1822L6.37038 1.38338Z"/></svg>
      <span class="pcard__rating-value">4.9</span>
      <svg class="pcard__reviews-icon" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M7 1.16699C10.2217 1.16699 12.833 3.77834 12.833 7C12.833 10.2217 10.2217 12.833 7 12.833H2.33301C1.68893 12.8328 1.16717 12.3111 1.16699 11.667V7C1.16699 3.77834 3.77834 1.16699 7 1.16699ZM5.25 8.16699C4.92783 8.16699 4.66699 8.42783 4.66699 8.75C4.66699 9.07217 4.92783 9.33301 5.25 9.33301H7C7.32217 9.33301 7.58301 9.07217 7.58301 8.75C7.58301 8.42783 7.32217 8.16699 7 8.16699H5.25ZM5.25 5.83301C4.92783 5.83301 4.66699 6.09483 4.66699 6.41699C4.66717 6.73901 4.92794 7 5.25 7H8.75C9.07206 7 9.33283 6.73901 9.33301 6.41699C9.33301 6.09483 9.07217 5.83301 8.75 5.83301H5.25Z"/></svg>
      <span class="pcard__reviews-count">23 отзыва</span>
    </div>
  </div>
</div>
```

### Состояния цены (скидка / нет в наличии)

Цена — компонент `awds-component-price`, у него три типа. Карточка выбирает нужный по данным товара (подключи `price.css`):

```html
<!-- Обычная цена -->
<span class="price price-default">
  <span class="price__main"><span class="price__current">1 900</span><span class="price__currency">₽</span></span>
</span>

<!-- Скидка: акцентная цена + старая зачёркнутая (показывай вместе с бейджем .badge-market-percent) -->
<span class="price price-sale">
  <span class="price__main"><span class="price__current">1 900</span><span class="price__currency">₽</span></span>
  <span class="price__old"><span class="price__old-value">2 000</span><span class="price__old-currency">₽</span></span>
</span>

<!-- Нет в наличии: плейсхолдер вместо цены -->
<span class="price price-none">
  <span class="price__placeholder">Нет в наличии</span>
</span>
```

- Размер: класса нет — его задаёт карточка правилом `.pcard-{вариант} .price` (см. `product-card-*.css`), по вью: число control 850 (20/28) и валюта control 200 (12/16) на desktop/tablet, 600 (16/20) и 100 (11/16) на мобиле. Валюта прижата к низу числа (поле `space-1`, на мобиле `space-px`), зазор 2px. Шкала control фиксирована, по `.typo-*` цена не едет. Одинаково для всех трёх типов.
- **Скидка** (`price-sale`): текущая цена — акцент, старая — зачёркнута; обычно вместе с бейджем скидки `.badge-market-percent` в `.pcard__badges`.
- **Нет в наличии** (`price-none`): цену заменяет «Нет в наличии». Логично при этом скрыть бейдж скидки и (если есть) отключить корзину/избранное — это на стороне данных потребителя.
- Все детали типов цены — в скилле `awds-component-price`.

### Галерея фото (несколько кадров + слайдер)

Если у товара несколько фото — вложи **несколько** `<img class="pcard__image">` в ссылку-фото (первый помечен `.pcard__image--active`) и добавь индикатор `awds-component-slider` (вариант **dots-mini**, подключи `slider.css`) **между `.pcard__media` и `.pcard__content`** (как в макете — по центру, под фото; НЕ оверлеем). Число точек = числу кадров. **Кадры со второго — без `src`:** адрес в `data-src` (и `data-srcset`), подставляет его прогрев `wireGallery` на первом наведении или касании. Кадры лежат стопкой в одном прямоугольнике, и `loading="lazy"` с настоящим `src` грузил их все вместе с первым.

Листание работает в двух режимах, оба — через один `wireGallery` (ниже):

- **Десктоп (мышь) — стрелки** `.pcard__nav` (с 1.4.0) — две кнопки `awds-component-button-overhung` / secondary 100 по краям фото, по центру высоты, поле `space-2` (8px). Клик листает по кадру **по кругу**: `(current ± 1 + n) % n`. Это единственный способ листать на десктопе: позиция курсора кадр не переключает. Кадр остаётся там, где его оставили: уход курсора с фото его не сбрасывает (решение владельца 07.10.2026, с 2.0.1). Стрелки есть только на десктопе. В покое они стоят за краями фото и срезаны, при наведении на фото **въезжают внутрь** за 0.3s ease-out (с 1.5.0, свойство `translate`, прозрачность не меняется). Фокус показывает их только с клавиатуры (`:has(:focus-visible)`): `:focus-within` залипал, потому что после клика мышью кнопка держит фокус. На тач-экранах и в `.pcard--mobile` стрелок нет. Подключи `button-overhung-secondary.css`.
  Почему без hover-зон (решение владельца 07.10.2026): раньше фото делилось на вертикальные зоны по числу кадров и кадр выбирала позиция курсора по X. Со стрелками это мешало: кадр менялся сам от простого движения мыши и перебивал выбранный стрелкой.
- **Мобила / таблет (тач)** — **свайп** влево/вправо листает кадры по одному. Вертикальный скролл страницы остаётся нативным (в CSS ссылка-фото несёт `touch-action: pan-y`), горизонтальный жест уходит в JS. Свайп не открывает карточку товара — клик по ссылке после жеста подавляется.

Кадры — кроссфейд (CSS), смена активного — JS потребителя (ниже).

**Много кадров (например 10).** Чтобы индикатор не растягивался, при числе кадров больше пяти включают **окно из пяти точек самого слайдера** (с 4.0.0, slider 1.1.0): корню индикатора — класс `.slider--window`, точки — в ленту `.slider__track`. Лента сдвигается, держа активную точку по центру, крайние точки окна уменьшаются (`.slider__dot--sm`, намёк, что есть ещё кадры). Сдвиг пишется в `--awds-slider-shift` на ленте, его и edge-классы выставляет тот же `wireGallery` (ниже) по эталону `layoutSliderWindow` из SKILL слайдера. Своих правил окна у карточки нет; до 4.0.0 они были (`.pcard__slider--many`, `.pcard__slider-track`, `--pcard-dots-shift`). **Начальное окно выводит разметка** (с 3.0.4): у первой точки `slider__dot--active`, при кадрах больше пяти точки с пятой по последнюю получают `slider__dot--sm`, сдвиг ленты 0 — так при первом кадре раскладывает `layoutDots` (замер 08.10.2026 на 6, 7, 8, 10, 15 кадрах, обе вью). В Liquid: `{% if n > 5 and forloop.index0 >= 4 %} slider__dot--sm{% endif %}`. Скрипт при запуске индикатор не трогает.

```html
<!-- Много кадров: окно слайдера — .slider--window + лента .slider__track -->
<div class="slider slider-dots-mini slider--window pcard__slider" aria-hidden="true">
  <span class="slider__track">
    <span class="slider__dot slider__dot--active"></span>
    <span class="slider__dot"></span>
    <span class="slider__dot"></span>
    <span class="slider__dot"></span>
    <span class="slider__dot slider__dot--sm"></span>
    <!-- … все N точек, у всех с пятой — slider__dot--sm … -->
  </span>
</div>
```

```html
<div class="pcard pcard-price-first">
  <div class="pcard__media theme-default theme-light">
    <a class="pcard__image-link" href="/product/123" aria-label="Название товара">
      <img class="pcard__image pcard__image--active" src="/img/123-1.jpg" alt="Название товара — фото 1">
      <img class="pcard__image" data-src="/img/123-2.jpg" alt="Название товара — фото 2">
      <img class="pcard__image" data-src="/img/123-3.jpg" alt="Название товара — фото 3">
    </a>
    <div class="pcard__top">…</div>
    <!-- Стрелки галереи — только при 2+ кадрах. Компонент awds-component-button-overhung,
         secondary 100 (подключи button-overhung-secondary.css). После .pcard__top, перед бейджами. -->
    <div class="pcard__nav">
      <button type="button" class="obtn obtn-secondary obtn--100 obtn--icon-only pcard__nav-btn pcard__nav-btn--prev" aria-label="Предыдущее фото"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9.30011 3.75745C9.56045 3.4972 9.98217 3.49716 10.2425 3.75745C10.5028 4.01777 10.5027 4.43947 10.2425 4.69983L6.94269 7.99964L10.2425 11.2994C10.5028 11.5598 10.5028 11.9825 10.2425 12.2428C9.9822 12.5029 9.56042 12.5029 9.30011 12.2428L5.52862 8.47132C5.26836 8.21102 5.26844 7.78929 5.52862 7.52893L9.30011 3.75745Z"/></svg></button>
      <button type="button" class="obtn obtn-secondary obtn--100 obtn--icon-only pcard__nav-btn pcard__nav-btn--next" aria-label="Следующее фото"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5.75753 3.75745C6.01785 3.49717 6.43957 3.49719 6.69991 3.75745L10.4714 7.52893C10.7316 7.78928 10.7316 8.21102 10.4714 8.47132L6.69991 12.2428C6.4396 12.5029 6.01782 12.5029 5.75753 12.2428C5.49718 11.9825 5.49718 11.5598 5.75753 11.2994L9.05733 7.99964L5.75753 4.69983C5.49725 4.43948 5.4972 4.01777 5.75753 3.75745Z"/></svg></button>
    </div>
    <div class="pcard__badges">…</div>
  </div>

  <!-- Индикатор: awds-component-slider, dots-mini. Между медиа и контентом, по центру.
       Точек = числу кадров, первая активна. -->
  <div class="slider slider-dots-mini pcard__slider" aria-hidden="true">
    <span class="slider__dot slider__dot--active"></span>
    <span class="slider__dot"></span>
    <span class="slider__dot"></span>
  </div>

  <div class="pcard__content">…</div>
</div>
```

JS-обвязка потребителя (десктоп — стрелки, мобила/таблет — свайп). Эталон — функция `wireGallery` в `blocks/awds-category-product-slider/script.js`; ниже она же, без блоковой обвязки:

```js
// Индикатор, скрытый при запуске (неактивная вкладка, ширина ниже 1024), раскладываем, когда он
// получит ширину: от нулевой ширины окно выходило отрицательным, и все точки уходили в --sm
// до первого листания (баг 08.10.2026). Один наблюдатель на страницу.
var dotsRO = typeof ResizeObserver === 'function' ? new ResizeObserver(function (entries) {
  entries.forEach(function (e) { if (e.contentRect.width > 0 && e.target.__pcardRelayout) e.target.__pcardRelayout(); });
}) : null;

function wireGallery(link) {
  var imgs = Array.prototype.slice.call(link.querySelectorAll('.pcard__image'));
  if (imgs.length < 2) return;                       // одно фото — листать нечего
  // Прогрев: кадры декодируем заранее, на первое наведение или касание. Иначе новый
  // кадр проявлялся ещё не нарисованным и «вспыхивал», когда браузер его дорисовывал.
  // Кадры со второго приходят без src (адрес в data-src): у стопки кадров один прямоугольник,
  // и lazy грузил их все вместе с первым — на телефоне 10 МБ фото, которых не видно (08.10.2026).
  var warmed = false;
  function warm() {
    if (warmed) return;
    warmed = true;
    imgs.forEach(function (im) {
    im.loading = 'eager';
    if (im.dataset.srcset) { im.srcset = im.dataset.srcset; im.removeAttribute('data-srcset'); }
    if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); }
    if (im.decode) im.decode().catch(function () {});
  });
  }
  link.addEventListener('pointerenter', warm);
  link.addEventListener('pointerdown', warm);
  var pcard = link.closest ? link.closest('.pcard') : null;
  var slider = pcard ? pcard.querySelector('.pcard__slider') : null;
  var dots = slider ? Array.prototype.slice.call(slider.querySelectorAll('.slider__dot')) : [];
  var track = slider ? slider.querySelector('.slider__track') : null;
  var many = slider ? slider.classList.contains('slider--window') : false;
  var n = imgs.length, current = 0;
  // Много кадров: окно из пяти точек компонента slider (.slider--window, с slider 1.1.0).
  // Лента держит активную точку по центру, крайние точки окна уменьшены (--sm). Расчёт —
  // эталон layoutSliderWindow из SKILL слайдера: раскладка конечная, а не та, что на экране.
  // Только что активная точка ещё вытягивается анимацией, и замер по ней сдвигал окно на
  // 1–3 px; сумма ширин точек при этом постоянна, поэтому ширина ленты верна всегда.
  // offsetLeft/offsetWidth не зависят от transform уменьшенных точек.
  function layoutDots(i) {
    if (!many || !track || !dots.length) return;
    if (!slider.clientWidth) return;                  // индикатор не отрисован — разложит dotsRO
    var cs = getComputedStyle(slider);
    var winW = slider.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    var g = parseFloat(getComputedStyle(track).columnGap) || 0;
    var s = Infinity;                                 // обычная точка — самая узкая
    dots.forEach(function (d) { s = Math.min(s, d.offsetWidth); });
    var trackW = (dots[n - 1].offsetLeft - dots[0].offsetLeft) + dots[n - 1].offsetWidth;
    var a = trackW - (n - 1) * (s + g);               // ширина активной точки
    var center = function (k) {
      return k < i ? k * (s + g) + s / 2
           : k === i ? i * (s + g) + a / 2
           : (k - 1) * (s + g) + a + g + s / 2;
    };
    var shift = Math.min(0, Math.max(winW / 2 - center(i), winW - trackW));
    track.style.setProperty('--awds-slider-shift', shift + 'px');
    var moreLeft = shift < -0.5, moreRight = shift > (winW - trackW) + 0.5;
    dots.forEach(function (d, k) {
      var c = center(k) + shift;
      d.classList.toggle('slider__dot--sm', (moreLeft && c < winW * 0.18) || (moreRight && c > winW * 0.82));
    });
  }
  function setActive(i) {
    current = Math.min(n - 1, Math.max(0, i));
    imgs.forEach(function (im, k) { im.classList.toggle('pcard__image--active', k === current); });
    dots.forEach(function (d, k) { d.classList.toggle('slider__dot--active', k === current); });
    layoutDots(current);
  }
  // Стрелки (с 07.10.2026): листают по кадру, по кругу. На десктопе это единственный способ
  // листать: переключение кадра позицией курсора (hover-зоны) убрано по решению владельца
  // 07.10.2026 — со стрелками оно мешало, кадр менялся от простого движения мыши. Кадр остаётся
  // там, где его оставили: уход курсора с фото его не сбрасывает (решение владельца 07.10.2026).
  var media = link.closest ? link.closest('.pcard__media') : null;
  Array.prototype.forEach.call(media ? media.querySelectorAll('.pcard__nav-btn') : [], function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      warm();
      setActive((current + (b.classList.contains('pcard__nav-btn--prev') ? -1 : 1) + n) % n);
    });
  });
  // Мобила/таблет (тач/перо): свайп. Порог SWIPE листает по одному кадру; ребейз sx —
  // длинный свайп листает дальше. После свайпа гасим клик, чтобы жест не открыл товар.
  var SWIPE = 32, sx = 0, sy = 0, axis = '', dragging = false, swiped = false;
  link.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    // ниже десктопа точки спрятаны (offsetParent null) — свайп отдаём ленте карусели
    if (!slider || slider.offsetParent === null) return;
    dragging = true; swiped = false; axis = ''; sx = e.clientX; sy = e.clientY;
  });
  link.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'mouse' || !dragging) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (!axis && Math.sqrt(dx * dx + dy * dy) > 8) axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    if (axis === 'x' && Math.abs(dx) >= SWIPE) {
      setActive(current + (dx < 0 ? 1 : -1));        // влево → следующий, вправо → предыдущий
      swiped = true; sx = e.clientX;
    }
  });
  link.addEventListener('pointerup', function () { dragging = false; });
  link.addEventListener('pointercancel', function () { dragging = false; axis = ''; });
  link.addEventListener('click', function (e) { if (swiped) { e.preventDefault(); swiped = false; } }, true);
  // Начальное окно выводит сервер: активный первый кадр и точка, при кадрах > 5 точки с пятой —
  // slider__dot--sm (сдвиг 0). Поэтому при запуске индикатор не трогаем: раскладка сотен
  // карточек подряд и была принудительной компоновкой страницы (план оптимизации, Р2).
  // Наблюдатель перекладывает окно, только если кадр уже листали, пока индикатор был скрыт.
  if (many && dotsRO) { slider.__pcardRelayout = function () { if (current !== 0) layoutDots(current); }; dotsRO.observe(slider); }
}
// Во всех вариантах карточки; селектор ловит любую ссылку-фото. Стрелки функция находит
// сама — в .pcard__media той же карточки.
document.querySelectorAll('.pcard__image-link').forEach(wireGallery);
```

Деталь кода, которую легко потерять при переносе:

- **Свайп включается, только когда точки видны** (`slider.offsetParent !== null`). Блоки прячут точки ниже десктопа, и тогда свайп по фото листает ленту карусели, а не кадры.

Одиночное фото (без `.pcard__image--active`, без `.pcard__slider` и без `.pcard__nav`) работает как прежде — `wireGallery` его пропускает. Мало кадров (≤ окна) — обычные точки без `.slider--window` и ленты `.slider__track`. Свайп доступен на всех тач-устройствах независимо от числа кадров (≥2).

**Одно фото — резерв места под индикатор.** Когда кадр один, слайдер не выводят, но вместо него ставят пустую заглушку `<div class="pcard__slider-spacer" aria-hidden="true"></div>` (между `.pcard__media` и `.pcard__content`). Она занимает ровно высоту индикатора dots-mini — карточки с одним и несколькими фото получаются одной высоты, контент (цена/бренд) не сдвигается в гриде. Если в каталоге у всех товаров одно фото — заглушку можно не ставить.

### Без фото

Внутри `.pcard__image-link` замени `<img class="pcard__image">` на плейсхолдер (ссылка на товар остаётся):

```html
<a class="pcard__image-link" href="/product/123" aria-label="Название товара">
  <div class="pcard__media-placeholder">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.6"/><path d="M21 16l-5-5L7 20"/>
    </svg>
  </div>
</a>
```

### Mobile

В мобильной вью добавь `.pcard--mobile` корню, кнопке избранного — `.btn--200` (32px вместо 40px, сердце 16px вместо 20px), а бейджам — `.badge--50` вместо `.badge--100`:

```html
<div class="pcard pcard-price-first pcard--mobile">
  …
  <button class="btn btn-favorites btn--200 btn--icon-only" …>…</button>
  …
  <div class="pcard__badges">
    <span class="badge badge-market-percent badge--50">10%</span>
    <span class="badge badge-market-sale badge--50">Скидка</span>
  </div>
  …
</div>
```

## Состояния и hover

Карточка статична по контенту (`states = rest`). Это **контейнер** (`<div>`), внутри — 3 отдельные ссылки, hover у каждой **свой** (наведение на одну не затрагивает остальные). Строка отзывов `.pcard__feedback` — статичный блок (не ссылка), без hover:

| Ссылка | href | Поведение по `:hover` |
|---|---|---|
| `.pcard__image-link` (#1) | товар | фото без зума (`scale(0.9)` всегда, зум убран в 1.3.2) · плашка `surface-container-lowest → surface-bright` |
| `.pcard__brand` (#2) | бренд | цвет `surface-on-highest → accent-core` |
| `.pcard__name` (#3) | товар | цвет `surface-on-highest → accent-core` |
| `.pcard__category` (если включена) | рубрика | цвет `surface-on-high → accent-core` (ячейка `link/heading`; до 1.4.0 — `link/muted`, hover `surface-on-highest`) |
| `.pcard__nav-btn` | предыдущий / следующий кадр | компонент button-overhung secondary: прозрачность 60% → 90%; сама обёртка `.pcard__nav` проявляется при наведении на фото |
| `.pcard__feedback` | — (не ссылка) | статичный: ★ warning · рейтинг surface-on-highest · 💬 иконка surface-on · счётчик surface-on-high |

Фокус-обводка — на каждой ссылке отдельно (`:focus-visible`). Оверлеи над фото: избранное (`.btn-favorites`) — своя кнопка-тоггл (pointer-events:auto); флаг и бейджи — `pointer-events:none`, hover/клик проходят к ссылке-фото (с 3.0.0 тултипа на флаге нет, ловить наведение ему незачем). Все hover-переходы гасятся при `prefers-reduced-motion: reduce`.


## Опциональные элементы

Любой оверлей можно убрать — карточка не сломается:

- **`.pcard__country`** — флаг страны-поставщика. Бокс 24×24px, флаг вписан с сохранением пропорций (`object-fit: contain` — не обрезается). Нет страны → убери блок.
- **`.pcard__brand-logo`** — логотип бренда на месте флага (с 3.4.0, часть `.brand` макета): плашка `surface-surface` (с 4.2.1, до того `surface-dim`) с полем `space-1-5` и скруглением `rounded-300`, высотой `space-9` (на мобиле `space-7`) в пропорции 240:140 — 62×36 и 48×28, отступ `space-0-5` от угла (с 3.4.3); логотип вписан целиком (`object-fit: contain`) с наложением `mix-blend-mode: multiply` (с 4.2.1, в 3.4.5–4.2.0 `darken`). Ставится вместо `.pcard__country`, а не рядом; что показать, решает потребитель. Нет логотипа у бренда → не выводи плашку, угол остаётся пустым.
- **`.pcard__badges`** — маркет-бейджи (компонент `awds-component-badge`, подключи `badge.css`): `badge-market-percent` (акцент) для скидки в %, `badge-market-sale` (бренд-primary) для «Скидка». Можно один, оба или ни одного.
- **`.btn-favorites`** — избранное (компонент `awds-component-button-favorites`, подключи `button-favorites.css`). Нет логики избранного → убери кнопку.
- **`.pcard__slider`** — индикатор галереи (компонент `awds-component-slider`, dots-mini, подключи `slider.css`). Одно фото → не добавляй (и не нужен `.pcard__image--active`).
- **`.pcard__nav`** — стрелки галереи (компонент `awds-component-button-overhung`, secondary 100, подключи `button-overhung-secondary.css`). Одно фото → не добавляй.

## Поля для биндинга (PageCraft / SSR)

| Слот | Куда |
|---|---|
| Ссылка на товар | `.pcard__image-link[href]` + `.pcard__name[href]` |
| Ссылка на бренд | `.pcard__brand[href]` |
| Фото | `.pcard__image[src]` / `.pcard__image-link[aria-label]` |
| Галерея фото | несколько `.pcard__image[src]` + `.pcard__slider` точек по числу кадров |
| Флаг страны | `.pcard__country img[src]` |
| Логотип бренда (вместо флага, с 3.4.0) | `.pcard__brand-logo img[src]`, `alt=""` |
| Цена | компонент `.price` (`.price__current` число, `.price__currency` символ) |
| Бренд | `.pcard__brand` |
| Название | `.pcard__name` |
| Рейтинг | `.pcard__rating-value` (число) |
| Счётчик отзывов | `.pcard__reviews-count` — число и слово, склонённое по числу: «1 отзыв», «2 отзыва», «5 отзывов» (остаток от деления на 10 и на 100, 11–14 → «отзывов») |
| Отзывов нет | `.pcard__feedback.pcard__feedback--empty[aria-hidden="true"]` без содержимого — резерв высоты строки |
| Скидка % | `.badge-market-percent` (текст) |
| Состояние избранного | `.btn-favorites[aria-pressed]` |

**Необязательные строки.** Три строки контента включаются свойствами макета, и в каждом варианте есть все три:

| Свойство в макете | Строка в коде | По умолчанию в price-first |
|---|---|---|
| `show-category` | `<a class="pcard__category">` — рубрика товара | выкл. |
| `show-feedback` | `<div class="pcard__feedback">` — рейтинг и отзывы целиком | вкл. |
| `show-cart` | `<div class="pcard__cart">` — зона корзины (состояния button и added; added — счётчик в кнопке с 4.2.0, как в buy-now) | выкл. |

Выключенное свойство означает, что элемента нет в разметке. Не прячь его через `hidden` или `display:none`: данные останутся в SSR-ответе. CSS править не нужно — у каждой строки свой верхний отступ, соседи от неё не зависят, и карточка просто становится ниже, как в макете. Порядок строк — как в разметке выше; рубрика идёт сразу после названия, зона корзины — последней. Порядок price-first в 1.4.0 не менялся: в остальных вариантах отзывы переехали под корзину, здесь — нет.

**Включённые отзывы стоят у каждой карточки.** У товара без отзывов вместо строки ставь пустой резерв — ряд не прыгает:

```html
<div class="pcard__feedback pcard__feedback--empty" aria-hidden="true"></div>
```

Высоту даёт `::before` с неразрывным пробелом на строке caption (CSS компонента), так что резерв масштабируется по `.typo-*` вместе с текстом.

## Токены

Все значения — через DS. Полная карта — в шапке `product-card-price-first.css` и в `SKILL.md`. Цвета: `surface-on-highest` (текст), `accent-core` (бренд/название/рубрика на hover), `surface-on-high` (рейтинг), `surface-container-lowest` (плашка медиа, фото умножается на неё; по hover `surface-bright`), `warning-core` (звезда). Теней нет. Бейджи и избранное — внешние компоненты (`badge.css`, `button-favorites.css`).
