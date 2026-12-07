import { Router } from 'express';
import { getAllCardsHandler, createCardHandler, deleteCardHandler } from '../controllers/cards.controller.ts';
import { validateNewCard } from '../middleware/validateNewCard.ts';

const router = Router();

router.get('/', getAllCardsHandler);
router.post('/', validateNewCard, createCardHandler);
router.delete('/:id', deleteCardHandler);

export default router;
