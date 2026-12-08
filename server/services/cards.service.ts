import * as repo from '../repositories/cards.repository.ts';

const CURRENT_USER_ID = 1;

export async function getAllCards(hideDone?: boolean): Promise<import('../types/card.ts').Card[]> {
  return repo.findAll(hideDone);
}

export async function createCard(title: string): Promise<import('../types/card.ts').Card> {
  return repo.create(title, CURRENT_USER_ID);
}

export async function deleteCard(id: number): Promise<boolean> {
  return repo.remove(id);
}

export async function toggleCard(id: number, isDone: boolean): Promise<import('../types/card.ts').Card | undefined> {
  return repo.toggle(id, isDone);
}
