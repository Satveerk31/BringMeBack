import dotenv from 'dotenv';
import { Resend } from 'resend';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const disposableDomains = require('disposable-email-domains');

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

export const isDisposableEmail = (email) => {
  const domain = email.split('@')[1]?.toLowerCase();
  return disposableDomains.includes(domain);
};

export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return regex.test(email);
};

export const sendmail = async (to, otp) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.SENDER_EMAIL || 'BringMeBack <onboarding@resend.dev>',
      to: [to],
      subject: 'Your OTP Code',
      text: 'Your OTP code is: ' + otp,
    });

    if (error) {
      console.log('Error in sending mail', error);
      return false;
    }

    console.log('Email sent:', data.id);
    return true;
  } catch (err) {
    console.log('Error in sending mail', err);
    return false;
  }
};

export const sendContactMessageToCreator = async (
  name,
  email,
  subject,
  message
) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.SENDER_EMAIL || 'BringMeBack <onboarding@resend.dev>',
      to: [process.env.EMAIL],
      subject: subject,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    if (error) {
      console.log('Error in sending mail', error);
      return false;
    }

    console.log('Email sent:', data.id);
    return true;
  } catch (err) {
    console.log('Error in sending mail', err);
    return false;
  }
};
