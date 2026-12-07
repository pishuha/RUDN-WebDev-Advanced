# Отчёт о работе с агентом: mark-card-done

**Ветка:** `feature/mark-card-done` · **Коммитов:** 5 · **Период:** 2026-12-07 — 2026-12-07

| Шаг | Что сделал агент | Что я правил руками и почему |
| --- | --- | --- |
| 1.1 | Добавил `toggleCard(id)` в `cards.service.ts` — поиск, инверсия `isDone`, возврат `Card | undefined` | Коммитила все изменения |
| 2.1 | Добавил `toggleCardHandler` в `cards.controller.ts` — `req.params.id` → сервис, 200/404 | — |
| 2.2 | Добавил `router.patch('/:id', toggleCardHandler)` в `cards.routes.ts` | — |
| 3.1 | Добавил `toggleCard(id)` в `api/cards.ts` — `PATCH /api/cards/:id` | — |
| 4.1 | Добавил prop `onToggle` и кнопку-чекбокс (✓/○) в `BoardCard` | — |
| 4.2 | Добавил CSS-стили для `.toggleBtn` в `BoardCard.module.css` | — |
| 5.1 | Добавил `toggleMutation` в `App.tsx` с инвалидацией кэша | — |
| 5.2 | Проприктировал `onToggle` через `App → BoardColumn → BoardCard` | — |
| — | — | Исправила `toggleCard` на `toggleCard(id, isDone)` (принимает значение, не инвертирует) |
| — | — | Создала `validateToggleCard.ts` — проверка `typeof isDone === 'boolean'`, 400 при ошибке |
| — | — | Обновила клиент: `toggleCard(id, isDone)` с телом запроса `{ isDone }` |
| — | — | Проверила в браузере и через curl (включая 400 для не-boolean) |

## Что осталось незакрытым

Ничего — все шаги tasks.md выполнены и проверены.
