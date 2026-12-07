## 1. Сервер: репозиторий

- [x] 1.1 Изменить `findAll(hideDone?: boolean)` в `server/repositories/cards.repository.ts` — добавить параметр, при `hideDone === true` формировать SQL с `WHERE is_done = false`, при отсутствии параметра или `false` — без WHERE — проверить, что `hideDone=true` возвращает только `is_done=false`, а без параметра — все карточки

## 2. Сервер: сервис и контроллер

- [x] 2.1 Изменить `getAllCards(hideDone?: boolean)` в `server/services/cards.service.ts` — передать параметр в `repo.findAll(hideDone)` — проверить, что TypeScript-компилятор не выдаёт ошибок
- [x] 2.2 В `getAllCardsHandler` в `server/controllers/cards.controller.ts` извлечь `req.query.hideDone`, валидировать (строка `"true"`, `"false"` или `undefined`), при негодном значении вернуть `400` + JSON с ошибкой, при валидном — передать `boolean` в `getAllCards` — проверить, что `?hideDone=abc` возвращает 400, `?hideDone=true` и `?hideDone=false` возвращают 200

## 3. Клиент: API и компонент

- [x] 3.1 Изменить `fetchCards(hideDone?: boolean)` в `client/src/api/cards.ts` — добавить параметр, при `hideDone === true` добавить `?hideDone=true` к URL, при `hideDone === false` добавить `?hideDone=false` — проверить, что функция экспортируется и формирует правильный URL
- [x] 3.2 В `BoardColumn` убрать клиентскую фильтрацию `cards.filter()` — проверить, что компонент передаёт `hideDone` из хранилища в `fetchCards`

## 4. Верификация

- [x] 4.1 Запустить `npm run lint` в `client/` — линтинг проходит без ошибок
- [x] 4.2 Запустить сервер и клиент, проверить сценарии:
  - `GET /cards` без параметра → все карточки
  - `GET /cards?hideDone=true` → только невыполненные
  - `GET /cards?hideDone=false` → все карточки
  - `GET /cards?hideDone=abc` → 400 + JSON с ошибкой
  - Включение фильтра в UI → карточки с `isDone: true` исчезают
  - Выключение фильтра в UI → все карточки возвращаются
