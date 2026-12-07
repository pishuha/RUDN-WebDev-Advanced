## 1. Сервер: сервис

- [x] 1.1 Добавить функцию `toggleCard(id: string): Promise<Card | undefined>` в `server/services/cards.service.ts` — найти карточку по `id`, инвертировать `isDone`, вернуть обновлённую карточку; если не найдена — вернуть `undefined` — проверить, что функция экспортируется и корректно инвертирует `isDone`

## 2. Сервер: контроллер и роутер

- [x] 2.1 Добавить `toggleCardHandler(req: Request, res: Response)` в `server/controllers/cards.controller.ts` — извлечь `id` из `req.params`, вызвать `toggleCard`, вернуть `200` + карточку или `404` + JSON с ошибкой — проверить, что TypeScript-компилятор не выдаёт ошибок
- [x] 2.2 Добавить `router.patch('/:id', toggleCardHandler)` в `server/routes/cards.routes.ts` — проверить, что роутер импортирует `toggleCardHandler`

## 3. Клиент: API

- [x] 3.1 Добавить функцию `toggleCard(id: string)` в `client/src/api/cards.ts` — отправить `PATCH /api/cards/:id` без тела запроса — проверить, что функция экспортируется и вызывает `fetch` с методом `PATCH`

## 4. Клиент: кнопка-чекбокс в карточке

- [x] 4.1 Добавить prop `onToggle: (id: string) => void` в `BoardCardProps` и `<input type="checkbox">` в JSX `BoardCard` — проверить, что чекбокс отмечен при `isDone: true` и не отмечен при `isDone: false`
- [x] 4.2 Добавить CSS-стили для чекбокса в `BoardCard.module.css` — проверить, что чекбокс визуально отличается от кнопки удаления и не перекрывает текст заголовка

## 5. Клиент: передача данных вниз

- [x] 5.1 В `App.tsx` добавить `useMutation` с `mutationFn: toggleCard` и `onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cards"] })` — проверить, что мутация инвалидирует кэш
- [x] 5.2 В `App.tsx` создать обёртку `onToggle = (id: string) => toggleMutation.mutate(id)` и передать её в `BoardColumn` — проверить, что цепочка `App → BoardColumn → BoardCard` работает

## 6. Верификация

- [x] 6.1 Запустить `npm run lint` в `client/` — линтинг проходит без ошибок
- [x] 6.2 Запустить сервер и клиент, проверить сценарии:
  - Карточка с `isDone: false` → чекбокс не отмечен, клик → `isDone: true`, чекбокс отмечен
  - Карточка с `isDone: true` → чекбокс отмечен, клик → `isDone: false`, чекбокс не отмечен
  - Карточка с `isDone: true` → `opacity: 0.5`, `text-decoration: line-through`
  - `PATCH /api/cards/999` → сервер возвращает 404
