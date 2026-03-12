import express from 'express';
import {
  login,
  logout,
  signup,
  setToken,
} from '../controller/auth.controller.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/set-token', setToken);
router.get('/logout', logout);

export default router;
