---
name: awds-component-badge
description: Badge ArrowDS (.badge).
---

# Badge (бейдж) ArrowDS

Декоративная пилюля со сплошной заливкой, опциональными иконками-слотами (prefix / suffix)
и текстовым лейблом. Ничего не хардкодит: размеры — shape `rectangle`, цвета — ячейки слоя
State темы студии. См. скилл `arrow-design-system`.

## Варианты (17) — три семейства

**Market (4)** — витрина: метка на карточке товара.

| Вариант | Reference | Цвет | Когда |
|---|---|---|---|
| **Market Percent** | `references/badge-market-percent.md` ✅ | accent | Скидка / процент на карточке товара |
| **Market Sale** | `references/badge-market-sale.md` ✅ | primary | Распродажа, акция — брендовым цветом |
| **Market New** | `references/badge-market-new.md` ✅ | info | Новинка, только что добавленный товар |
| **Market Brand** | `references/badge-market-brand.md` ✅ | secondary | Нейтральная метка бренда / категории |

**System (7)** — служебная семантика сообщения.

| Вариант | Reference | Цвет | Когда |
|---|---|---|---|
| **System Info** | `references/badge-system-info.md` ✅ | info | Уведомление без требования действия |
| **System Accent** | `references/badge-system-accent.md` ✅ | accent | Внимание нужно, но это ещё не ошибка |
| **System Secondary** | `references/badge-system-secondary.md` ✅ | secondary | Второстепенная пометка, не борется за внимание |
| **System Ghost** | `references/badge-system-ghost.md` ✅ | прозрачный | Плотные списки, где заливка создаёт шум |
| **System Success** | `references/badge-system-success.md` ✅ | success | Операция завершена успешно |
| **System Warning** | `references/badge-system-warning.md` ✅ | warning | Действие возможно, но требует внимания |
| **System Error** | `references/badge-system-error.md` ✅ | error | Операция не выполнена |

**Status (6)** — стадия заказа. В Figma семейство называется `state`, в теме и в классах — `status`:
в CSS «state» уже занято состоянием (rest / hover / focus).

| Вариант | Reference | Цвет | Когда |
|---|---|---|---|
| **State New** | `references/badge-status-new.md` ✅ | info | Новый заказ, не обработан |
| **State Paid** | `references/badge-status-paid.md` ✅ | success | Оплачен |
| **State Paid Client** | `references/badge-status-paidclient.md` ✅ | warning | Оплачен клиентом мимо нас |
| **State In Progress** | `references/badge-status-inprogress.md` ✅ | info-container | В работе — единственный на светлом контейнере |
| **State Delivered** | `references/badge-status-delivered.md` ✅ | secondary | Доставлен |
| **State Cancelled** | `references/badge-status-cancelled.md` ✅ | secondary | Отменён |

## Откуда берутся значения

| Что | Источник |
|---|---|
| Фон | сплошной, ячейка `--awds-state-badge-{вариант}-bg-rest`. Градиент `chroma → bg` снят 07.10.2026 вслед за макетом; ячейка `chroma` в студии осталась, но компонент её не читает |
| Обводка | `--awds-state-badge-{вариант}-border-rest` (inset box-shadow, inside-stroke как в Figma) |
| Цвет текста / иконок | `--awds-state-badge-{вариант}-color-rest` |
| Padding / gap / размер иконки / скругление | shape `rectangle`: `var(--awds-size-rectangle-N-padding / -gap / -icon / -rounded)` |
| Типографика | `var(--awds-size-rectangle-N-typography)` + `--awds-control-line-height-N / -letter-spacing-N` |
| Цифры процента | пропорциональные, как в макете: `tabular-nums` снят 27.09.2026 решением владельца (ширина бейджа при смене процента меняется) |

**Цвет варианта целиком описан студией**, ролью инлайном не задаётся: у бейджа три
свойства на вариант (bg, border, color), и держать их согласованными должен один
источник. Своих значений в вариантах нет ни одного.

Состояний нет (бейдж статичный, декоративный — не контрол). Обновление — через
`arrow-components-builder` («обнови awds-component-badge»).

## Что сейчас расходится с макетом

Сверка `component-figma-check` 07.10.2026: 238 ячеек, 28 расхождений, все на стороне макета.

- **`market-percent` в макете привязан к устаревшей копии библиотечной переменной.** Цепочка
  та же, что у `system-accent` (`badge/market/percent/bg-rest → accent/core → fuchsia/50`), но
  импорт старый (`…/173:…` против `…/318:…`), и Figma резолвит `bd21e9` вместо `ca21e9`.
  Фон и обводка, 14 ячеек. Код прав (`accent-core`); лечится в Figma приёмом обновлений
  библиотеки токенов.

## Размеры (7)

`.badge--{N}`, N — `600 500 400 300 200 100 50`. По умолчанию `badge--400`. Размер задаёт padding, gap между слотами, размер иконки, скругление и типографику лейбла.

## Структура разметки

Инлайновый `<span class="badge badge-market-percent badge--{N}">` с любой комбинацией:

- **Лейбл** — `<span class="badge__label">-30%</span>` (overflow/ellipsis не задевает иконки).
- **Иконки-слоты** — `<svg class="badge__icon">` или прямой `<svg>` ребёнок. Можно prefix (до лейбла), suffix (после), или оба.
- **Type=Icon** (только иконка) — пилюля без `__label` и с классом `badge--icon-only`: квадрат с одинаковым отступом со всех сторон. Без класса бейдж шире макета на 4–16px — отступ по бокам у текстового вида больше.
- **Шрифт заголовков** — модификатор `badge--font-heading` ставит надписи гарнитуру заголовков (`--awds-font-family-heading`), как `btn--font-heading` у кнопки. Кегль и высота остаются от ступени, бейдж становится шире. Для промо-страниц, где плашка стоит рядом с заголовком; на карточке товара не нужен.

Gap между слотами и горизонтальный padding управляются токенами размера — руками отступы не ставим.

## CSS

Один файл — `references/badge.css` (база `.badge` + 17 вариантов `.badge-market-*` / `.badge-system-*` / `.badge-status-*` + 7 размеров). Подключается один раз глобально.

Визуальный QA — `references/preview.html` (storybook, `file://`): матрица размер × (тип text/icon) + контекст на карточке товара.

## Алгоритм использования

1. Разметка (инлайновый `<span>`):
   - только процент: `<span class="badge badge-market-percent badge--400"><span class="badge__label">-30%</span></span>`
   - с иконкой слева: `<span class="badge badge-market-percent badge--400"><svg class="badge__icon" ...></svg><span class="badge__label">-30%</span></span>`
   - только иконка: `<span class="badge badge-market-percent badge--200 badge--icon-only"><svg class="badge__icon" ...></svg></span>`
   - шрифтом заголовков: `<span class="badge badge-system-success badge--300 badge--font-heading"><span class="badge__label">более 500 тыс. товаров</span></span>`
2. Выбери размер `badge--{N}` под контекст (на карточке товара обычно 200–400).
3. Позиционирование в углу карточки/фото — на стороне потребителя: контейнер `position: relative`, бейдж `position: absolute; top/left`.
4. Подключи `references/badge.css`. Нужны ячейки слоя State темы (`--awds-state-badge-*`) и базовые токены DS (`--awds-size-rectangle-*`, `--awds-control-*`, `--awds-font-*`).

## Refresh

```
обнови awds-component-badge под Figma
```

ACB зайдёт в Figma по ссылке (`component.meta.json`), сравнит снапшот, обновит `badge.css` + preview. Документация (этот файл и `{variant}.md`) — не трогается.
