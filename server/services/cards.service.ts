import { randomUUID } from 'node:crypto';
import type { Card } from '../types/card.js';

const cards: Card[] = [
  { id: "1", title: "Спроектировать структуру доски", isDone: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false }
];

export async function getAllCards(): Promise<Card[]> {
  return cards;
}

export async function createCard(title: string): Promise<Card> {
  const card: Card = { id: randomUUID(), title, isDone: false };
  cards.push(card);
  return card;
}

export async function deleteCard(id: string): Promise<boolean> {
  const index = cards.findIndex(c => c.id === id);
  if (index === -1) return false;
  cards.splice(index, 1);
  return true;
}

export async function toggleCard(id: string, isDone: boolean): Promise<Card | undefined> {
  const card = cards.find(c => c.id === id);
  if (!card) return undefined;
  card.isDone = isDone;
  return card;
}
