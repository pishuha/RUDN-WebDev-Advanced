## 1. API-слой

- [ ] 1.1 Добавить функцию `deleteCard(id: string)` в `client/src/api/cards.ts` — отправить `DELETE /api/cards/:id`, вернуть `Promise<void>` — проверить, что функция экспортируется и вызывает `fetch` с правильным методом и URL

## 2. Кнопка удаления в карточке

- [ ] 2.1 Добавить props `id: string` и `onDelete: (id: string) => void` в `BoardCardProps` — проверить, что TypeScript-компилятор не выдаёт ошибок
- [ ] 2.2 Добавить кнопку удаления (`✕`) в JSX `BoardCard`, обернуть карточку в `<div>` с `position: relative` — проверить, что кнопка рендерится в правом верхнем углу
- [ ] 2.3 Настроить обработчик клика на кнопку: `onClick={() => { if (window.confirm("Удалить карточку?")) onDelete(id); }}` — проверить, что отмена не вызывает `onDelete`, подтверждение вызывает
- [ ] 2.4 Добавить CSS-стили в `BoardCard.module.css`: `position: absolute` для кнопки, `opacity: 0` по умолчанию, `opacity: 1` при `:hover` на карточке, плавный `transition` — проверить, что кнопка появляется при наведении

## 3. Передача данных вниз

- [ ] 3.1 В `BoardColumn` прокинуть `id={card.id}` и `onDelete` в `<BoardCard>` — проверить, что `id` передаётся для каждой карточки
- [ ] 3.2 В `App.tsx` добавить `useMutation` с `mutationFn: deleteCard` и `onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cards"] })` — проверить, что мутация инвалидирует кэш
- [ ] 3.3 В `App.tsx` создать обёртку `onDelete = (id: string) => mutation.mutate(id)` и передать её в `BoardColumn` — проверить, что цепочка `App → BoardColumn → BoardCard` работает

## 4. Верификация

- [ ] 4.1 Запустить `npm run lint` в `client/` — линтинг проходит без ошибок
- [ ] 4.2 Запустить `npm run dev` в `client/` и проверить сценарии:
  - Кнопка удаления не видна при открытии карточки
  - Кнопка удаления появляется при наведении
  - Нажатие «Отмена» в `window.confirm` — карточка остаётся
  - Нажатие «ОК» в `window.confirm` — карточка удаляется и исчезает из списка
