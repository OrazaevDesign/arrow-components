# Select / Error

**Figma:** [470rar5EfRm4n14vHMXbpc → секция ↪ select 5:17, набор 34:46532](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=34-46532)
**Роль токенов:** `form-control/error`

> [!NOTE]
> Этот файл — **author-owned**. ACB пишет первичный draft, потом не трогает.
> CSS (`select-error.css`) и preview (`preview.html`) — генерируются ACB и при следующем refresh затрутся.

## Когда

Значение не прошло проверку или обязательный выбор не сделан. Показывается после попытки отправки формы либо после ухода фокуса — но не во время выбора.

## HTML

```html
<label for="pay-err">Способ оплаты</label>
<span class="select select-error select--400">
  <select class="select__field" id="pay-err">
    <option value="" class="list-item list-item-transparent">
      <span class="list-item__content"><span class="list-item__title">Выберите способ</span></span>
    </option>
    <option value="1" class="list-item list-item-transparent">
      <span class="list-item__content"><span class="list-item__title">Картой онлайн</span></span>
    </option>
  </select>
</span>
```

Подпись — снаружи компонента. Пункты списка размечаются компонентом [`awds-component-list-item`](../../awds-component-list-item/SKILL.md); подключи рядом `list-item-transparent.css`.

## Цвета

| Состояние | Фон | Рамка | Текст | Шеврон |
|---|---|---|---|---|
| Rest | `error-container-core` | `error-container-on-low` | `error-container-on-highest` | `error-container-on-high` |
| Hover | `error-container-core` | `error-container-on` | `error-container-on-highest` | `error-container-on-high` |
| Focus | `focus-container-base` | `surface-on-highest` | `error-container-on-highest` | `error-container-on-high` |
| Active | `error-container-core` | `error-container-on-low` | `error-container-on-highest` | `error-container-on-high` |

Плейсхолдер: `error-container-on-high` во всех состояниях, в фокусе тоже (до 03.12.2026 в фокусе уходил в `focus-container-on-high`). Текст и шеврон в фокусе тоже остаются ролями покоя.

## Замечания

**Цвет — только половина сообщения.** Обязателен текст рядом: что не так и что сделать. Свяжи его с контролом через `aria-describedby`, а сам `<select>` пометь `aria-invalid="true"` — иначе для скринридера ошибки нет.

**При фокусе красный уходит** — как и у `success`. Пользователь исправляет значение, и в этот момент ему нужен обычный фокус, а не напоминание об ошибке.

**Не ставь `error` превентивно** на обязательные поля до первой попытки: форма, красная с самого начала, читается как сломанная.

## Открытый список

Пока список раскрыт, поле показывается **в состоянии фокуса** — с фокусной рамкой и кольцом. Это не автоматика браузера: под `base-select` фокус уходит в попап, `:focus-within` на обёртке становится ложным, и без отдельного правила поле осталось бы в виде наведения. Правило висит на `:has(> .select__field:open)` и перебивает `hover` по весу — курсор в этот момент обычно как раз над контролом.

## Геометрия, слоты, попап, доступность

Общие для всех вариантов и описаны в [SKILL.md](../SKILL.md): высота `2 × padding + line-height`, семь размеров, шеврон-псевдоэлемент, переключение горизонтали текста, слой `@supports (appearance: base-select)` с пунктами на `list-item`, кольцо фокуса `surface-on-highest`, как у кнопок.

## Refresh

```
обнови awds-component-select под Figma
```
