import express from 'express';
import { userAuth } from '../middlewares/userAuth.middleware.js';
import {
  getUserCreatedItems,
  getUserProfile,
  updateItemRecoveryStatus,
  updateUserProfile,
} from '../controller/user.controller.js';

const router = express.Router();

router.get('/profile', userAuth, getUserProfile);
router.post('/profile/update', userAuth, updateUserProfile);
router.get('/items', userAuth, getUserCreatedItems);
router.post('/update/recovery/status', userAuth, updateItemRecoveryStatus);

export default router;
