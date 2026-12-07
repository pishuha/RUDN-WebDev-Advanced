import type { Request, Response } from 'express';
import { getAllCards, createCard, deleteCard } from '../services/cards.service.js';

export async function getAllCardsHandler(req: Request, res: Response): Promise<void> {
  const cards = await getAllCards();
  res.json(cards);
}

export async function createCardHandler(req: Request, res: Response): Promise<void> {
  const { title } = req.body;
  if (!title || !title.trim()) {
    res.status(400).json({ error: "Название не может быть пустым" });
    return;
  }
  const card = await createCard(title.trim());
  res.status(201).json(card);
}

export async function deleteCardHandler(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const deleted = await deleteCard(Array.isArray(id) ? id[0] : id);
  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  res.status(200).json({ deleted: true });
}
