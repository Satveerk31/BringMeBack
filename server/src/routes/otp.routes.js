import express from 'express';
import {
  passwordChangeOtp,
  passwordChangeVerifyOtp,
  sendSignupOtp,
  verifySignupOtp,
} from '../controller/otp.controller.js';

const router = express.Router();

router.post('/send/signup-otp', sendSignupOtp);
router.post('/verify/signup-otp', verifySignupOtp);
router.post('/send/reset-otp', passwordChangeOtp);
router.post('/verify/reset-otp', passwordChangeVerifyOtp);

export default router;
