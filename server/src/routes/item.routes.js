import express from 'express';
import {
  createItem,
  getAllItems,
  getTotalItemsCount,
  getNearbyItems,
  getItemById,
  deleteItem,
} from '../controller/item.controller.js';
import { userAuth } from '../middlewares/userAuth.middleware.js';

const router = express.Router();

router.post('/create', userAuth, createItem);
router.get('/all', userAuth, getAllItems);
router.get('/count/items', userAuth, getTotalItemsCount);
router.get('/nearby', userAuth, getNearbyItems);
router.get('/:id', userAuth, getItemById);
router.delete('/delete/:id', userAuth, deleteItem);

export default router;
