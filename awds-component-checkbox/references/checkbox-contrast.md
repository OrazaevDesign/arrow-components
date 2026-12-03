# Checkbox / contrast

**Figma:** секция ↪ checkbox, наборы [checkbox / contrast / unselected 1564:34875](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1564-34875), [/ selected 1561:202369](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1561-202369), [/ indeterminate 1564:34786](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1564-34786)

> [!NOTE]
> Этот файл — **author-owned**. CSS (`checkbox-contrast.css`) и preview генерируются ACB.

Контурный чекбокс. Обводка 1px ролью `secondary-on`: в светлой теме почти чёрная, в тёмной светлая. Выбранный залит цветом обводки, галка — цветом фона (`secondary-core`), как у кнопки `contrast`. Подходит, когда брендовая заливка базового тона спорит с окружением: фильтры каталога, формы на цветном фоне, монохромные страницы.

## HTML

Разметка базовая, к корню добавляется класс тона:

```html
<label class="checkbox checkbox--400 checkbox-contrast">
  <input class="checkbox__input" type="checkbox">
  <span class="checkbox__box"><!-- обе иконки, как в checkbox-default.md --></span>
  <span class="checkbox__label">Запомнить меня</span>
</label>
```

## CSS

`checkbox-contrast.css` — надстройка: в нём только цвета состояний и толщина обводки. Подключается **после** `checkbox.css`; без базового файла бокс останется без размеров. Сборщик секций блоков (`sync-component-css --variants contrast`) кладёт оба файла сам.

Правила тона на один класс специфичнее базовых в каждом состоянии, поэтому базовый hover (`secondary-container-dim`) под контурный не подкладывается. Каждое состояние задаёт все четыре аккумулятора: hover идёт ячейками, а не наложением.

## Значения

| Набор | Rest | Hover | Active |
|---|---|---|---|
| unselected | фон `extended-transparent`, обводка `secondary-on` | обводка `secondary-on-dim` | = Rest |
| selected / indeterminate | фон и обводка `secondary-on`, галка `secondary-core` | фон и обводка `secondary-on-dim` | = Rest |

Толщина обводки — `var(--awds-space-px)` (ячейка `outline/offset`, 1px), как у базы: толщина рамки едина для кнопок и контролов формы во всех состояниях. До 03.12.2026 у contrast было `var(--awds-space-0-5)` (ячейка `outline/width`, 2px). Градиента нет: `chroma` = `bg` во всех ячейках. Focus — Rest и кольцо слоя `focus-selection`, Disabled — Rest на 40 %, как у базы.

## Почему так

- Выбранный залит, а не прозрачен с тёмной галкой: состояния различаются заливкой, а не мелким глифом в одинаковых квадратах — это видно и на ступени 300.
- Имя `contrast` взято из словаря тонов: по ролям тон совпадает с кнопкой `contrast`.
- Палитра `check-radio/contrast/*` общая с radio и switch.

Решение — `logs/2026/11/30/21-23 - check-radio-contrast-tone.md` в arrowdesign.

## Открытое

- В светлой теме hover меняет обводку с 31 на 36 по каналам — на глаз почти незаметно.
