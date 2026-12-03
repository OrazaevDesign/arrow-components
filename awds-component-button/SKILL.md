---
name: awds-component-button
description: Button ArrowDS (.btn).
---

# Кнопки ArrowDS

Кнопка ничего не хардкодит: размеры, цвета и шрифт — токены из дизайн-системы. Cм. скилл `arrow-design-system` для общей картины токенов.

## Откуда берутся значения

**Модель ACB**: размеры ссылаются на семантические shape-токены css-global (`--awds-rectangle-{N}-*`), цвета/state инлайнятся ролями прямо в селекторах (компонентных цветовых прослоек `--awds-button-*-bg` нет). Скилл ACB-managed — CSS/snapshot/preview генерируются из Figma, маппинг из `component-token-map.json`.

| Что | Источник | Где живёт |
|---|---|---|
| Цвета вариантов (bg/border/color/chroma) | `var(--color-{role}-*)` inline в `.btn-{variant}` и его `:hover/:focus-visible/:active` | `references/{variant}.css` (+ палитра в `css-variables.css` сайта) |
| Кольцо фокуса | `var(--awds-focus-*)`, вариант Outside + Default | слой `awds-component-focus-selection` |
| Размеры (padding/gap/icon/rounded/font) | `var(--awds-rectangle-{N}-*)` (семантические shape-токены) в `.btn--{N}` | `blocks/arrowds-css/style.css` (там же резолвятся в базовые шкалы) |
| Гашение (opacity) | выключенное — `var(--awds-state-opacity-control-disabled)`, включённое — парное `var(--awds-state-opacity-control-enabled)` | слой State темы, группа `opacity` |
| Шрифт (family/weight) | `--awds-font-family-system`, `--awds-font-weight-semibold` | там же |

Маппинг variant×state → роль фиксируется в `component.meta.json` + `snapshot/figma.json`. Обновление под Figma — через скилл `arrow-components-builder` («обнови awds-component-button»), не руками.

## Варианты

| Вариант | Reference | Когда использовать |
|---|---|---|
| **Primary** | `references/button-primary.md` ✅ | Главный CTA — одно главное действие на экране/секции |
| **Secondary** | `references/button-secondary.md` ✅ | Второстепенное действие рядом с Primary |
| **Soft** | `references/button-soft.md` ✅ | Приглушённый цвет бренда (`primary-container`): второстепенное действие, которое должно быть фирменным, но тише Primary. До 3.0.0 — Tertiary |
| **Ghost** | `references/button-ghost.md` ✅ | Текстовая кнопка без фона, минимальный визуальный вес |
| **Addition** | `references/button-addition.md` ✅ | Финальные действия: корзина, оплата |
| **Accent** | `references/button-accent.md` ✅ | Акцентный тон бренда (`accent-*`) со свечением, как у Primary |
| **Outline** | `references/button-outline.md` ✅ | Контурная: в покое без фона, тёмная обводка и текст (`secondary-on`); под курсором, в фокусе и при нажатии — как Primary. Действие рядом с главным, которое под курсором становится главным |
| **Contrast** | `references/button-contrast.md` ✅ | Тёмная кнопка / инверсия на светлом фоне |
| **Clean** | `references/button-clean.md` ✅ | Белая кнопка для цветных секций |
| **Pills** | `references/button-pills.md` ✅ | Как Secondary, но на hover и нажатии уходит в акцентный контейнер (`accent-container-*`, текст `accent-*`) — кнопка действия в форме пилюли («Показать все», «Сбросить»). Фильтр, который помнит, включён ли он, — не кнопка, а компонент `awds-component-chip` |

Новые варианты добавляются через `arrow-components-builder` (Bootstrap по Figma-ноде варианта): он вытащит роли каждого состояния и сгенерирует `references/{variant}.css` с inline-ссылками `var(--color-{role}-*)`. Вручную блок `.btn-primary` не копируем.

## Размерные модификаторы

Добавь к кнопке класс `.btn--{size}`. Размер задаёт padding, gap, border-radius, font-size, line-height и letter-spacing — через семантические shape-токены `--awds-rectangle-{N}-*` (маппинг из `component-token-map.json`, определены в css-global).

| Класс | Когда |
|---|---|
| `btn--800` | Высота 64px: CTA, которому мало 600 |
| `btn--700` | Высота 60px: CTA, которому мало 600 |
| `btn--600` | Крупные CTA, hero-секции |
| `btn--500` | Главные действия в блоках |
| `btn--400` | Стандартный размер (используй по умолчанию) |
| `btn--300` | Компактные блоки |
| `btn--200` | Карточки, плотные списки |
| `btn--100` | Inline-действия |
| `btn--50`  | Самые компактные контролы |

Конкретные значения каждого размера — в `tokens-map.md` скилла `arrow-design-system`, секция `rectangle`.

## Модификатор формы

`.btn--pill` делает кнопку пилюлей. Это **независимая ось**: сочетается с любым вариантом и любым размером — `btn-primary btn--500 btn--pill` работает так же, как `btn-ghost btn--200 btn--pill`.

В макете под пилюлю нарисован набор `button / pills`, поэтому его канонический вид — `btn btn-pills btn--pill`. Форма не вшита в тон намеренно: `pills` отличается от `secondary` только акцентом на hover и нажатии, и имя варианта уже обещает больше, чем даёт.

```html
<button class="btn btn-pills btn--400 btn--pill" type="button">Показать все</button>
```

## Тон под курсором

Четыре модификатора меняют тон кнопки в hover, focus и active. В покое кнопка остаётся своего
варианта, а в этих состояниях выглядит ровно как кнопка целевого тона в том же состоянии:
те же роли, то же свечение. Это **независимая ось**: модификатор вешается на любой вариант
и сочетается со ступенью, `.btn--pill` и модификаторами частей.

| Класс | Под курсором, в фокусе и при нажатии |
|---|---|
| без модификатора | как обычно — тон своего варианта |
| `.btn--hover-primary` | как `btn-primary` |
| `.btn--hover-addition` | как `btn-addition` |
| `.btn--hover-accent` | как `btn-accent` |
| `.btn--hover-contrast` | как `btn-contrast`: заливка плоская, без свечения (с 3.3.0) |

Сочетание с собственным тоном (`btn-primary btn--hover-primary`) ничего не меняет. У
плоских вариантов (contrast, clean, ghost) под курсором появляется свечение целевого тона:
модификатор переносит его вместе с цветом. Решение владельца 27.11.2026: базовые тоны —
primary, secondary, addition, accent, contrast, clean (28.11.2026 к ним добавлен outline), а вариативность наведения задают
модификаторы, а не отдельные варианты на каждое сочетание.

В Figma сочетания не раскладываются, чтобы не утяжелять макеты: hover кнопки
`btn-primary btn--hover-addition` — это hover из набора `button / addition`.

```html
<button class="btn btn-primary btn--400 btn--hover-addition" type="button">В корзину</button>
```

## Шрифт подписи

По умолчанию подпись набрана системной гарнитурой (`--awds-font-family-system`).
Модификатор `.btn--font-heading` ставит гарнитуру заголовков (`--awds-font-family-heading`).
Это независимая ось, как `.btn--pill`: сочетается с любым вариантом, ступенью и
модификаторами тона. Меняется только гарнитура: кегль, межстрочный интервал и высота
остаются от ступени, насыщенность та же, semibold.

Заголовочная гарнитура шире системной: на ступени 600 «Button» занимает 69 px вместо 53.
В узком месте подпись может не влезть, это стоит проверить.

В Figma это свойство `font = heading` у части `. / text`, выбирается во вложенных свойствах
экземпляра кнопки. Решение владельца 28.11.2026.

```html
<button class="btn btn-outline btn--600 btn--font-heading" type="button">Смотреть каталог</button>
```

## Часть без распорки

У частей `. / prefix` и `. / suffix` в макете есть булево `show-gap`: распорка `rectangle/{N}/gap`
с внешней стороны части. По умолчанию она включена, и у края с иконкой стоит поле ступени плюс
распорка, как у края с текстом. Дизайнер выключил `show-gap` у части — поставь модификатор этой
части, и у её края останется только поле ступени:

| В макете | Класс |
|---|---|
| `. / prefix` · `show-gap = off` | `.btn--prefix-gapless` |
| `. / suffix` · `show-gap = off` | `.btn--suffix-gapless` |

Модификаторы независимы друг от друга, от варианта, ступени и `.btn--pill`. Смотреть надо на
свойство части в макете, а не на картинку: на ступени 300 разница всего 6 px.

```html
<button class="btn btn-pills btn--300 btn--suffix-gapless" type="button"><span>Популярные</span><svg width="20" height="20" aria-hidden="true"></svg></button>
```

## CSS-файлы

| Вариант | CSS | Что внутри |
|---|---|---|
| Primary | `references/button-primary.css` | `.btn` base + все размеры + `.btn-primary` со всеми состояниями (inline `rgb(var(--primary-*))`) |
| Secondary | `references/button-secondary.css` | `.btn` base + все размеры + `.btn-secondary` со всеми состояниями (inline `rgb(var(--secondary-*))`) |
| Addition | `references/button-addition.css` | `.btn` base + все размеры + `.btn-addition` со всеми состояниями (inline `rgb(var(--addition-*))`) |
| Accent | `references/button-accent.css` | `.btn` base + все размеры + `.btn-accent` со всеми состояниями (inline `rgb(var(--accent-*))`) |
| Outline | `references/button-outline.css` | `.btn` base + все размеры + `.btn-outline` (покой: фон `transparent`, обводка и текст `secondary-on`; hover/focus/active — роли `primary-*` со свечением) |
| Contrast | `references/button-contrast.css` | `.btn` base + все размеры + `.btn-contrast` со всеми состояниями (inline `rgb(var(--secondary-*))`) |
| Soft | `references/button-soft.css` | `.btn` base + все размеры + `.btn-soft` со всеми состояниями (inline `rgb(var(--primary-container-*))`) |
| Ghost | `references/button-ghost.css` | `.btn` base + все размеры + `.btn-ghost` (фон/обводка `transparent`, текст `rgb(var(--surface-on-high/-highest))`) |
| Clean | `references/button-clean.css` | `.btn` base + все размеры + `.btn-clean` (белый фон `surface-bright`, обводка `surface-bright` — в покое сливается с фоном, в ховере светлый кант, текст `surface-on-high/-highest`) |
| Pills | `references/button-pills.css` | `.btn` base + все размеры + `.btn-pills` (= Secondary; hover и active — `accent-container-*`, текст `accent-*`) |

Визуальный QA всех вариантов/размеров/состояний — `references/preview.html` (storybook, открывается через `file://`).

## Алгоритм

1. Определи вариант (обычно Primary если один CTA, Secondary если рядом с Primary).
2. Прочитай reference MD варианта — там HTML-разметка и описание состояний.
3. Подключи соответствующий CSS-файл из таблицы выше (один раз глобально).
4. Убедись, что на странице есть блок `arrowds-css` (даёт базовые шкалы `--awds-font-*`, `--awds-opacity-*`, `--awds-space-*`, `--awds-rounded-*`, `--awds-control-*`, `--awds-shadow-*` **и семантические shape size-токены `--awds-rectangle-*`**) и подключён сайтовый `css-variables.css` (даёт `--color-*` под брендом сайта — кнопка ссылается на роли и токены `arrowds-css`).
5. Добавь размерный модификатор `.btn--{size}` (если не указан — `btn--400`).
