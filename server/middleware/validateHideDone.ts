import type { Request, Response, NextFunction } from 'express';

export function validateHideDone(req: Request, res: Response, next: NextFunction): void {
  const raw = req.query.hideDone;
  if (raw !== undefined && raw !== 'true' && raw !== 'false') {
    res.status(400).json({ error: "Параметр hideDone должен быть true или false" });
    return;
  }
  next();
}
