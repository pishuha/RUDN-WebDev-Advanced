import express from 'express';

const app = express();
const PORT = 3001;

// Данные из client/db.json
const cards = [
  { id: "1", title: "Спроектировать структуру доски", isDone: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false }
];

app.get('/cards', (req, res) => {
  res.json(cards);
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});