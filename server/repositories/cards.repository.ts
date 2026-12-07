import { pool } from '../db/pool.ts';
import type { Card, CardRow } from '../types/card.ts';
import { toCard } from '../types/card.ts';

export async function findAll(hideDone?: boolean): Promise<Card[]> {
  const whereClause = hideDone === true ? 'WHERE is_done = false' : '';
  const res = await pool.query<CardRow>(`SELECT id, title, is_done, is_urgent FROM cards ${whereClause}`);
  return res.rows.map(toCard);
}

export async function create(title: string, ownerId: number): Promise<Card> {
  const res = await pool.query<CardRow>(
    'INSERT INTO cards (title, is_done, is_urgent, owner_id) VALUES ($1, false, false, $2) RETURNING id, title, is_done, is_urgent',
    [title, ownerId]
  );
  return toCard(res.rows[0]);
}

export async function remove(id: number): Promise<boolean> {
  const res = await pool.query('DELETE FROM cards WHERE id = $1 RETURNING id', [id]);
  return res.rows.length > 0;
}

export async function toggle(id: number, isDone: boolean): Promise<Card | undefined> {
  const res = await pool.query<CardRow>(
    'UPDATE cards SET is_done = $2 WHERE id = $1 RETURNING id, title, is_done, is_urgent',
    [id, isDone]
  );
  if (res.rows.length === 0) return undefined;
  return toCard(res.rows[0]);
}
