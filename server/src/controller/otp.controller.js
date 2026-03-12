import OTP from '../models/otp.model.js';
import User from '../models/user.model.js';
import { hashPasswrord } from '../utils/helper.js';
import { sendmail } from '../utils/mailer.js';

export const passwordChangeOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.authProvider === 'google') {
      return res.status(400).json({
        message: 'Password change not allowed for Google authenticated users',
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const generatedOtp = await OTP.create({
      email,
      otp,
    });
    await generatedOtp.save();

    const sendOtpTomMail = await sendmail(email, otp);

    if (!sendOtpTomMail) {
      return res.status(500).json({ message: 'Error in sending mail' });
    }
    res.status(200).json({ message: 'OTP sent successfully', otp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const passwordChangeVerifyOtp = async (req, res) => {
  try {
    const { oldEmail, newPassword, otp } = req.body;
    if (!oldEmail || !newPassword || !otp) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await User.findOne({ email: oldEmail });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    const otpRecord = await OTP.findOne({ email: oldEmail, otp });
    if (!otpRecord) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    user.password = await hashPasswrord(newPassword);
    await user.save();
    await OTP.deleteOne({ email: oldEmail, otp });

    res.status(200).json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const sendSignupOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res
        .status(404)
        .json({ message: 'User already exists try logging in' });
    }

    const existingOtp = await OTP.findOne({ email });
    if (existingOtp) {
      await OTP.deleteOne({ email });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const generatedOtp = await OTP.create({
      email,
      otp,
    });
    await generatedOtp.save();

    const sendOtpTomMail = await sendmail(email, otp);

    if (!sendOtpTomMail) {
      return res.status(500).json({ message: 'Error in sending mail' });
    }

    res.status(200).json({ message: 'OTP sent successfully', otp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const verifySignupOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res
        .status(404)
        .json({ message: 'User already exists try logging in' });
    }
    const otpRecord = await OTP.findOne({ email, otp });
    if (!otpRecord) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    await OTP.deleteOne({ email, otp });

    res.status(200).json({ message: 'otp verified successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
