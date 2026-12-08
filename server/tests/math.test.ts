import { describe, it, expect } from 'vitest';

describe('математика', () => {
  it('сложение и вычитание работают', () => {
    expect(2 + 2).toBe(4);
    expect(10 - 3).toBe(7);
  });

  it('возведение в степень работает', () => {
    expect(2 ** 3).toBe(8);
  });
});
