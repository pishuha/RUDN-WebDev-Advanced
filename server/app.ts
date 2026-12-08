import express from 'express';
import cardsRouter from './routes/cards.routes.ts';

const app = express();

app.use(express.json());

app.use('/cards', cardsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Путь не найден" });
});

app.use((err: unknown, req: import('express').Request, res: import('express').Response, next: import('express').NextFunction) => {
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

export default app;
