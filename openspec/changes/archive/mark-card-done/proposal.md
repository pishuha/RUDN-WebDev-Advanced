## Why

У карточек нет способа изменить статус выполнения — пользователь может только удалить карточку, но не может отметить её как выполненную. Это ограничивает функциональность канбан-доски.

## What Changes

- Добавить роут `PATCH /cards/:id` на сервере для изменения поля `isDone`.
- Сервер ищет карточку по `id` из пути, инвертирует `isDone` и сохраняет. Если карточка не найдена — возвращает `404` + JSON с ошибкой.
- Добавить функцию `toggleCard(id)` в `api/cards.ts` на клиенте — отправляет `PATCH /api/cards/:id`.
- Добавить кнопку-чекбокс в `BoardCard` для переключения статуса.
- Проприктировать `onToggle` от `App.tsx` → `BoardColumn` → `BoardCard`.

## Capabilities

### New Capabilities
- `mark-card-done`: Изменение статуса выполнения карточки через `PATCH /cards/:id`. Сервер инвертирует поле `isDone` и возвращает обновлённую карточку. Если карточка не найдена — `404` + JSON с ошибкой. Клиент получает кнопку-чекбокс в каждой карточке для переключения статуса.

### Modified Capabilities
- (нет)

## Impact

- `server/services/cards.service.ts` — добавить `toggleCard(id: string)`.
- `server/controllers/cards.controller.ts` — добавить `toggleCardHandler`.
- `server/routes/cards.routes.ts` — добавить `PATCH /:id`.
- `client/src/api/cards.ts` — добавить `toggleCard(id)`.
- `client/src/components/BoardCard/BoardCard.tsx` — добавить кнопку-чекбокс и prop `onToggle`.
- `client/src/components/BoardColumn/BoardColumn.tsx` — прокинуть `onToggle` в `BoardCard`.
- `client/src/App.tsx` — создать мутацию `useMutation` для переключения и передать `onToggle` вниз.
- `client/src/components/BoardCard/BoardCard.module.css` — стили для чекбокса.
