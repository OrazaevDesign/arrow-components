# Select / Contrast

**Figma:** [секция ↪ select → набор 1575:943](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1575-943)

> [!NOTE]
> Этот файл (`select-contrast.md`) — **author-owned**. ACB пишет первичный draft, потом не трогает.
> CSS (`select-contrast.css`) и preview (`preview.html`) — генерируются ACB и при следующем refresh затрутся.

Тон заведён 01.12.2026 вместе с остальными пятью полями — контурный стиль, как у checkbox / radio / switch `contrast`. Решение — `logs/2026/12/01` в arrowdesign.

## Чем отличается от Light

Рамкой и фоном. Рамка той же толщины, 1px (шаг `outline/offset`), но тёмная — роль `secondary-on`, в тёмной теме она светлая. До 03.12.2026 рамка была толще, 2px (шаг `outline/width`): толщина рамки теперь едина для кнопок и контролов формы во всех состояниях. Фон прозрачный: поле берёт подложку, на которой стоит. В фокусе рамка остаётся контурной, фокус показывает кольцо.

| | Light | Contrast |
|---|---|---|
| Фон | `surface-bright` | `extended-transparent` — прозрачный |
| Рамка в покое | `secondary-container-on-low`, 1px | `secondary-on`, 1px |
| Hover | рамка `secondary-container-on` | рамка `secondary-on-dim` |
| Focus | рамка `surface-on-highest` + кольцо | рамка `secondary-on` + то же кольцо |
| Текст, плейсхолдер, метка, иконки | одинаковые | одинаковые |

## Когда

Форма в контурном стиле рядом с контурными чекбоксами, радио и свитчами; поле на цветной или серой подложке, где нужна чёткая граница, а белая плашка была бы лишней. Если поле стоит на подложке без островка темы и непредсказуемого цвета — проверьте контраст текста: фон у тона прозрачный.

## HTML

Разметка как у Light, меняется только класс варианта:

```html
<label for="sort">Сортировка</label>
<span class="select select-contrast select--400">
  <select class="select__field" id="sort">
    <option value="" class="list-item list-item-transparent">
      <span class="list-item__content"><span class="list-item__title">По умолчанию</span></span>
    </option>
    <option value="1" class="list-item list-item-transparent">
      <span class="list-item__content"><span class="list-item__title">Сначала дешёвые</span></span>
    </option>
  </select>
</span>
```

## Состояния

| Состояние | Ячейки | Значение |
|---|---|---|
| Rest | `form-control/contrast/*-rest` | фон прозрачный, рамка `secondary-on` 1px |
| Hover | `…/bg-hover`, `…/border-hover` | рамка `secondary-on-dim` |
| Active | `…/bg-active`, `…/border-active` | = Rest, отменяет hover-рамку при нажатии |
| Focus | `…/*-focus` | рамка `secondary-on`, текст и вторичное как в Rest — роли `secondary-container-on-*` (до 03.12.2026 — `focus-container-on-*`), кольцо слоя focus-selection (Default, `surface-on-highest`; до 03.12.2026 — Formcontrol, брендовое при 50%) |
| Disabled | Rest | opacity 40% |

## Открытое

- В светлой теме hover меняет рамку с 31 на 36 по каналам — на глаз почти незаметно, как у чекбокса contrast.
