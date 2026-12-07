import type { Request, Response } from 'express';
import { getAllCards, createCard, deleteCard, toggleCard } from '../services/cards.service.ts';

export async function getAllCardsHandler(req: Request, res: Response): Promise<void> {
  const cards = await getAllCards();
  res.json(cards);
}

export async function createCardHandler(req: Request, res: Response): Promise<void> {
  const { title } = req.body;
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

export async function toggleCardHandler(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const { isDone } = req.body;
  const card = await toggleCard(Array.isArray(id) ? id[0] : id, isDone);
  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  res.status(200).json(card);
}
