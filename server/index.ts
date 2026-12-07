import express from 'express';
import { randomUUID } from 'node:crypto';
import type { Card } from './types/card.js';

const app = express();
const PORT = 3001;

app.use(express.json());

// Данные из client/db.json
const cards: Card[] = [
  { id: "1", title: "Спроектировать структуру доски", isDone: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false }
];

app.get('/cards', (req, res) => {
  res.json(cards);
});

app.post('/cards', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Название не может быть пустым" });
  }
  const card: Card = { id: randomUUID(), title: title.trim(), isDone: false };
  cards.push(card);
  return res.status(201).json(card);
});

app.delete('/cards/:id', (req, res) => {
  const { id } = req.params;
  const index = cards.findIndex(c => c.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }
  const [deleted] = cards.splice(index, 1);
  return res.status(200).json(deleted);
});

app.use((req, res) => {
  res.status(404).json({ error: "Путь не найден" });
});

app.use((err: unknown, req: import('express').Request, res: import('express').Response, next: import('express').NextFunction) => {
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});