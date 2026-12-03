# Input / Success

**Figma:** [секция ↪ input 5:14 → набор 23:6033](https://www.figma.com/design/470rar5EfRm4n14vHMXbpc/%F0%9F%92%A0-arrow-%E2%86%AA-components?node-id=23-6033)

> [!NOTE]
> Этот файл (`input-success.md`) — **author-owned**. ACB пишет первичный draft, потом не трогает.
> CSS (`input-success.css`) и preview (`preview.html`) — генерируются ACB и при следующем refresh затрутся.

## Когда

Поле прошло валидацию — значение принято.

**Success — это состояние валидации, а не вид контрола.** Класс вешается после успешной проверки и снимается, когда пользователь снова меняет значение. Держать поле зелёным постоянно бессмысленно: подсветка перестаёт что-либо сообщать.

Зелёная подсветка сама по себе ничего не объясняет. Если успех неочевиден («логин свободен», «промокод применён») — рядом нужен короткий текст, а не только цвет: цвет не читается скринридером и не различается при дальтонизме.

## Чем отличается

При фокусе зелёные фон и рамка **уступают фокусным** — такие же, как у Default (`focus-container-base`, `surface-on-highest`). Текст, плейсхолдер и иконки с 03.12.2026 остаются ролями `success-container-*`. Проверено по ячейке Focus, а не выведено по аналогии.

Всё остальное — структура, слоты, семь размеров, геометрия, типографика, доступность, нативный крестик у `type="search"`, кнопка в слоте — совпадает с Default до значения и описано в [input-default.md](input-default.md).

## HTML

```html
<span class="input input-success input--400">
  <input class="input__field" type="text" placeholder="Значение">
</span>
```

Меняется только класс варианта.

## Состояния

| Состояние | Селектор |
|---|---|
| Rest | `.input-success` |
| Hover | `.input-success:hover:not(:focus-within):has(> .input__field:enabled)` |
| Active | `.input-success:active:not(:focus-within):has(> .input__field:enabled)` |
| Focus | `.input-success:focus-within` |
| Disabled | `.input:has(> .input__field:disabled)` — на базе, общее для вариантов |

Про `:not(:focus-within)` в hover / active — см. [input-default.md → Состояния](input-default.md#состояния): порядок правил там не работает, потому что `:has()` поднимает специфичность выше фокуса.

## CSS

`input-success.css` — файл **самодостаточный**: та же база `.input`, что и у остальных вариантов (побайтово), плюс блок `.input-success`. Подключается только нужный вариант.

## Refresh

```
обнови awds-component-input под Figma
```

→ ACB обновит все варианты разом (общий `component.meta.json`). Этот markdown остаётся как есть.
