# Radio / contrast

**Figma:** секция ↪ radio, наборы [radio / contrast / unselected 1566:34949](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1566-34949), [/ selected 1566:34860](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1566-34860)

> [!NOTE]
> Этот файл — **author-owned**. CSS (`radio-contrast.css`) и preview генерируются ACB.

Контурная радиокнопка. Обводка 1px ролью `secondary-on`: в светлой теме почти чёрная, в тёмной светлая. Выбранная залита цветом обводки, точка — цветом фона (`secondary-core`). Тон тот же, что у чекбокса `contrast`: если в форме контурные чекбоксы, радиокнопки рядом берут этот же тон.

## HTML

Разметка базовая, к корню каждой радиокнопки группы добавляется класс тона:

```html
<fieldset class="radio-group" role="radiogroup">
  <legend>Доставка</legend>
  <label class="radio radio--400 radio-contrast">
    <input class="radio__input" type="radio" name="delivery" value="pickup" checked>
    <span class="radio__box"><!-- точка, как в radio-default.md --></span>
    <span class="radio__label">Самовывоз</span>
  </label>
  <label class="radio radio--400 radio-contrast">
    <input class="radio__input" type="radio" name="delivery" value="courier">
    <span class="radio__box"><!-- точка --></span>
    <span class="radio__label">Курьер</span>
  </label>
</fieldset>
```

## CSS

`radio-contrast.css` — надстройка: в нём только цвета состояний и толщина обводки. Подключается **после** `radio.css`; без базового файла круг останется без размеров. Сборщик секций блоков (`sync-component-css --variants contrast`) кладёт оба файла сам.

Правила тона на один класс специфичнее базовых в каждом состоянии, поэтому базовый hover (`secondary-container-dim`) под контурный не подкладывается.

## Значения

| Набор | Rest | Hover | Active |
|---|---|---|---|
| unselected | фон `extended-transparent`, обводка `secondary-on` | обводка `secondary-on-dim` | = Rest |
| selected | фон и обводка `secondary-on`, точка `secondary-core` | фон и обводка `secondary-on-dim` | = Rest |

Толщина обводки — `var(--awds-space-px)` (ячейка `outline/offset`, 1px), как у базы: толщина рамки едина для кнопок и контролов формы во всех состояниях. До 03.12.2026 у contrast было `var(--awds-space-0-5)` (ячейка `outline/width`, 2px). Градиента нет: `chroma` = `bg`. Focus — Rest и кольцо слоя `focus-selection`, Disabled — Rest на 40 %, как у базы.

## Почему так

Решение о тоне, выбор «выбранный залит» и общая палитра `check-radio/contrast/*` — `logs/2026/11/30/21-23 - check-radio-contrast-tone.md` в arrowdesign; устройство надстройкой — `logs/2026/12/01/10-46 - checkbox-contrast-overlay-css.md`.

## Открытое

- В светлой теме hover меняет обводку с 31 на 36 по каналам — на глаз почти незаметно.
