# Select Combi / Ghost

**Figma:** [470rar5EfRm4n14vHMXbpc → секция ↪ select-combi 5:18, набор 38:54337](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=38-54337)

> [!NOTE]
> Этот файл (`select-combi-ghost.md`) — **author-owned**. ACB пишет первичный draft, потом не трогает.
> CSS (`select-combi-ghost.css`) и preview (`preview.html`) — генерируются ACB и при следующем refresh затрутся.

## Когда

Границу контрола задаёт окружение: ячейка таблицы, строка списка, панель с собственной рамкой. Фон и рамка **прозрачны во всех состояниях покоя**.

**Не используй ghost как единственный контрол формы**, и с плавающей меткой это правило жёстче, чем у обычного `select`: там в покое видна подпись снаружи и рамка контрола, здесь — серая метка и шеврон на пустом месте. Единственный якорь, по которому контрол вообще опознаётся, — шеврон.

## Чем отличается

**Hover и active не объявлены вовсе — и это не упущение.** В макете ячейки Rest, Hover и Active дают `#ffffff00` во всех трёх свойствах: наведение здесь ничего не подсвечивает. Пустое правило было бы враньём, поэтому его нет. Проверено вживую: под курсором фон, рамка и цвета не меняются.

При фокусе фон и рамка остаются прозрачными — цвета текста, метки и шеврона остаются как в покое, загорается только кольцо. То есть у ghost фокус — единственный видимый отклик, и убирать его нельзя ни при каких условиях.

Всё остальное — разметка с обёрткой `__body`, пустой `<option value="">`, плавающая метка, четыре размера, геометрия, стилизованный попап — совпадает с Default и описано в [select-combi-default.md](select-combi-default.md).

## HTML

```html
<span class="scombi scombi-ghost scombi--300">
  <span class="scombi__body">
    <select class="scombi__field" id="qty">
      <option value="1" selected class="list-item list-item-transparent">
        <span class="list-item__content"><span class="list-item__title">1 шт</span></span>
      </option>
      <option value="2" class="list-item list-item-transparent">
        <span class="list-item__content"><span class="list-item__title">2 шт</span></span>
      </option>
    </select>
    <label class="scombi__label" for="qty">Количество</label>
  </span>
</span>
```

Меняется только класс варианта.

## Состояния

| Состояние | Селектор |
|---|---|
| Rest | `.scombi-ghost` |
| Hover / Active | правил нет — совпадают с Rest (так в макете) |
| Focus | `.scombi-ghost:focus-within` — прозрачный фон, текст в тех же ролях `secondary-container-*`, кольцо `surface-on-highest` |
| Открыт список | `.scombi.scombi-ghost:has(.scombi__field:open)` (в своём `@supports`) |
| Disabled | `.scombi:has(.scombi__field:disabled)` — на базе, общее для вариантов |

## CSS

`select-combi-ghost.css` — файл **самодостаточный**: та же база `.scombi`, что и у остальных вариантов (побайтово), плюс блок `.scombi-ghost`. Подключается только нужный вариант. Для стилизованного попапа рядом нужен `list-item-transparent.css`.

## Refresh

```
обнови awds-component-select-combi под Figma
```

→ ACB обновит все варианты разом (общий `component.meta.json`). Этот markdown остаётся как есть.
