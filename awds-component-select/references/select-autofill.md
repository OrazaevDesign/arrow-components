# Select / Autofill

**Figma:** [470rar5EfRm4n14vHMXbpc → секция ↪ select 5:17, набор 34:46898](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=34-46898)
**Роль токенов:** `form-control/autofill`

> [!NOTE]
> Этот файл — **author-owned**. ACB пишет первичный draft, потом не трогает.
> CSS (`select-autofill.css`) и preview (`preview.html`) — генерируются ACB и при следующем refresh затрутся.

## Когда

Поле, заполненное браузером из сохранённых данных. Синяя подложка повторяет то, что браузер рисует сам, но токенами дизайн-системы — чтобы автозаполненный контрол не выбивался из формы чужим системным цветом.

## HTML

```html
<label for="region">Регион</label>
<span class="select select-autofill select--400">
  <select class="select__field" id="region">
    <option value="" class="list-item list-item-transparent">
      <span class="list-item__content"><span class="list-item__title">Выберите регион</span></span>
    </option>
    <option value="1" class="list-item list-item-transparent">
      <span class="list-item__content"><span class="list-item__title">Алматинская область</span></span>
    </option>
  </select>
</span>
```

Подпись — снаружи компонента. Пункты списка размечаются компонентом [`awds-component-list-item`](../../awds-component-list-item/SKILL.md); подключи рядом `list-item-transparent.css`.

## Цвета

| Состояние | Фон | Рамка | Текст | Шеврон |
|---|---|---|---|---|
| Rest | `tertiary-container-core` | `tertiary-container-on-low` | `tertiary-container-on-highest` | `tertiary-container-on-high` |
| Hover | `tertiary-container-core` | `tertiary-container-on` | `tertiary-container-on-highest` | `tertiary-container-on-high` |
| Focus | `focus-container-base` | `surface-on-highest` | `tertiary-container-on-highest` | `tertiary-container-on-high` |
| Active | `tertiary-container-core` | `tertiary-container-on-low` | `tertiary-container-on-highest` | `tertiary-container-on-high` |

Плейсхолдер: `tertiary-container-on-high` во всех состояниях, в фокусе тоже (до 03.12.2026 в фокусе уходил в `focus-container-on-high`). Текст и шеврон в фокусе тоже остаются ролями покоя.

## Замечания

**Класс ставится скриптом, а не руками.** Нативный `:autofill` на `<select>` браузеры не применяют (это псевдокласс для полей ввода), поэтому вариант навешивается тем кодом, который знает, что значение пришло из автозаполнения.

**При фокусе синий уходит** — как у `success` и `error`. Как только пользователь взялся за контрол, значение перестаёт быть «подставленным».

**Не используй как декоративный синий.** У варианта есть смысл — «это подставил браузер»; в другой роли он собьёт с толку.

## Открытый список

Пока список раскрыт, поле показывается **в состоянии фокуса** — с фокусной рамкой и кольцом. Это не автоматика браузера: под `base-select` фокус уходит в попап, `:focus-within` на обёртке становится ложным, и без отдельного правила поле осталось бы в виде наведения. Правило висит на `:has(> .select__field:open)` и перебивает `hover` по весу — курсор в этот момент обычно как раз над контролом.

## Геометрия, слоты, попап, доступность

Общие для всех вариантов и описаны в [SKILL.md](../SKILL.md): высота `2 × padding + line-height`, семь размеров, шеврон-псевдоэлемент, переключение горизонтали текста, слой `@supports (appearance: base-select)` с пунктами на `list-item`, кольцо фокуса `surface-on-highest`, как у кнопок.

## Refresh

```
обнови awds-component-select под Figma
```
