import type { Card } from "../types/card";

export async function fetchCards(hideDone?: boolean): Promise<Card[]> {
  const url = hideDone === true
    ? "/api/cards?hideDone=true"
    : hideDone === false
      ? "/api/cards?hideDone=false"
      : "/api/cards";
  const response = await fetch(url);
  if (!response.ok) throw new Error("Не удалось загрузить карточки");
  return response.json();
}

export async function createCard(data: { title: string; isDone: boolean }): Promise<Card> {
  const response = await fetch("/api/cards", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Не удалось создать карточку");
  return response.json();
}

export async function deleteCard(id: string): Promise<void> {
  const response = await fetch(`/api/cards/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Не удалось удалить карточку");
}

export async function toggleCard(id: string, isDone: boolean): Promise<Card> {
  const response = await fetch(`/api/cards/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isDone }),
  });
  if (!response.ok) throw new Error("Не удалось изменить статус карточки");
  return response.json();
}
