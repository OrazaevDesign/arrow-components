---
name: awds-component-input
description: Input ArrowDS (.input).
---

# Input ArrowDS

Текстовое поле: нативный `<input>` внутри контейнера-рамки — размеры, цвета и типографика берутся из токенов DS, ничего не хардкодится. См. скилл `arrow-design-system` для общей картины токенов и `arrow-components-builder` для регенерации этого скилла из Figma.

## Разметка

```html
<label for="email">Электронная почта</label>
<span class="input input-default input--400">
  <input class="input__field" id="email" type="email" placeholder="you@example.com">
</span>
```

Подпись — **снаружи** компонента: `<label for>` должен ссылаться на настоящее поле, а в макете подписи нет. Оборачивать контейнер в `<label>` не нужно — клик по рамке и так ставит курсор в поле.

Варианты с иконками, несколькими иконками в слоте и выключенным полем — в [references/input-default.md](references/input-default.md).

## Откуда берутся значения

| Что | Источник | Где живёт |
|---|---|---|
| Цвета состояний (bg/border/текст/placeholder/иконка) | роли `rgb(var(--secondary-container-*))`, `rgb(var(--primary-container-*))`, `rgb(var(--surface-bright))` inline, с якорем ячейки в той же строке | `references/input-{вариант}.css` |
| Кольцо фокуса | `var(--awds-focus-color)` (= `surface-on-highest`), вариант Outside + Default, как у кнопок; до 03.12.2026 было `--awds-focus-color-muted` (Formcontrol, брендовое при 50%) | слой `awds-component-focus-selection` |
| Толщина рамки | `var(--awds-space-px)` (шаг `outline/offset`, 1px) у всех тонов, включая contrast, во всех состояниях | `references/input-{вариант}.css` |
| Геометрия (padding/icon/rounded) | базовые шкалы `var(--awds-space-*)`, `var(--awds-rounded-border-radius-*)` | ячейки `rectangle/{N}/*`, цель в `component-token-map.json` → `map.size.rectangle` |
| Горизонтальный отступ текста | `var(--awds-space-*)` по ячейке `rectangle/{N}/text-gap`, а со слотом — по `rectangle/{N}/padding` | Figma: ось `padding-icon` у части `. / content-input` |
| Типографика | `var(--awds-control-font-size-{M})` и парные line-height / letter-spacing | ячейка `rectangle/{N}/typography` ведёт на `control-{M}` |
| Гашение (opacity) | выключенное — `var(--awds-opacity-40)` (ячейка `opacity/control/disabled`), включённое — парное `var(--awds-opacity-100)` (ячейка `opacity/control/enabled`) | слой State темы, группа `opacity` |
| Базовая палитра | RGB-триплеты ролей `--{role}` | `css-variables.css` сайта |

**Промежуточный слой `--awds-input-*` в DS НЕ существует.** Внутри CSS вариантов есть приватные `--awds-input-*` accumulators, но они scope'нуты только на компонент. Подробнее — [arrow-components-builder/references/component-skill-contract.md](../arrow-components-builder/references/component-skill-contract.md).

## Размерные модификаторы

| Класс | Высота | Шрифт | Когда |
|---|---|---|---|
| `input--50` | 20px | 12/16 | Инлайн-правка в плотной таблице |
| `input--100` | 24px | 13/16 | Компактные фильтры |
| `input--200` | 32px | 13/16 | Панели, боковые фильтры |
| `input--300` | 36px | 14/20 | Плотные формы |
| `input--400` | 40px | 14/20 | **По умолчанию** — обычные формы |
| `input--500` | 44px | 16/20 | Поиск, ключевые поля |
| `input--600` | 52px | 16/20 | Тач-интерфейсы, крупные формы |
| `input--700` | 60px | 18/24 | Крупная форма рядом с кнопкой `btn--700` |
| `input--800` | 64px | 18/24 | Поле в одну строку с кнопкой `btn--800`: поиск или подписка на главной |

Высота не задаётся явно — она равна `2 × padding + line-height` и совпадает со слотами и без них (на каждом размере иконка равна line-height). Ступени 700 и 800 совпадают по высоте с кнопкой тех же ступеней (решение владельца 30.11.2026), чтобы поле и кнопка вставали в один ряд. Отступ текста без иконки (`text-gap`) на них 20 и 22 px: padding + 2, как на 600. Ширина — `100%`; 320px в макете это ширина демо-фрейма, а не свойство компонента.

## Пять вещей, которые легко сделать неправильно

1. **Padding — на слотах, а не на контейнере.** Так в auto-layout макета: «край → иконка» даёт padding слота, «иконка → текст» — padding поля. Перенесёшь padding на контейнер — при иконке зазор удвоится.
2. **Горизонтальный отступ текста — `text-gap`, если с этой стороны нет иконки.** Не тот же `padding`: у голого текста от края до буквы должно быть больше воздуха, чем от иконки до буквы. `text-gap` шире — 18/18/16/14/14/10/8 против `padding` 16/14/10/8/8/4/2. Переключается **по стороне** (`:has(> .input__prefix)` / `:has(> .input__suffix)`), потому что поле с одной иконкой — самый частый случай. Вертикаль всегда `padding`, высота не меняется.
3. **Типографика — шкала `control`, не `typography`.** Figma даёт `font-size/600 = 16` при `line-height/600 = 20`; у `typography-600` line-height 26. Ячейка `rectangle/{N}/typography` ведёт на нужный `control-{M}`, и после перевода на цели в CSS стоит сам `control-{M}` — из какой ячейки он пришёл, говорит якорь `#cell` в той же строке.
4. **Фокус тёмный, как у кнопок.** Кольцо — `var(--awds-focus-color)` = `surface-on-highest`, 2px с зазором 1px; рамка в фокусе у default, light, success, error, autofill, clean — тоже `surface-on-highest`, 1px. До 03.12.2026 кольцо было брендовым `primary-core` при 50%, рамка — `focus-dim`: на теме 4Partners брендовый цвет жёлтый, и на белом фокус почти не читался.
5. **Фокус гасит hover через `:not(:focus-within)`, а не порядком правил.** `:has()` в hover-селекторе поднимает специфичность выше, чем у `:focus-within`, — без `:not()` наведение на сфокусированное поле подменяло бы тёмную рамку фокуса серой.

## Выбор в префиксе: код страны, валюта, единица (с 1.4.0)

Короткий выбор, который живёт в префиксе поля: код страны у телефона, валюта у суммы. В макете это две готовые части: префикс `/ prefix-input / button` — ghost-кнопка во всю высоту поля с флагом в слоте `ic-color` и шевроном в `ic-b`, — и панель `/ dropdown` со строками `list-item` на ступень ниже поля. Образец открытого состояния — «🖥️ arrow ↪ 4partners», фрейм `lead-form · phone · open`.

```html
<span class="input input-contrast input--800">
  <span class="input__prefix">
    <button type="button" class="input__picker" popovertarget="phone-country"
            aria-haspopup="listbox" aria-expanded="false"
            data-label="Код страны" aria-label="Код страны: Россия +7">
      <img src="flag-ru.svg" alt="">
      <svg class="input__picker-chevron" viewBox="0 0 20 20" aria-hidden="true">…</svg>
    </button>
  </span>
  <input class="input__field" type="tel" placeholder="+7 (000) 000-00-00" data-mask="+7 (000) 000-00-00" aria-label="Телефон">
  <input type="hidden" name="phone_country" value="RU">
  <div class="input__menu" id="phone-country" popover>
    <div class="input__options" role="listbox" aria-label="Код страны">
      <button type="button" role="option" class="list-item list-item-accent-selected list-item--700"
              aria-selected="true" tabindex="-1" data-value="RU" data-mask="+7 (000) 000-00-00">
        <span class="list-item__prefix" aria-hidden="true"><img src="flag-ru.svg" alt=""></span>
        <span class="list-item__content"><span class="list-item__title">Россия</span></span>
        <span class="list-item__suffix" aria-hidden="true"><span class="list-item__suffix-text">+7</span></span>
      </button>
      <!-- остальные строки — list-item-transparent, aria-selected="false" -->
    </div>
  </div>
</span>
```

- **Почему кнопка и popover, а не нативный `<select>`.** Панель как в макете нативный список рисует только в Chromium (`appearance: base-select`), в Safari и Firefox открывается системный. Выбор владельца 03.12.2026 — панель по макету во всех браузерах.
- **Нажимается весь префикс (с 1.6.0).** Кнопка `.input__picker` — часть `/ prefix-input / button`: отступ ступени со всех сторон и высота поля, у `input--800` это 88×64. Отступы слота переходят в кнопку, у самого слота их нет. Цвет шеврона — ghost-кнопки (`surface-on-high`, под курсором и в фокусе `surface-on-highest`), кольцо фокуса внутрь кнопки со скруглением ступени поля. До 1.6.0 нажимались только флаг и шеврон, 48×24.
- **Что делает браузер.** `popover` (Baseline 2024) + `popovertarget`: открытие по кнопке, закрытие по Esc и щелчку мимо, возврат фокуса на кнопку — без скрипта.
- **Что делает `input-picker.js`.** Ставит панель под поле (над ним, если снизу нет места) через три переменные на панели: `--input-menu-top`, `--input-menu-left`, `--input-menu-width`. Ведёт `aria-expanded` и разворот шеврона, двигает фокус по строкам стрелками, Home и End. При выборе меняет `aria-selected` и тон строки, флаг и `aria-label` кнопки, плейсхолдер поля (`data-mask`; у поля с постоянной маской — её шаблон) и скрытое значение (`data-value`). Шлёт `input-picker-change` на кнопке. Подключить один раз; новую разметку — `awdsInputPickerInit(root)`.
- **Панель — потомок `.input`.** Ступень она берёт у поля селектором `.input--{N} .input__menu`, переменные объявлены на самой панели — поэтому на неё действует свой режим скругления: поля и скругление — `dropdown/{N}`, фон `surface-bright`, тень `elevation-3`, ширина ровно по полю. Высота не ограничена, как у `select`: потолок 320 в макете — голое число без ячейки.
- **Режим скругления панель наследует от поля.** Поле в `rounded-rounded` дало бы панели и строкам скругление «таблеткой» (52). В макете режим ставится точечно, на экземпляр поля, а `/ dropdown` остаётся в обычном режиме, поэтому на панель — `rounded-smooth` (`<div class="input__menu rounded-smooth" …>`).
- **Строки — `list-item` на ступень ниже поля**, как пункты `select`: у `input--800` — `list-item--700`. Выбранная — `list-item-accent-selected`, остальные — `list-item-transparent`. Код справа — `list-item__suffix-text` (list-item с 2.7.0). Без обёрток `<li>`: строки — кнопки прямо в `role="listbox"`.
- **Маска номера — постоянная, `input-mask.js`** (раздел ниже). При выборе страны поле получает её шаблон из `data-mask` строки, введённые цифры перекладываются в него. Проверку номера на сервере подключает разработка.

## Постоянная маска ввода (с 1.5.0)

Шаблон в атрибуте `data-mask` поля, «0» — место цифры: `data-mask="+7 (000) 000-00-00"`. Маска не пропадает при вводе, в отличие от плейсхолдера:

- в фокусе в поле сразу стоит начало шаблона до первой цифры («+7 (»), стереть его нельзя;
- цифры встают на места нулей, скобки, пробелы и дефисы подставляются сами;
- незаполненный остаток виден цветом плейсхолдера, слой `.input__mask`. Пустое поле без фокуса показывает весь шаблон;
- Backspace на знаке шаблона стирает предыдущую цифру;
- вставка «+7 905…», «8 905…» и «905…» раскладывается одинаково.

Слой `.input__mask` создаёт `input-mask.js`, разметку писать не нужно. Введённая часть в слое прозрачная и набрана тем же шрифтом, поэтому остаток встаёт ровно за последней цифрой даже при пропорциональных цифрах. Поле в обёртку не прячется: правила тонов ищут `.input__field` прямым потомком `.input`. Поэтому левый край и ширину поля скрипт кладёт в `--input-mask-left` и `--input-mask-width`. Атрибут `placeholder` скрипт снимает, а текст из него переносит в `aria-label`, если подписи нет. Без скрипта остаётся обычный плейсхолдер.

Сменить шаблон — новый `data-mask` и `awdsInputMaskRefresh(field)`. Так делает `input-picker.js` при выборе страны. Новая разметка — `awdsInputMaskInit(root)`.

## Доступность

- Поле остаётся нативным: клавиатура, автозаполнение, типы (`email`, `tel`, `search`), отправка формы работают сами.
- Подпись обязательна: `<label for>` снаружи либо `aria-label` на самом `<input>`. Placeholder подписью не считается — он исчезает при вводе.
- Фокус виден при любом способе входа в поле (`:focus-within`); кольцо стоит **в 1px от рамки**, не вплотную.
- Декоративная иконка в слоте → `aria-hidden="true"`. Кликабельная (очистить, показать пароль) → внутри слота настоящий `<button type="button" aria-label="…">`, без `aria-hidden`.
- Disabled гасится `opacity: var(--awds-opacity-40)` (ячейка `opacity/control/disabled`) на всей обёртке — макетное поведение, контраст в этом состоянии заведомо ниже AA. Рядом нужен текст-причина, а не только серость.
- Размеры 50 и 100 (высота 20 и 24px) меньше тач-минимума — только для мыши и плотных таблиц.

## Варианты

Выбор варианта — от **фона, на котором стоит поле**, а не от важности поля:

| Вариант | Класс | Фон в покое | Когда |
|---|---|---|---|
| **default** | `.input-default` | `secondary-container-core` — серый | Поле на белой странице |
| **light** | `.input-light` | `surface-bright` — белый | Поле на сером блоке: карточка, панель фильтров, модалка |
| **clean** | `.input-clean` | `surface-bright`, рамка в цвет фона | Поле на сером блоке без лишней линии: рамка в цвет фона, на hover темнеет фон, рамка проявляется только в фокусе |
| **contrast** | `.input-contrast` | прозрачный, рамка `secondary-on` | Контурное поле, как checkbox / radio / switch contrast: рамка 1px `secondary-on` (светлая тема — почти чёрная, тёмная — светлая), фон прозрачный, в фокусе рамка остаётся контурной |
| **success** | `.input-success` | `success-container-core` — зелёный | Значение прошло валидацию |
| **error** | `.input-error` | `error-container-core` — красный | Значение не прошло валидацию |
| **autofill** | `.input-autofill` | `tertiary-container-core` — синий | Значение подставил браузер, а не пользователь |
| **ghost** | `.input-ghost` | прозрачный | Границу задаёт окружение: ячейка таблицы, инлайн-правка |
| **secondary** | `.input-secondary` | `secondary-core`, рамка в цвет фона | Второстепенное поле: фильтр, служебный ввод |

**success / error / autofill — это состояния значения**, а не виды контрола: класс вешается и снимается по ходу валидации. У `error` цвета мало — нужны `aria-invalid` и текст причины (см. [input-error.md](references/input-error.md)).

**Три варианта ведут себя не как все**, и это сверено по ячейкам макета:

- **ghost** — на hover **ничего не подсвечивается** (в макете rest / hover / active одинаково прозрачны), поэтому правило hover в CSS отсутствует намеренно. Не годится как единственное поле формы: не видно, куда писать.
- **secondary** — hover меняет **фон**, а не рамку (рамка в цвет фона), рамка в фокусе остаётся `secondary-core`. Кольцо фокуса с 03.12.2026 у всех вариантов одно — тёмное `surface-on-highest`; раньше тёмным оно было только у secondary.
- **clean** — как light, но рамка в цвет фона: на hover темнеет **фон** (`surface-surface`), рамка проявляется только в фокусе — тёмной `surface-on-highest`. Тон заведён 30.11.2026.
- **contrast** — контурное поле: фон прозрачный (`extended-transparent`), рамка 1px `secondary-on`; на hover рамка `secondary-on-dim`, в фокусе рамка остаётся `secondary-on`, фокус показывает кольцо. Тон заведён 01.12.2026, как у checkbox / radio / switch; до 03.12.2026 рамка была 2px (шаг `outline/width`).

У остальных вариантов при фокусе подсветка (зелёная / красная / синяя / серая) **полностью уступает фокусной**: фон уходит в `focus-container-base`, рамка — в `surface-on-highest`. Текст, плейсхолдер и иконки с 03.12.2026 остаются ролями тона, как в покое (раньше — `focus-container-on-*`, коричневые на теме 4Partners). Фокус важнее статуса значения, но цвет текста статус сохраняет.

Цвета живут на классе варианта, база `.input` бесцветна (как `.btn` / `.btn-primary` у кнопки), поэтому класс варианта обязателен: `class="input input-default input--400"`.

## CSS-файлы

| Вариант | Файл | Reference |
|---|---|---|
| default | `references/input-default.css` | [input-default.md](references/input-default.md) |
| light | `references/input-light.css` | [input-light.md](references/input-light.md) |
| clean | `references/input-clean.css` | [input-clean.md](references/input-clean.md) |
| contrast | `references/input-contrast.css` | [input-contrast.md](references/input-contrast.md) |
| success | `references/input-success.css` | [input-success.md](references/input-success.md) |
| error | `references/input-error.css` | [input-error.md](references/input-error.md) |
| autofill | `references/input-autofill.css` | [input-autofill.md](references/input-autofill.md) |
| ghost | `references/input-ghost.css` | [input-ghost.md](references/input-ghost.md) |
| secondary | `references/input-secondary.css` | [input-secondary.md](references/input-secondary.md) |

Каждый файл **самодостаточен**: содержит базу `.input` (побайтово одинаковую) + 7 размеров + свой блок варианта + reduced-motion. Подключается только нужный вариант; если нужны оба — оба файла, дублирующаяся база безвредна.

## Storybook

Открой [references/preview.html](references/preview.html) локально (`file://`) — матрица размеров × состояний, переключатели варианта, слотов (в т.ч. «две иконки, как в макете»), содержимого, темы и мода скругления, оба варианта рядом на серой подложке и живая форма с рабочим фокусом.

## Refresh

При изменении токенов в Figma:

```
обнови awds-component-input под Figma
```

ACB зайдёт в Figma по сохранённым ссылкам обоих вариантов (см. `component.meta.json`), вытащит актуальные variable_defs, сравнит со снапшотом, покажет diff и обновит CSS + preview. Документация (этот файл и все `input-{вариант}.md`) — не трогается.

## Алгоритм использования

1. Возьми разметку из [references/input-default.md](references/input-default.md) и заведи подпись через `<label for>`.
2. Подключи CSS нужного варианта (`input-{вариант}.css`) — один раз глобально.
3. Убедись, что на странице есть DS-токены (`--awds-space-*`, `--awds-rounded-*`, `--awds-control-*`, `--awds-opacity-*`, `--awds-font-*`) и сайтовый `css-variables.css` с цветовыми ролями под классом `.theme-default.theme-light` на `<html>`.
4. Поставь класс варианта (`input-default`, `input-error`, …) — без него поле останется бесцветным, — размерный модификатор `.input--{N}` (если не указан, действует 400) и правильный `type`.
5. Ширину задай контейнеру-родителю: поле тянется на 100%.

## Соседние компоненты

- **[awds-component-input-combi](../awds-component-input-combi/SKILL.md)** — то же поле, но подпись живёт **внутри** рамки и уезжает наверх при вводе. Отдельный компонент Figma, а не вариант этого: своя разметка (метка в обёртке `__body`), четыре размера вместо семи и своя ось `combi`-токенов. Палитра общая, поэтому цвета совпадают — но смешивать два способа подписи в одной форме не стоит.
- **`Input Inline / *`** — в Figma ещё один **отдельный** компонент семейства, а не вариант этого. Сюда не входит; понадобится — заводится своим скиллом.
- **[awds-component-checkbox](../awds-component-checkbox/SKILL.md)**, **[awds-component-radio](../awds-component-radio/SKILL.md)**, **[awds-component-switch](../awds-component-switch/SKILL.md)** — остальные контролы форм. Они на shape `square` и палитре `check-radio/*`; input — на `rectangle` и `form-control/*`.
- **[awds-component-button](../awds-component-button/SKILL.md)** — тот же shape `rectangle`, поэтому кнопка рядом с полем одного размера совпадает по высоте и скруглению.
