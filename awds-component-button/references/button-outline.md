# Button / Outline

**Figma:** [470rar5EfRm4n14vHMXbpc → node 1523:23380](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1523-23380)

Контурная кнопка: в покое без фона, обводка и текст тёмные (`secondary-on`). Под курсором, в фокусе и при нажатии выглядит ровно как Primary, с его свечением. Решение владельца 28.11.2026.

Обводка и текст в покое взяты из `secondary-on`, а не из цвета бренда: у части сайтов `primary` жёлтый, и подпись брендовым цветом на белом фоне не читается. Модификаторы `btn--hover-addition` и `btn--hover-accent` работают на outline так же, как на остальных вариантах: в покое контур, под курсором тон модификатора.

Всё на токенах. Цвета → роли `rgb(var(--secondary-on))`, `rgb(var(--extended-transparent))` и `rgb(var(--primary-*))` inline в селекторах (RGB-триплеты сайта); размеры → семантические shape-токены `var(--awds-rectangle-{N}-*)` (маппинг из `component-token-map.json`, определены в css-global); фокус → `rgb(var(--surface-on-highest))`; disabled → `var(--awds-state-opacity-control-disabled)`. Реальную палитру задаёт сайт через `css-variables.css`; базовые шкалы и шрифт — блок `arrowds-css`.

---

## HTML

### Только текст
```html
<button class="btn btn-outline btn--400" type="button">
  Текст кнопки
</button>
```

### Иконка слева
```html
<button class="btn btn-outline btn--400" type="button">
  <svg width="20" height="20" aria-hidden="true"><!-- icon --></svg>
  Текст кнопки
</button>
```

### Иконка справа
```html
<button class="btn btn-outline btn--400" type="button">
  Текст кнопки
  <svg width="20" height="20" aria-hidden="true"><!-- icon --></svg>
</button>
```

### Только иконка (квадратная)
```html
<button class="btn btn-outline btn--400 btn--icon-only" type="button" aria-label="Действие">
  <svg width="20" height="20" aria-hidden="true"><!-- icon --></svg>
</button>
```

### Состояние загрузки

Контент в `.btn__content` гасится `opacity: 0` (`--awds-opacity-0`), а не `visibility: hidden`: ширина кнопки и её доступное имя сохраняются, `visibility` выкинул бы подпись из дерева доступности. Погашенная подпись не ловит курсор и не выделяется (`pointer-events: none`, `user-select: none`). Поверх абсолютно центрируется кольцо `awds-component-progress`: классы компонента вешаются на тот же `<svg>`, что и слот `.btn__progress`. Кнопка сообщает ему только размер и цвет (`--awds-progress-size` = `--awds-btn-icon`, `--awds-progress-color` = `--awds-btn-color`) — своего спиннера у неё нет.

```html
<button class="btn btn-outline btn--400 btn--loading" type="button" aria-busy="true" aria-disabled="true">
  <span class="btn__content">Загрузка…</span>
  <svg class="btn__progress progress progress-circular progress--indeterminate"
       viewBox="0 0 24 24" aria-hidden="true">
    <circle class="progress-circular__arc" cx="12" cy="12" r="10" pathLength="100"/>
  </svg>
</button>
```

**`aria-disabled`, а не `disabled`.** `disabled` уносит фокус с кнопки, которую только что нажали с клавиатуры: фокус падает на `<body>`, и после ответа пользователь начинает обход страницы сначала. `aria-disabled="true"` оставляет кнопку в фокусе и в порядке обхода, а скринридер объявляет её недоступной и занятой (`aria-busy`). Клик мышью отсекает CSS (`.btn[aria-disabled="true"]` → `pointer-events: none`), но Enter и Space на `<button>` по-прежнему вызывают `click` — обработчик обязан сам выйти, пока кнопка занята:

```js
btn.addEventListener("click", (e) => {
  if (btn.getAttribute("aria-disabled") === "true") return;
  // …
});
```

Нативный `disabled` допустим, когда фокус после нажатия не важен: форма отправляется и страница уходит, окно закрывается, фокус всё равно переедет. Вид у обоих вариантов одинаковый — правило загрузки держит непрозрачность 100 % и при `:disabled`, и при `[aria-disabled="true"]`.

### Как ссылка
```html
<a class="btn btn-outline btn--400" href="/action">
  Текст кнопки
</a>
```

---

## CSS — модель токенов

Полный код — `references/button-outline.css`. Три уровня: site colors / семантические shape size-токены → приватные аккумуляторы `--awds-btn-*` → CSS-свойства в `.btn`.

### Base (`.btn`)
Аккумуляторы заполняются дефолтами размера 400; size-класс и вариант переопределяют их:

```css
.btn {
  /* size-дефолты (= 400) */
  --awds-btn-padding: var(--awds-size-rectangle-400-padding);
  --awds-btn-fs:      var(--awds-size-rectangle-400-typography);
  /* … */
  box-sizing: border-box;
  padding-block: var(--awds-btn-padding);
  padding-inline: calc(var(--awds-btn-padding) + var(--awds-btn-gap));
  gap: var(--awds-btn-gap);
  border-radius: var(--awds-btn-rounded);
  background: linear-gradient(to right, var(--awds-btn-chroma, var(--awds-btn-bg)), var(--awds-btn-bg));   /* база; у primary/addition/accent — радиальное свечение, см. «Заливка» */
  /* border: 0 гасит дефолтный бордер нативного <button> (иначе вылезает UA-обводка
     ~1.7px → дробная высота). Обводку рисуем inset box-shadow — не влияет на размер
     (border при auto-height добавляет к нему). Inside-stroke как в Figma. */
  appearance: none;
  border: 0;
  box-shadow: inset 0 0 0 1px var(--awds-btn-border);
  color: var(--awds-btn-color);
  font-family: var(--awds-font-family-system);
  font-weight: var(--awds-font-weight-semibold);
}
.btn:disabled       { opacity: var(--awds-state-opacity-control-disabled); }
.btn:focus-visible  { outline: var(--awds-focus-width) solid var(--awds-focus-color); outline-offset: var(--awds-focus-offset); }
```

### Size (`.btn--{N}`)
Заполняет size-аккумуляторы семантическими shape-токенами (`map.size.rectangle.{N}`, определены в css-global):

```css
.btn--400 {
  --awds-btn-padding: var(--awds-size-rectangle-400-padding);
  --awds-btn-gap:     var(--awds-size-rectangle-400-gap);
  --awds-btn-rounded: var(--awds-size-rectangle-400-rounded);
  --awds-btn-icon:    var(--awds-size-rectangle-400-icon);
  --awds-btn-fs:      var(--awds-size-rectangle-400-typography);
  --awds-btn-lh:      var(--awds-control-line-height-400);
  --awds-btn-ls:      var(--awds-control-letter-spacing-400);
}
```

### Variant (`.btn-outline`)
Заполняет цветовые аккумуляторы inline-ролями, по состоянию:

```css
.btn-outline               { --awds-btn-bg: rgb(var(--extended-transparent)); --awds-btn-border: rgb(var(--secondary-on)); --awds-btn-color: rgb(var(--secondary-on)); }
.btn-outline:hover         { --awds-btn-bg: rgb(var(--primary-dim));  --awds-btn-border: rgb(var(--primary-dim)); --awds-btn-color: rgb(var(--primary-on)); }
.btn-outline:focus-visible { --awds-btn-bg: rgb(var(--primary-core)); }
.btn-outline:active        { --awds-btn-bg: rgb(var(--primary-core)); --awds-btn-chroma: rgb(var(--primary-core)); /* плоский */ }
```

---

## Размеры (map.size.rectangle)

| size | padding | gap | icon | rounded | typography |
|---|---|---|---|---|---|
| 50  | space-0-5 | space-0-5 | space-4 | rounded-50  | control-200 |
| 100 | space-1   | space-0-5 | space-4 | rounded-100 | control-300 |
| 200 | space-2   | space-1   | space-4 | rounded-200 | control-300 |
| 300 | space-2   | space-1-5 | space-5 | rounded-300 | control-400 |
| 400 | space-2-5 | space-1-5 | space-5 | rounded-400 | control-400 |
| 500 | space-3-5 | space-1-5 | space-5 | rounded-500 | control-600 |
| 600 | space-4   | space-2   | space-5 | rounded-600 | control-600 |

---

## Состояния

| Состояние | `--awds-btn-bg` | `--awds-btn-chroma` | `--awds-btn-border` | `--awds-btn-color` |
|---|---|---|---|---|
| Rest    | `--extended-transparent` | `--extended-transparent` | `--secondary-on` | `--secondary-on` |
| Hover   | `--primary-dim`  | `--primary-chroma` | `--primary-dim`  | `--primary-on` |
| Focus   | `--primary-core` | `--primary-chroma` | `--primary-core` | `--primary-on` |
| Active  | `--primary-core` | `--primary-core`   | `--primary-core` | `--primary-on` |
| Disabled| Rest + `opacity: var(--awds-state-opacity-control-disabled)` (= 40%) | | | |
| Loading | Rest + контент `opacity: 0`, поверх кольцо `progress--indeterminate` в слоте `.btn__progress` | | | |

Фокус-обводка: `outline: var(--awds-focus-width) solid var(--awds-focus-color); outline-offset: var(--awds-focus-offset)` — роль `surface-on-highest` (из `focus-selection/outline`), общая для всех интерактивных элементов сайта.

**Заливка (с 07.10.2026).** Два слоя: снизу сплошной `bg`, сверху радиальный градиент `chroma` → `bg` — эллипс `110.9% 100% at 50% 0%`, свечение от верхнего края кнопки (до правки макета 07.10.2026 — `45.77% 137.5% at 50% 50%`, слой 70%). Слой градиента непрозрачен на 60% (`--awds-opacity-60`) в rest, focus, active, loading и disabled и на 100% (`--awds-opacity-100`) на hover. Прозрачность внесена в стопы через `color-mix(… transparent)`, потому что у слоя `background` своего `opacity` нет; аккумулятор `--awds-btn-glow` зарегистрирован `@property` как `<percentage>` и анимируется вместе с цветами. Правило висит на `.btn.btn-outline`: в блоке склеены файлы нескольких вариантов, и база `.btn` следующего файла перебила бы заливку. До 07.10.2026 был `linear-gradient(to right, chroma, bg)` без прозрачности.

В покое `bg` и `chroma` прозрачны, и радиальный слой сходит на нет: видна только обводка. В Figma на `Active` `chroma` = `bg` (`--primary-core`) — свечение схлопывается в плоский цвет (сигнал «нажато»).

---

## Модель padding'а (соответствие Figma)

Figma раскладывает кнопку на контейнер + 3 ячейки (`Prefix | Text | Suffix`): контейнер `padding-inline = padding`, каждая ячейка `padding-block = padding`, gaps из `pl/pr/px = gap`. Реализовано плоским flex (тот же результат):

- `padding-block: --awds-btn-padding`
- `padding-inline: calc(--awds-btn-padding + --awds-btn-gap)`
- `gap: --awds-btn-gap`

Для `.btn--icon-only` — детерминированный квадрат `width = height = icon + 2*padding` (от токенов, `box-sizing: border-box`). Размер не зависит от контента, поэтому появление лоадера (`.btn__progress` поверх) не меняет геометрию. `aspect-ratio` не используем — он с content-box даёт плавающий размер.

---

## Полировка (MIFB)

- **Плавная смена состояний.** `--awds-btn-bg` / `--awds-btn-chroma` зарегистрированы через `@property` как `<color>`, поэтому фон-градиент интерполируется при hover/active (у primary/addition/accent ещё и `--awds-btn-glow` как `<percentage>`) (а не «снапает»). Переходы — `0.15s ease-out` по конкретным свойствам (не `transition: all`), прерываемые. Спиннер — `@keyframes` + `will-change: transform` (единственный валидный loop-кейс).
- **Живые числа в кнопке** (цена, счётчик корзины: «Оплатить 1 990 ₽», «Корзина (3)») — оберни число в `<span style="font-variant-numeric: tabular-nums">`, чтобы цифры не «прыгали» при обновлении. На обычный текстовый лейбл `tabular-nums` не вешаем — моноширинность там не нужна (MIFB-принцип 5).
- **Радиусы** — из макета (`--awds-rounded-*` по размеру), концентрию руками не считаем: есть Figma.

---

> **Генерится `arrow-components-builder`.** `button-outline.css`, `preview.html`, `component.meta.json`, `snapshot/` — ACB-owned, руками не править (затрётся при «обнови awds-component-button»). Правки разметки/состояний — через Figma → refresh. Открой `references/preview.html` (`file://`) для визуального QA.
