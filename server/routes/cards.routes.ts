import { Router } from 'express';
import { getAllCardsHandler, createCardHandler, deleteCardHandler, toggleCardHandler } from '../controllers/cards.controller.ts';
import { validateNewCard } from '../middleware/validateNewCard.ts';
import { validateToggleCard } from '../middleware/validateToggleCard.ts';

const router = Router();

router.get('/', getAllCardsHandler);
router.post('/', validateNewCard, createCardHandler);
router.delete('/:id', deleteCardHandler);
router.patch('/:id', validateToggleCard, toggleCardHandler);

export default router;
