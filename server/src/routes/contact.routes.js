import express from 'express';
import { sendContactMessage } from '../controller/contact.controller.js';

const router = express.Router();

router.post('/contact-message', sendContactMessage);

export default router;
