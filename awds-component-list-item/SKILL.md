---
name: awds-component-list-item
description: List Item ArrowDS (.list-item).
---

# List-item ArrowDS

Строка списка: слот слева, текст, слот справа. Из неё собираются меню, пункты выпадающего списка, вкладки таббара, строки поиска и плитки выбора вариаций. Общая картина токенов — `arrow-design-system`, регенерация скилла из Figma — `arrow-components-builder`.

Это **кирпич, а не список.** Компонент отвечает за одну строку: её геометрию, состояния и текст. Панель, скролл, роли ARIA у контейнера, навигация стрелками и сам факт выбора — на том, кто список собирает.

## Разметка

```html
<button type="button" class="list-item list-item-transparent list-item--400">
  <span class="list-item__prefix" aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/></svg>
  </span>
  <span class="list-item__content">
    <span class="list-item__title">Алматы</span>
    <span class="list-item__description">Казахстан</span>
  </span>
  <span class="list-item__suffix" aria-hidden="true">
    <svg class="list-item__check" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m4 10 4 4 8-8"/></svg>
  </span>
</button>
```

**Корень — интерактивный элемент**, потому что на нём живут hover / active / focus: `<button>` для действия, `<a>` для перехода. Если строка не кликабельна — тот же класс на `<li>` или `<div>`, но тогда убери `cursor: pointer` на своей стороне.

**Слоты, описание и галочка опциональны.** Минимальная строка — только `__content` с `__title`.

**Текст в суффиксе — `list-item__suffix-text` (с 2.7.0).** Часть `suffix-list`, `content=text` в макете: код страны, единица, короткое значение справа. Кегль строки, по горизонтали отступ `text-gap`, по вертикали `padding` слота, цвет — от слота (ячейка `icon` варианта):

```html
<span class="list-item__suffix" aria-hidden="true"><span class="list-item__suffix-text">+375</span></span>
```

**Иконки слота красятся своей ячейкой, а не цветом текста.** SVG рисуй через `currentColor`: слот получает `color: var(--awds-list-item-icon-color)` от ячейки `icon` варианта, галочка `.list-item__check` — от `icon-check`, шеврон раскрытия `.list-item__chevron` (с 2.1.0, опциональный) — от `chevron`. Встраиваешь list-item в свой компонент и перекрашиваешь пункт подменой аккумуляторов, как `select` у выбранного пункта, — подменяй и `--awds-list-item-icon-color` с `--awds-list-item-chevron`, иначе иконка останется цветом варианта.

**Класс варианта обязателен.** База `.list-item` бесцветна — как `.btn` без `.btn-primary`.

## Варианты

Двенадцать — по числу ролей `list/*` в дизайн-системе. Геометрия у всех одна, отличаются только цвета и то, на что они реагируют. **Исключение — `tabbar` и `tabbar-selected`** (с 2.0.0): вкладка нижней панели, иконка над подписью, одна ступень, size-классы на ней не действуют — см. [list-item-tabbar.md](references/list-item-tabbar.md).

| Класс | Роль токенов | Figma | Когда |
|---|---|---|---|
| `list-item-transparent` | `transparent` | Transparent | Поверх готовой поверхности: попап, карточка, сайдбар. Подсветка только под курсором |
| `list-item-default` | `default` | Default | Невыбранная строка на собственной подложке, текст приглушён |
| `list-item-default-selected` | `default-selected` | Default-selected | Выбранная строка того же списка: подложка та же, текст на полный контраст |
| `list-item-actual-selected` | `actual-selected` | Actual-selected | Текущее, действующее значение: обводка по контуру + акцентный текст |
| `list-item-accent-selected` | `accent-selected` | Accent-selected | Выбор с брендовой заливкой — самый заметный. Его же использует попап `select` |
| `list-item-tabbar` | `tabbar` | Tabbar | Неактивная вкладка нижней панели |
| `list-item-tabbar-selected` | `tabbar-selected` | Tabbar-selected | Активная вкладка нижней панели |
| `list-item-menu` | `menu` | Menu | Пункт меню: при наведении подложка + акцентный текст |
| `list-item-menu-selected` | `menu-selected` | Menu-selected | Текущий пункт меню |
| `list-item-variation` | `variation` | Variaton | Плитка вариации товара: размер, цвет, комплектация; описание по желанию |
| `list-item-variation-img` | `variation` + `variation-img` | Variation-img | Вариация, которую узнают по фотографии: расцветка, принт, комплект |
| `list-item-variation-img-selected` | `variation-selected` + `variation-img` | Variation-img-selected | Выбранная фото-вариация: обводка 2px цвета выбора |
| `list-item-variation-selected` | `variation-selected` | Variation-selected | Выбранная вариация: брендовая заливка и брендовая обводка |
| `list-item-variation-indeterminate` | `variation-indeterminate` | Variaton-indeterminate | Вариация есть, но не в выбранном сочетании (размер не в этом цвете) или выбрана частично |

Полная таблица цветов по состояниям, когда брать и чего избегать — в reference каждого варианта: [transparent](references/list-item-transparent.md), [default](references/list-item-default.md), [default-selected](references/list-item-default-selected.md), [actual-selected](references/list-item-actual-selected.md), [accent-selected](references/list-item-accent-selected.md), [tabbar](references/list-item-tabbar.md), [tabbar-selected](references/list-item-tabbar-selected.md), [menu](references/list-item-menu.md), [menu-selected](references/list-item-menu-selected.md), [variation](references/list-item-variation.md), [variation-img](references/list-item-variation-img.md), [variation-img-selected](references/list-item-variation-img-selected.md), [variation-selected](references/list-item-variation-selected.md), [variation-indeterminate](references/list-item-variation-indeterminate.md).

**Варианты ходят парами** — невыбранный и выбранный: `default` / `default-selected`, `tabbar` / `tabbar-selected`, `menu` / `menu-selected`, `variation` / `variation-selected`, `variation-img` / `variation-img-selected`. Держи пару вместе: смешивать `menu` с `default-selected` значит показывать выбор не тем способом, каким его показывает остальной список.

**Ширина — ось `width` (fill | hug), с 20.11.2026.** По умолчанию строка во всю ширину контейнера (`fill`). Модификатор `.list-item--hug` даёт ширину по содержимому — так стоят плитки размера в ряду мини-карточки товара: «38» шириной 49 px, а не во весь ряд. В Figma это не ось набора, а ширина hug у экземпляра. Имя — как у `table` (`.awds-table--hug`).

```html
<button type="button" role="radio" aria-checked="false" class="list-item list-item-variation list-item--400 list-item--hug">
  <span class="list-item__content"><span class="list-item__title">38</span></span>
</button>
```

**Имена нормализованы.** В Figma фреймы называются «Variaton» (опечатка, пропущена `i`) — в CSS это `variation` и `variation-indeterminate`. Точные подписи из макета лежат в `component.meta.json` → `variants[].figma_label`.

## Переключатель в слоте: checkbox и radio

С 29.09.2026. Строка списка с выбором — фильтр каталога, выбор доставки, пункт мультиселекта — собирается не иконкой-галочкой, а настоящим контролом в `__prefix`:

```html
<label class="list-item list-item-transparent list-item--400">
  <span class="list-item__prefix">
    <span class="checkbox">
      <input class="checkbox__input" type="checkbox" name="brand" value="adidas">
      <span class="checkbox__box"><!-- обе иконки из awds-component-checkbox --></span>
    </span>
  </span>
  <span class="list-item__content"><span class="list-item__title">Adidas</span></span>
</label>
```

Radio — то же с `.radio` из `awds-component-radio`, и у всех строк группы общий `name`.

| Правило | Как сделано | Почему |
| --- | --- | --- |
| Корень — `<label>` | клик по любой точке строки переключает инпут | связь без `for`/`id`; `<button>` вокруг инпута — невалидная разметка |
| Ступень контрола = слот иконки | 800…300 → `square/300` (20px; у 700/800 слот иконки 24px, контрол остаётся 20 — как в макете), 200…50 → `square/200` (16px), мостом от `.list-item--{N}` | высота строки и отступ текста совпадают со строкой с иконкой; класс `.checkbox--{N}` внутри строки не нужен и не действует |
| Выбор не меняет вариант строки | строка остаётся `transparent` / `default` / …, выбор показывает сам контрол | решение владельца 29.09.2026: один язык выбора, без копий правил состояний под `:has(:checked)` |
| Наведение и нажатие — у строки | `.list-item:hover` передаёт контролу ячейки `check-radio/*-hover`, `:active` — `*-active` | курсор над подписью значит то же, что курсор над боксом |
| Кольцо фокуса одно — у строки | `:has(input:focus-visible)` рисует кольцо строки и цвета `-focus` варианта, кольцо бокса снято | label не получает фокус сам; два контура вокруг одного выбора лишние |
| Выключенное — у строки | `:has(input:disabled)` гасит строку на 40%, собственное гашение контрола отменено | иначе 40% от 40% |
| Галочка суффикса не рисуется | `.list-item__check` скрыт, если в префиксе контрол | два знака выбора в одной строке |

Роли ARIA по-прежнему на контейнере: группа чекбоксов — `<fieldset>` с `<legend>` или `role="group"` с подписью; радио — `role="radiogroup"`. Для `tabbar` переключатель в слоте не предусмотрен.

В макете это набор `prefix-list`, значения `content=checkbox` и `content=radio` на всех девяти ступенях: внутри инстанс `checkbox / unselected` или `radio / unselected`, выбранный — свапом на соседний набор.

## Превью в слоте: картинка на подложке

С 30.09.2026. Логотип бренда, фото товара, картинка рубрики — строка подсказки поиска, где
пункт узнают по изображению, а не по иконке:

```html
<a class="list-item list-item-transparent list-item--500" href="/brand/adidas">
  <span class="list-item__prefix list-item__prefix--content-img" aria-hidden="true">
    <span class="list-item__preview list-item__preview--bg-light"><img src="…" alt=""></span>
  </span>
  <span class="list-item__content">
    <span class="list-item__title">Adidas</span>
    <span class="list-item__description">Страница бренда</span>
  </span>
</a>
```

| Ось | Класс | Макет | Что меняет |
| --- | --- | --- | --- |
| размер превью | `__prefix--content-img` | `prefix-list` `content=img` | малое превью, ячейка `rectangle/{N}/img`: 44 · 40 · 36 · 32 · 28 · 20 · 16 |
| | `__prefix--content-preview` | `prefix-list` `content=preview` | крупное превью, ячейка `rectangle/{N}/preview`: 66 · 62 · 54 · 50 · 46 · 38 · 34 |
| подложка | без модификатора | `preview` `bg=default` | `list/preview/bg-default` → `secondary-container-core`: фото товара |
| | `__preview--bg-light` | `bg=light` | `list/preview/bg-light` → `surface-bright`: логотип бренда |
| | `__preview--bg-brand` | `bg=brand` | градиент `surface-chromatic-*` под 45°, как фон шапки |

- **Ячейка слота прижата к верху и к краю**: сверху, снизу и слева `img-padding`, справа —
  обычный `padding` строки, он же зазор до текста. Высота строки растёт под превью.
- **Скругление подложки `border-radius/500`, картинки `/300`** на всех ступенях — так в
  макете, ячейки Size у них нет. Картинка кадрируется `object-fit: cover` (в макете CROP).
- **Размеры 62 и 66 из первой версии макета округлены к шкале** (решение владельца
  30.09.2026): 500 и 600 → 64, остальные ступени — к ближайшему шагу вверх. Ячейки
  `rectangle/{N}/preview` заведены в студии в тот же день.
  С 01.10.2026 (2.4.1) ячейки перенаправлены на полушаги `space-16-5…8-5`: канон размеров —
  часть `suffix-list` в макете. По тем же ячейкам с 2.5.2 стоит образец в слоте вариаций
  ([variation](references/list-item-variation.md)).
- **`alt=""`, слот `aria-hidden`**: имя пункта несёт заголовок, картинка его не дублирует.

## Горизонталь текста — переключается, и не так, как у input

У `input` и `select` отступ текста задаёт **само поле**: нет иконки — `text-gap`, есть — `padding`. Здесь наоборот: отступ несёт **слот**, у которого паддинг со всех сторон.

| С этой стороны | Отступ контента | Кто его даёт |
|---|---|---|
| Слот есть | `0` | сам слот своим `padding` |
| Слота нет | `rectangle-{N}-text-gap` | контент |

Работает через `:has()`, руками ничего включать не надо. Результат для глаза одинаковый, механика другая — и если поправить одну сторону, не тронув правило, строка разъедется.

Взято не по аналогии с `input`: у вложенного компонента `Content List` есть переключатель `Padding`, и в положении `True` он привязан к `rectangle/500/text-gap = 18`.

**В макете это переключается руками — `:has()` в Figma нет.** Мастера нарисованы со
включённым префиксом, поэтому у вложенного `content-list` стоит `padding=off`: отступ даёт
слот. Выключаешь `show-prefix` и `show-suffix` — ставь `padding=on`, иначе текст ляжет
вплотную к краю строки. В CSS этого делать не нужно: там правило срабатывает само.

Промах заметен не сразу: на стенде компонентов 24.09.2026 так стояли все двенадцать
вариантов, и строки выглядели «съехавшими» ровно на `text-gap` (18px у ступени 600).

## Геометрия

Высота не задаётся явно: `2 × padding + line-height`. Совпадает с `awds-component-input` и `awds-component-select` того же размера — в одной форме контрол и строка списка встают ровно.

| Size | Высота | С описанием | padding | icon | rounded | text-gap | Заголовок | Описание |
|---|---|---|---|---|---|---|---|---|
| 800 | 64 | 86 | 20 | 24 | 16 | 22 | 18/24 | 16/20 |
| 700 | 60 | 82 | 18 | 24 | 12 | 20 | 18/24 | 16/20 |
| 600 | 52 | 74 | 16 | 20 | 10 | 18 | 16/20 | 14/20 |
| 500 | 48 | 70 | 14 | 20 | 8 | 18 | 16/20 | 14/20 |
| 400 | 40 | 58 | 10 | 20 | 8 | 16 | 14/20 | 13/16 |
| 300 | 36 | 54 | 8 | 20 | 6 | 14 | 14/20 | 13/16 |
| 200 | 32 | 50 | 8 | 16 | 6 | 14 | 13/16 | 12/16 |
| 100 | 24 | 42 | 4 | 16 | 6 | 10 | 13/16 | 12/16 |
| 50 | 20 | 38 | 2 | 16 | 4 | 8 | 12/16 | 11/16 |

**Проверено числами**, а не глазами: 12 вариантов × 7 размеров = 84 замера геометрии плюс 36 цветовых снимков в headless Chromium, совпадение с макетом до пикселя.

**Зазор заголовок → описание — 2px, фикс на всех размерах.** Это `--awds-space-0-5`, а **не** `rectangle-{N}-gap`: тот идёт 2/2/4/6/6/6/8 и на размере 600 дал бы 8 вместо 2. На 100 и 50 значения случайно совпадают — там ошибку не заметить.

**С описанием иконки остаются у верха, а не центрируются.** В макете корень — `align-items: flex-start`, каждый слот центрует себя сам своим паддингом. Пока описания нет, всё сходится (слот 48 = контент 48 на размере 500) и выглядит как центрирование; с описанием контент вырастает до 70, а слот остаётся 48 и прижат к верху. Это поведение макета, не артефакт вёрстки.

## Состояния

| Состояние | Селектор |
|---|---|
| Rest | `.list-item-{вариант}` |
| Hover | `.list-item-{вариант}:hover:not(:disabled):not([aria-disabled="true"])` |
| Active | `.list-item-{вариант}:active:not(:disabled):not([aria-disabled="true"])` |
| Focus | `.list-item:focus-visible` |
| Disabled | `:disabled`, `[aria-disabled="true"]` |

**Правило `:active` существует не просто так.** У большинства вариантов Active в макете совпадает с Rest, и напрашивается его не писать. Но при нажатии курсор всё ещё висит над строкой, то есть hover активен, — без явного правила фон остался бы серым. Правило именно **отменяет** hover, поэтому оно перечисляет все свойства, которые менял hover.

**Отсечка выключенного — через `:not()`, а не `:enabled`.** Корнем может быть `<li>` или `<a>`, а `:enabled` на не-form-элементах не матчится: правило молча перестало бы работать ровно там, где список собран не на кнопках.

**Кольцо фокуса общее для всех вариантов** — `surface-on-highest`, 2px, как у button / checkbox / radio / switch. Это **не** вариант `input` и `select`, где кольцо своё (`primary-core` при 50%). `outline-offset: var(--awds-focus-offset)` выведен числом: в макете `outline/500 = 9` при `rounded 8`, `outline/600 = 11` при `rounded 10` — радиус кольца ровно `rounded + 1`.

**У каждого варианта четыре правила состояния, и в каждом все семь цветов** — `bg`, `border`, `color`, `description`, `icon-check`, `icon`, `chevron`, у каждого якорь на ячейку своего состояния (`list/{вариант}/{свойство}-{состояние}`). Так с 28.09.2026: ячейки State больше не схлопываются, и правило без строки означало бы, что правка этой ячейки в студии до кода не доедет. Совпадают значения — строки всё равно пишутся.

**У трёх вариантов состояния выглядят одинаково** — `accent-selected`, `menu-selected`, `variation-selected`: ячейки всех четырёх состояний сейчас ведут на те же роли. Строка уже выбрана, подсвечивать нечего. Следствие: на наведение она **не отвечает**, и если по ней можно кликнуть, чтобы снять выбор, сообщи это текстом или иконкой. Развести состояния — правка ячеек в студии, не кода.

## Откуда берутся значения

| Что | Источник | Где живёт |
|---|---|---|
| Цвета состояний | `rgb(var(--*))` inline, своя роль на вариант | `references/list-item-{вариант}.css` |
| Цвет описания | роль `list/default/description` (см. ниже) | `map.state.*.list` |
| Цвет галочки | роль `icon-check` варианта | `map.state.*.list.{роль}.icon-check` |
| Цвет иконок слота | ячейка `icon` варианта → `--awds-list-item-icon-color` на `__prefix` / `__suffix`; не цвет текста | `map.state.*.list.{роль}.icon` |
| Цвет шеврона | ячейка `chevron` варианта → `--awds-list-item-chevron` на `.list-item__chevron` | `map.state.*.list.{роль}.chevron` |
| Кольцо фокуса | `var(--awds-focus-*)`, вариант Inside + Accent | слой `awds-component-focus-selection` |
| Геометрия | `var(--awds-rectangle-{N}-*)` | `map.size.rectangle` |
| Горизонталь без слота | `var(--awds-rectangle-{N}-text-gap)` | Figma: проп `Padding` у `Content List` |
| Зазор заголовок/описание | `var(--awds-space-0-5)` | Figma: `space/0,5`, фикс |
| Типографика | `var(--awds-rectangle-{N}-typography-*)` → `control-{M}` | там же |
| Типографика описания | `var(--awds-rectangle-{N}-description-*)` → `control-{M−1}` | там же |
| Гашение (opacity) | выключенное — `var(--awds-state-opacity-control-disabled)` (40%), включённое — парное `var(--awds-state-opacity-control-enabled)` (100%) | слой State темы, группа `opacity` |

## Размерные модификаторы

| Класс | Высота | Шрифт | Когда |
|---|---|---|---|
| `list-item--50` | 20px | 12/16 | Плотные таблицы, инлайн-подсказки |
| `list-item--100` | 24px | 13/16 | Компактные меню |
| `list-item--200` | 32px | 13/16 | Боковые панели, фильтры |
| `list-item--300` | 36px | 14/20 | Пункт дропдауна под контрол 400 |
| `list-item--400` | 40px | 14/20 | **По умолчанию** — обычные меню и списки |
| `list-item--500` | 48px | 16/20 | Ключевые списки, тач |
| `list-item--600` | 52px | 16/20 | Крупные тач-интерфейсы |
| `list-item--700` | 60px | 18/24 | Строка рядом с полем 700: выпадающий список, меню |
| `list-item--800` | 64px | 18/24 | Строка рядом с полем 800 |

Ширина — 100%: строка тянется на контейнер. 235px в макете — ширина демо-ячейки.

**Внутри выпадающего списка строка на ступень ниже контрола:** у `select--500` пункт — `list-item--400`. Это не описка, а правило семейства (см. `awds-component-select`).

## Пять вещей, которые легко сделать неправильно

1. **Не ставь горизонтальный `padding` контенту руками.** Он переключается через `:has()` от наличия слотов. Прописав его жёстко, получишь двойной отступ там, где слот уже дал свой.
2. **Зазор заголовок/описание — `space-0-5`, не `rectangle-{N}-gap`.** Ошибка не видна на размерах 50 и 100 и вылезает на 600 восемью пикселями вместо двух.
3. **Не центрируй слоты при описании.** `align-items: flex-start` — из макета; иконка у строки с описанием стоит напротив заголовка, а не по центру блока.
4. **Не заменяй `inset box-shadow` на `border`.** Плюс 2px к высоте, и строка перестаёт совпадать с input и select того же размера.
5. **Не смешивай варианты из разных пар.** Невыбранный `menu` рядом с выбранным `default-selected` — два разных языка выбора в одном списке.

## Доступность

- **Роли задаёт контейнер, а не строка.** Меню — `role="menu"` + `role="menuitem"`; список выбора — `role="listbox"` + `role="option"` с `aria-selected`; вкладки — `aria-current="page"`. Компонент их не проставляет: одна и та же строка живёт в разных списках.
- **Выбор объявляй программно, а не только цветом.** Во всех «selected»-вариантах выбор передаётся заливкой или контрастом текста; без атрибута для чтения с экрана он не существует.
- Кликабельная строка должна быть `<button>` или `<a>` — тогда клавиатура и чтение с экрана работают сами.
- Декоративная иконка в слоте → `aria-hidden="true"`. Если иконка несёт смысл (статус, «выбрано»), дай ей текстовую подпись.
- Фокус виден при входе с клавиатуры (`:focus-visible`), кольцо вписано в бокс строки.
- **Толщина рамки — ячейка, а не литерал** (26.09.2026). Невыбранные варианты берут `size/outline/offset` (1px, хайрлайн), выбранные — `size/outline/width` (2px): жирная обводка и есть главный признак выбора. Аккумулятор `--awds-list-item-border-width`, рамка рисуется `inset box-shadow`, поэтому толщина не влияет на высоту строки. До этого во всех двенадцати вариантах стояло `1px` числом, и выбранная строка отличалась от невыбранной только цветом.
- Размеры 50 и 100 (20 и 24px) меньше тач-минимума — только для мыши и плотных таблиц.
- Disabled гасится `opacity: 40%` — контраст заведомо ниже AA. Рядом нужен текст-причина, а не только серость.

**Где роли не дотягивают до 4.5:1** (посчитано, не на глаз; это свойство токенов, а не вёрстки).
Пересчитано 25.09.2026 после того, как студия перевела часть ячеек на другие роли, а палитра
сдвинулась — прежние замеры (3.69 / 3.95 / 2.06) относились к старым значениям и больше не верны:

| Вариант | Что | Контраст |
|---|---|---|
| — | с 20.11.2026 выбранные варианты проходят, см. ниже | — |

**20.11.2026:** текст, описание, иконки, галочка и шеврон `menu-selected`, `tabbar-selected` и
`actual-selected` переведены в студии с `accent-core` на `accent-container-on-highest`. Было 3.93
(корень) и 4.12 (shopotam) на `secondary-container-core`, 4.28 и 4.49 на белом; стало 5.10–5.70.
Тёмный островок shopotam — 4.45. Замер и причина — `references/list-item-actual-selected.md`, «Контраст».
Абзац ниже — замеры 25.09.2026, до этой правки.

Что теперь проходит: заголовок `default` в Rest — **4.96:1** (роль уехала на `secondary-container-on-high`),
описание `transparent` и `variation-indeterminate` — **5.41:1** (та же причина), `actual-selected` в Rest
на прозрачном фоне — **4.61:1**.

**26.09.2026 описание догнало заголовок.** Владелец перевёл на `secondary-container-on-high` шесть ячеек:
`unselected/description-rest`, `unselected-variation/description-{rest,focus,active}` и
`indeterminate-variation/description-{rest,active}`. Приглушённого описания в покое больше нет нигде:
было 2.78:1 на светлой теме и 3.15:1 на тёмной, стало 4.96:1 и 8.13:1. Приём «ещё не выбрано» держался
на цвете текста и не проходил по контрасту — теперь невыбранность показывают фон и галочка, а не
блёклая подпись.

## Три находки в макете и токенах

**1. Описание красится ролью `list/default/description`, а не собственной ролью варианта.** Проверено в четырёх независимых ячейках (Transparent Rest; Variaton Rest, Hover и Focus). Следствие: цвет описания **меняется по состоянию**. С 26.09.2026 у `unselected` он одинаков во всех состояниях (`secondary-container-on-high`), а у `unselected-variation` и `indeterminate-variation` на наведении уходит в `focus-container-on-high` (роль `focus`, с 29.09.2026 — не бренд). Исключение: `variation-selected` использует свои роли. Реализовано как в макете.

**2. В репозитории токенов битый алиас.** У `list/default/border` в состоянии Hover стоит `{form-control.secondary.dim}` — такого пути нет, у `form-control` нет варианта `secondary`. Макет рендерит `#ededed`, что ровно равно `role.secondary.dim`: похоже на опечатку неймспейса. Взято по значению; после правки токенов достаточно перегенерировать скилл.

**3. У `variation-selected` в ячейке Rest включён `focus-selection/outlineShow`** со значением `outlineVariant` = `primary-core` — тем же цветом, что и рамка. Трактовано как задублированный контур: в CSS рамка одна, второго кольца не добавляем, иначе получилось бы две обводки.

## Storybook

Открой [references/preview.html](references/preview.html) локально (`file://`) — переключатель варианта, матрица 7 размеров × 5 состояний, все двенадцать вариантов рядом на одном размере, пример в панели дропдауна, переключатели слотов, описания, темы и мода скругления, живые замеры computed px.

Зеркала состояний (`.is-hover`, `.is-focus`, `.is-active`) генерируются ACB из того же `component-token-map.json`, что и сами варианты, и лежат в инлайновом `<style>`: на `file://` прочитать правила из подключённых CSS нельзя.

## Refresh

```
обнови awds-component-list-item под Figma
```

ACB зайдёт в Figma по сохранённым ссылкам (см. `component.meta.json`), вытащит актуальные variable_defs по всем двенадцати фреймам, сравнит со снапшотом, покажет diff и обновит CSS + preview. Документация (этот файл и `list-item-*.md`) — не трогается.

## Алгоритм использования

1. Выбери вариант по таблице выше — и сразу его пару, если в списке бывает выбранное состояние.
2. Возьми разметку из reference варианта; выбери корень — `<button>`, `<a>` или неинтерактивный `<li>`.
3. Подключи `references/list-item-{вариант}.css` — файлы самодостаточны, база в них одинакова, можно подключить только нужные.
4. Убедись, что на странице есть DS-токены (`--awds-rectangle-*`, `--awds-space-*`, `--awds-opacity-*`, `--awds-font-*`) и сайтовый `css-variables.css` с ролями под классом `.theme-default.theme-light` на `<html>`.
5. Поставь класс варианта и размерный модификатор (`list-item--{N}`; без него действует 400).
6. Роли ARIA, состояние выбора и навигацию с клавиатуры задай на контейнере списка — компонент их не проставляет.

## Соседние компоненты

- **[awds-component-select](../awds-component-select/SKILL.md)** — нативный выпадающий список. Его раскрытая панель построена по тому же макету `◆ / Dropdown`, а пункт внутри — эта же строка на ступень ниже размера контрола; выбранный пункт оформлен как `accent-selected`.
- **[awds-component-input](../awds-component-input/SKILL.md)** — текстовое поле. Та же shape-шкала `rectangle`, та же высота при равном размере, но горизонталь текста переключается зеркально (см. выше).
- **[awds-component-checkbox](../awds-component-checkbox/SKILL.md)**, **[awds-component-radio](../awds-component-radio/SKILL.md)** — если в строке нужен настоящий переключатель, он кладётся в слот `__prefix`, а не рисуется иконкой. Как строка с ним работает — раздел «Переключатель в слоте».
- **[awds-component-table](../awds-component-table/SKILL.md)** — для табличных данных с колонками. Список — это одна колонка смысла, таблица — несколько; не растягивай строку списка до таблицы.
