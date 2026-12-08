import type { Request, Response } from 'express';
import { getAllCards, createCard, deleteCard, toggleCard } from '../services/cards.service.ts';

export async function getAllCardsHandler(req: Request, res: Response): Promise<void> {
  const raw = req.query.hideDone;
  const hideDone = raw === 'true' ? true : undefined;
  const cards = await getAllCards(hideDone);
  res.json(cards);
}

export async function createCardHandler(req: Request, res: Response): Promise<void> {
  const { title } = req.body;
  const card = await createCard(title.trim());
  res.status(201).json(card);
}

export async function deleteCardHandler(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const deleted = await deleteCard(id);
  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  res.status(200).json({ deleted: true });
}

export async function toggleCardHandler(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const { isDone } = req.body;
  const card = await toggleCard(id, isDone);
  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  res.status(200).json(card);
}
