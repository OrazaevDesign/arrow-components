# Textarea Combi / Clean

**Figma:** [секция ↪ textarea-combi 44:75250 → набор 1559:202029](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=1559-202029)

> [!NOTE]
> Этот файл (`textarea-combi-clean.md`) — **author-owned**. ACB пишет первичный draft, потом не трогает.
> CSS (`textarea-combi-clean.css`) и preview (`preview.html`) — генерируются ACB и при следующем refresh затрутся.

Тон заведён 30.11.2026: имя и причина — `logs/2026/11/30/18-36 - form-control-clean-name.md` в arrowdesign.

## Чем отличается от Light

Рамкой. Обводка красится в цвет фона, поэтому в покое и на наведении её не видно; толщина и геометрия те же, что у остальных тонов. На наведение поле отвечает фоном, а не рамкой — так же, как кнопка `clean`.

| | Light | Clean |
|---|---|---|
| Фон в покое | `surface-bright` | `surface-bright` |
| Рамка в покое | `secondary-container-on-low` — видна | `surface-bright` — сливается с фоном |
| Hover | проявляется рамка `secondary-container-on` | фон и рамка `surface-surface` — поле темнеет |
| Focus | рамка `surface-on-highest` + кольцо | то же: рамка проявляется тёмной `surface-on-highest` |
| Текст, плейсхолдер, метка, иконки | одинаковые | одинаковые |

## Когда

Поле на сером блоке, где рамка была бы лишней линией: плотная панель фильтров, строка поиска в шапке, форма в карточке. Если поле должно читаться как поле без наведения — например, в длинной форме, — нужен `light`: без рамки белое поле на белом фоне не видно вовсе.

## HTML

Разметка как у Light, меняется только класс варианта:

```html
<label class="tcombi tcombi-clean tcombi--400">
  <span class="tcombi__label">Комментарий к заказу</span>
  <textarea class="tcombi__field" name="comment" rows="3"></textarea>
</label>
```

## Состояния

| Состояние | Ячейки | Значение |
|---|---|---|
| Rest | `form-control/clean/*-rest` | фон и рамка `surface-bright` |
| Hover | `…/bg-hover`, `…/border-hover` | `surface-surface` |
| Active | `…/bg-active`, `…/border-active` | = Rest, отменяет hover-фон при нажатии |
| Focus | `…/*-focus` | фон `surface-bright`, рамка `surface-on-highest` (до 03.12.2026 — `focus-dim`), кольцо слоя focus-selection |
| Disabled | Rest | opacity 40% |
