import express from 'express';
import cardsRouter from './routes/cards.routes.ts';
import { pool } from './db/pool.ts';

const app = express();
const PORT = 3001;

app.use(express.json());

app.use('/cards', cardsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Путь не найден" });
});

app.use((err: unknown, req: import('express').Request, res: import('express').Response, next: import('express').NextFunction) => {
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

(async () => {
  const check = await pool.query("SELECT count(*) FROM cards");
  console.log("Карточек в базе:", check.rows[0].count);
})();

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});