import { Router } from 'express';
import { getAllCardsHandler, createCardHandler, deleteCardHandler, toggleCardHandler } from '../controllers/cards.controller.ts';
import { validateNewCard } from '../middleware/validateNewCard.ts';
import { validateToggleCard } from '../middleware/validateToggleCard.ts';
import { validateHideDone } from '../middleware/validateHideDone.ts';

const router = Router();

router.get('/', validateHideDone, getAllCardsHandler);
router.post('/', validateNewCard, createCardHandler);
router.delete('/:id', deleteCardHandler);
router.patch('/:id', validateToggleCard, toggleCardHandler);

export default router;
