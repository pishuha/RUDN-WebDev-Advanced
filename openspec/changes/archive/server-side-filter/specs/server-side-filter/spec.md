## Purpose

Перенос фильтрации «скрыть выполненные» с клиента на сервер. Серверный роут `GET /cards` принимает параметр `hideDone` в строке запроса и возвращает отфильтрованный список карточек.

## ADDED Requirements

### Requirement: Фильтрация по статусу выполнения

Сервер SHALL обрабатывать параметр `hideDone` в строке запроса роута `GET /cards`. Параметр принимает строковые значения `"true"` или `"false"`.

#### Scenario: Запрос без параметра hideDone

- **WHEN** отправлен `GET /cards` без параметра `hideDone`
- **THEN** сервер возвращает статус `200` и JSON со всеми карточками (без WHERE по `is_done`)

#### Scenario: Запрос с hideDone=true

- **WHEN** отправлен `GET /cards?hideDone=true`
- **THEN** сервер возвращает статус `200` и JSON только с карточками, у которых `is_done = false`

#### Scenario: Запрос с hideDone=false

- **WHEN** отправлен `GET /cards?hideDone=false`
- **THEN** сервер возвращает статус `200` и JSON со всеми карточками (без WHERE по `is_done`)

#### Scenario: Негодное значение hideDone

- **WHEN** отправлен `GET /cards?hideDone=abc`
- **AND** значение не является `"true"` или `"false"`
- **THEN** сервер возвращает статус `400` и JSON `{ "error": "Параметр hideDone должен быть true или false" }`

### Requirement: Клиент передаёт hideDone в запросе

Клиент SHALL передавать значение `hideDone` из Zustand-хранилища как параметр запроса `GET /cards?hideDone=true` или `GET /cards?hideDone=false`.

#### Scenario: Клиент передаёт hideDone=true

- **WHEN** `hideDone` в хранилище равно `true`
- **THEN** клиент отправляет `GET /cards?hideDone=true`

#### Scenario: Клиент передаёт hideDone=false

- **WHEN** `hideDone` в хранилище равно `false`
- **THEN** клиент отправляет `GET /cards?hideDone=false`
