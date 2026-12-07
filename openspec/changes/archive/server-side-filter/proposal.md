## Why

Сейчас фильтрация «скрыть выполненные» выполняется на клиенте — `BoardColumn` фильтрует весь массив карточек через `cards.filter()`. При большом количестве карточек это неэффективно: клиент загружает все данные, а сервер не умеет фильтровать.

## What Changes

- Перенести фильтрацию с клиента на сервер.
- Серверный роут `GET /cards` начнёт принимать параметр `hideDone` в строке запроса (`req.query.hideDone`).
- Если `hideDone=true` — сервер вернёт только карточки с `is_done=false`.
- Если параметр отсутствует или `hideDone=false` — сервер вернёт все карточки (без WHERE по `is_done`).
- Клиент (`BoardColumn`) передаст `hideDone` из Zustand-хранилища как параметр запроса.
- Клиентская фильтрация через `cards.filter()` будет убрана — сервер уже возвращает отфильтрованный список.

## Capabilities

### Modified Capabilities
- `cards-api`: Роут `GET /cards` поддерживает параметр `?hideDone=true/false` в строке запроса. При `hideDone=true` возвращается только `is_done=false`. При отсутствии параметра — все карточки.

## Impact

- `server/repositories/cards.repository.ts` — функция `findAll()` получит параметр `hideDone: boolean | undefined`, SQL-запрос добавит `WHERE is_done = false` при `hideDone === true`.
- `server/services/cards.service.ts` — `getAllCards(hideDone)` передаст параметр в репозиторий.
- `server/controllers/cards.controller.ts` — `getAllCardsHandler` извлечёт `req.query.hideDone` и передаст в сервис.
- `client/src/api/cards.ts` — `fetchCards(hideDone?)` добавит `?hideDone=true` к URL.
- `client/src/components/BoardColumn/BoardColumn.tsx` — убрать клиентскую фильтрацию, передавать `hideDone` в `fetchCards`.
