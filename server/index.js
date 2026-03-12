import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './src/routes/auth.routes.js';
import oauthRoutes from './src/routes/oauth.routes.js';
import otpRoutes from './src/routes/otp.routes.js';
import itemRoutes from './src/routes/item.routes.js';
import userRoutes from './src/routes/user.routes.js';
import conactRoutes from './src/routes/contact.routes.js';
import cookieParser from 'cookie-parser';
import connectDB from './src/config/DB.js';
import cors from 'cors';

const app = express();
dotenv.config();
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

connectDB();

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => {
  res.send('API is running....');
});

app.get('/api/health', (req, res) => {
  try {
    res.status(200).json({ message: 'Server is healthy' });
  } catch (err) {
    res.status(500).json({ message: 'Server is down' });
  }
});

app.use('/api/user/auth', authRoutes);
app.use('/api/auth', oauthRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/item', itemRoutes);
app.use('/api/user', userRoutes);
app.use('/api/send', conactRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
