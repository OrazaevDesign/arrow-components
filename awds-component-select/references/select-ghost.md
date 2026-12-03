# Select / Ghost

**Figma:** [470rar5EfRm4n14vHMXbpc → секция ↪ select 5:17, набор 34:46715](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=34-46715)
**Роль токенов:** `form-control/ghost`

> [!NOTE]
> Этот файл — **author-owned**. ACB пишет первичный draft, потом не трогает.
> CSS (`select-ghost.css`) и preview (`preview.html`) — генерируются ACB и при следующем refresh затрутся.

## Когда

Полностью прозрачный контрол: ни фона, ни рамки. Для тулбаров, шапок таблиц и мест, где рамка спорила бы с окружением, — например, переключатель сортировки прямо над списком.

Единственный признак интерактивности в покое — шеврон. Поэтому не используй `ghost` там, где рядом нет других подсказок: пользователь может не понять, что это контрол.

## HTML

```html
<label for="view">Вид</label>
<span class="select select-ghost select--400">
  <select class="select__field" id="view">
    <option value="" class="list-item list-item-transparent">
      <span class="list-item__content"><span class="list-item__title">Список</span></span>
    </option>
    <option value="1" class="list-item list-item-transparent">
      <span class="list-item__content"><span class="list-item__title">Плитка</span></span>
    </option>
  </select>
</span>
```

Подпись — снаружи компонента. Пункты списка размечаются компонентом [`awds-component-list-item`](../../awds-component-list-item/SKILL.md); подключи рядом `list-item-transparent.css`.

## Цвета

| Состояние | Фон | Рамка | Текст | Шеврон |
|---|---|---|---|---|
| Rest | `transparent` | `transparent` | `secondary-container-on-highest` | `secondary-container-on-high` |
| Hover | `transparent` | `transparent` | `secondary-container-on-highest` | `secondary-container-on-high` |
| Focus | `transparent` | `transparent` | `secondary-container-on-highest` | `secondary-container-on-high` |
| Active | `transparent` | `transparent` | `secondary-container-on-highest` | `secondary-container-on-high` |

Плейсхолдер: `secondary-container-on-high` во всех состояниях, в фокусе тоже (до 03.12.2026 в фокусе уходил в `focus-container-on-high`). Текст и шеврон в фокусе тоже остаются ролями покоя.

## Замечания

**Hover и Active в макете равны Rest** — правил для них в CSS нет вовсе. То есть на наведение вариант **не отвечает ничем**, а это заметный минус для обнаруживаемости. Если контрол должен отзываться, бери `light`.

**При фокусе фон и рамка тоже не появляются**, цвета текста и шеврона остаются как в покое — загорается только кольцо. Кольцо здесь единственный видимый контур, поэтому не отключай его своими стилями.

**Тач-цель.** Прозрачный контрол легко сделать слишком узким: следи, чтобы область нажатия оставалась не меньше 44px по высоте — бери размер 500 или 600.

## Открытый список

Пока список раскрыт, поле показывается **в состоянии фокуса** — с фокусной рамкой и кольцом. Это не автоматика браузера: под `base-select` фокус уходит в попап, `:focus-within` на обёртке становится ложным, и без отдельного правила поле осталось бы в виде наведения. Правило висит на `:has(> .select__field:open)` и перебивает `hover` по весу — курсор в этот момент обычно как раз над контролом.

## Геометрия, слоты, попап, доступность

Общие для всех вариантов и описаны в [SKILL.md](../SKILL.md): высота `2 × padding + line-height`, семь размеров, шеврон-псевдоэлемент, переключение горизонтали текста, слой `@supports (appearance: base-select)` с пунктами на `list-item`, кольцо фокуса `surface-on-highest`, как у кнопок.

## Refresh

```
обнови awds-component-select под Figma
```
