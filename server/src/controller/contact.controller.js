import {
  isDisposableEmail,
  isValidEmail,
  sendContactMessageToCreator,
} from '../utils/mailer.js';

export const sendContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (isDisposableEmail(email)) {
      return res.status(400).json({
        message: 'Temporary email addresses are not allowed',
      });
    }

    const sendmail = await sendContactMessageToCreator(
      name,
      email,
      subject,
      message
    );
    if (sendmail) {
      res.status(200).json({ message: 'Message sent successfully' });
    } else {
      res.status(500).json({
        message:
          'Failed to send message! Try checking your email and try again',
      });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
