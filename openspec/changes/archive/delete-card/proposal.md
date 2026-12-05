## Why

У карточек на доске нет способа удаления — пользователь не может убрать ненужную или уже выполненную задачу, не прибегая к манипуляциям с `db.json`.

## What Changes

- Добавить функцию `deleteCard(id)` в `api/cards.ts`, отправляющую `DELETE /api/cards/:id`.
- Добавить кнопку удаления в компонент `BoardCard`.
- Перед удалением показывать подтверждение через `window.confirm` — если пользователь отменяет, карточка остаётся на месте.
- После успешного удаления — инвалидировать кэш React Query, список карточек обновится автоматически.
- Проприктировать `id` и `onDelete` от `App.tsx` → `BoardColumn` → `BoardCard`.

## Capabilities

### New Capabilities
- `delete-card`: Возможность удалить карточку с доски. Кнопка удаления находится в каждой карточке, перед удалением показывается `window.confirm` — если пользователь отменяет, карточка не удаляется. Успешное удаление инвалидирует кэш карточек через React Query.

### Modified Capabilities
- (нет)

## Impact

- `client/src/api/cards.ts` — добавить `deleteCard(id: string)`.
- `client/src/components/BoardCard/BoardCard.tsx` — добавить кнопку удаления и prop `onDelete`.
- `client/src/components/BoardColumn/BoardColumn.tsx` — прокинуть `id` и `onDelete` в `BoardCard`.
- `client/src/App.tsx` — создать мутацию `useMutation` для удаления и передать `onDelete` вниз.
- `client/src/components/BoardCard/BoardCard.module.css` — стили для кнопки удаления.
