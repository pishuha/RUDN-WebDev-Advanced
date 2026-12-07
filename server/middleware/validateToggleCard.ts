import type { Request, Response, NextFunction } from 'express';

export function validateToggleCard(req: Request, res: Response, next: NextFunction): void {
  const { isDone } = req.body;
  if (typeof isDone !== 'boolean') {
    res.status(400).json({ error: "Поле isDone должно быть boolean" });
    return;
  }
  next();
}
