import request from 'supertest';
import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import app from '../app.ts';
import { pool } from '../db/pool.ts';
import { resetDb } from './resetDb.ts';

describe('Cards API', () => {
  beforeEach(async () => {
    await resetDb();
  });

  it('GET /cards — возвращает 200 и массив', async () => {
    const res = await request(app).get('/cards');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /cards с валидным title — возвращает 201 и созданную карточку', async () => {
    const res = await request(app)
      .post('/cards')
      .send({ title: 'Тестовая карточка' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Тестовая карточка');
  });

  it('POST /cards с пустым title — возвращает 400', async () => {
    const res = await request(app)
      .post('/cards')
      .send({ title: '' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Название не может быть пустым');
  });

  it('PATCH /cards/:id с { isDone: true } — возвращает 200 и обновлённую карточку', async () => {
    const res = await request(app)
      .patch('/cards/1')
      .send({ isDone: true });
    expect(res.status).toBe(200);
    expect(res.body.isDone).toBe(true);
  });

  it('DELETE /cards/:id — возвращает 200 и подтверждение удаления', async () => {
    const res = await request(app).delete('/cards/1');
    expect(res.status).toBe(200);
    expect(res.body.deleted).toBe(true);
  });

  afterAll(async () => {
    await pool.end();
  });
});
