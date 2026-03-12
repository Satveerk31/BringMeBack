import { verifyToken } from '../utils/helper.js';

export const userAuth = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        message: 'Unauthorized: No token provided',
      });
    }

    const decoded = verifyToken(token);
    req.user = { _id: decoded.id };
    next();
  } catch (err) {
    console.error('User Auth Middleware Error:', err);
    return res.status(500).json({
      message: 'Server error',
    });
  }
};
