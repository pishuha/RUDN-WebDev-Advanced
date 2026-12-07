export type Card = {
  id: number;
  title: string;
  isDone: boolean;
  isUrgent?: boolean;
};

export type CardRow = {
  id: number;
  title: string;
  is_done: boolean;
  is_urgent?: boolean;
};

export function toCard(row: CardRow): Card {
  return {
    id: row.id,
    title: row.title,
    isDone: row.is_done,
    isUrgent: row.is_urgent,
  };
}
