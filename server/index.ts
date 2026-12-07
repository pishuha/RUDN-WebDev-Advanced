import express from 'express';
import { getAllCards, createCard, deleteCard } from './services/cards.service.js';

const app = express();
const PORT = 3001;

app.use(express.json());

app.get('/cards', async (_req, res) => {
  const cards = await getAllCards();
  res.json(cards);
});

app.post('/cards', async (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Название не может быть пустым" });
  }
  const card = await createCard(title.trim());
  return res.status(201).json(card);
});

app.delete('/cards/:id', async (req, res) => {
  const { id } = req.params;
  const deleted = await deleteCard(id);
  if (!deleted) {
    return res.status(404).json({ error: "Карточка не найдена" });
  }
  return res.status(200).json({ deleted: true });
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