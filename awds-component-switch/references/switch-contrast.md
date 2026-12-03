# Switch / contrast

**Figma:** секция ↪ switch, наборы [switch / contrast / unselected 1569:151](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1569-151), [/ selected 1569:15](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1569-15)

> [!NOTE]
> Этот файл — **author-owned**. CSS (`switch-contrast.css`) и preview генерируются ACB.

Контурный тумблер. Обводка трека 1px ролью `secondary-on`: в светлой теме почти чёрная, в тёмной светлая. Выключенный: трек прозрачный, бегунок цветом обводки. Включённый: трек залит цветом обводки, бегунок светлый (`secondary-core`). Тон тот же, что у чекбокса и радиокнопки `contrast`: в одной форме они берут его вместе.

## HTML

Разметка базовая, к корню добавляется класс тона:

```html
<label class="switch switch--400 switch-contrast">
  <input class="switch__input" type="checkbox" role="switch">
  <span class="switch__track"><span class="switch__handle"></span></span>
  <span class="switch__label">Уведомления</span>
</label>
```

С иконками в бегунке — как в `switch-default.md`, класс тона тот же.

## CSS

`switch-contrast.css` — надстройка: в нём только цвета состояний и толщина обводки. Подключается **после** `switch.css`; без базового файла трек останется без размеров и хода. Сборщик секций блоков (`sync-component-css --variants contrast`) кладёт оба файла сам.

Правила тона на один класс специфичнее базовых в каждом состоянии, поэтому базовый hover (`secondary-container-dim`) под контурный не подкладывается.

## Значения

| Набор | Rest | Hover | Active |
|---|---|---|---|
| unselected | трек `extended-transparent`, обводка и бегунок `secondary-on`, иконка `secondary-core` | обводка `secondary-on-dim` | = Rest |
| selected | трек и обводка `secondary-on`, бегунок `secondary-core`, иконка цветом трека | трек, обводка и иконка `secondary-on-dim` | = Rest |

Толщина обводки — `var(--awds-space-px)` (ячейка `outline/offset`, 1px), как у базы: толщина рамки едина для кнопок и контролов формы во всех состояниях. До 03.12.2026 у contrast было `var(--awds-space-0-5)` (ячейка `outline/width`, 2px). Градиента нет: `chroma` = `bg`. Бегунок при hover не меняется, как у базы. Focus — Rest и кольцо слоя `focus-selection`, Disabled — Rest на 40 %.

## Почему так

- Иконка выключенного — своя ячейка `check-radio/contrast/unselected/color`, а не цвет трека, как у базы. У базы иконка «выбита» цветом трека, но у контурного тона трек прозрачный, и иконка на тёмном бегунке пропала бы. Решение Кирилла 01.12.2026; отвергнуты «как в базе» (иконка невидима) и чтение ячейки `selected/color` (невыбранный читал бы чужую группу).
- Решение о тоне и общая палитра — `logs/2026/11/30/21-23 - check-radio-contrast-tone.md` в arrowdesign; устройство надстройкой — `logs/2026/12/01/10-46 - checkbox-contrast-overlay-css.md`.

## Открытое

- В светлой теме hover меняет обводку с 31 на 36 по каналам — на глаз почти незаметно.
