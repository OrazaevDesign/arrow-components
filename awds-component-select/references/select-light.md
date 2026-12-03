# Select / Light

**Figma:** [470rar5EfRm4n14vHMXbpc → секция ↪ select 5:17, набор 34:46166](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=34-46166)
**Роль токенов:** `form-control/light`

> [!NOTE]
> Этот файл — **author-owned**. ACB пишет первичный draft, потом не трогает.
> CSS (`select-light.css`) и preview (`preview.html`) — генерируются ACB и при следующем refresh затрутся.

## Когда

Поле на белом фоне с серой обводкой. Берётся там, где серая заливка обычного `default` слилась бы с окружением: плотные панели фильтров, строки таблиц, тулбары над списком.

Отличие от `ghost` — рамка есть всегда, то есть контрол виден как контрол даже в покое. `ghost` полностью растворяется.

## HTML

```html
<label for="sort">Сортировка</label>
<span class="select select-light select--400">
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

Подпись — снаружи компонента. Пункты списка размечаются компонентом [`awds-component-list-item`](../../awds-component-list-item/SKILL.md); подключи рядом `list-item-transparent.css`.

## Цвета

| Состояние | Фон | Рамка | Текст | Шеврон |
|---|---|---|---|---|
| Rest | `surface-bright` | `secondary-container-on-low` | `secondary-container-on-highest` | `secondary-container-on-high` |
| Hover | `surface-bright` | `secondary-container-on` | `secondary-container-on-highest` | `secondary-container-on-high` |
| Focus | `surface-bright` | `surface-on-highest` | `secondary-container-on-highest` | `secondary-container-on-high` |
| Active | `surface-bright` | `secondary-container-on-low` | `secondary-container-on-highest` | `secondary-container-on-high` |

Плейсхолдер: `secondary-container-on-high` во всех состояниях, в фокусе тоже (до 03.12.2026 в фокусе уходил в `focus-container-on-high`). Текст и шеврон в фокусе тоже остаются ролями покоя.

## Замечания

**Единственное, что меняется на наведении, — рамка** (`on-low` → `on`). Фон белый во всех состояниях, включая фокус: подсвечивать нечем, всю работу делают рамка и кольцо.

**На белой странице контрол опознаётся только по рамке и шеврону.** Если вокруг тоже белое, поставь `default` — у него серая подложка отделяет поле от фона.

## Открытый список

Пока список раскрыт, поле показывается **в состоянии фокуса** — с фокусной рамкой и кольцом. Это не автоматика браузера: под `base-select` фокус уходит в попап, `:focus-within` на обёртке становится ложным, и без отдельного правила поле осталось бы в виде наведения. Правило висит на `:has(> .select__field:open)` и перебивает `hover` по весу — курсор в этот момент обычно как раз над контролом.

## Геометрия, слоты, попап, доступность

Общие для всех вариантов и описаны в [SKILL.md](../SKILL.md): высота `2 × padding + line-height`, семь размеров, шеврон-псевдоэлемент, переключение горизонтали текста, слой `@supports (appearance: base-select)` с пунктами на `list-item`, кольцо фокуса `surface-on-highest`, как у кнопок.

## Refresh

```
обнови awds-component-select под Figma
```
