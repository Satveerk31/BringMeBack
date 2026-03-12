import cloudinary from '../config/cloudinary.js';
import User from '../models/user.model.js';
import {
  clearCookies,
  generateToken,
  hashPasswrord,
  verifyPassword,
} from '../utils/helper.js';

//signup --> /api/auth/signup
export const signup = async (req, res) => {
  try {
    const { username, email, password, avatarUrl } = req.body;
    if (!username || !email || !password || !avatarUrl) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const cloudinaryRes = await cloudinary.uploader.upload(avatarUrl, {
      folder: 'avatars',
      width: 150,
      crop: 'scale',
    });

    if (!cloudinaryRes.secure_url) {
      return res.status(500).json({ message: 'Image upload failed' });
    }

    const avatarCloudinaryUrl = cloudinaryRes.secure_url;

    const hashedPassword = await hashPasswrord(password);
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
      avatarUrl: avatarCloudinaryUrl,
    });
    const token = await generateToken(newUser._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'None',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(201).json({
      message: 'User created successfully',
      user: {
        userId: newUser._id,
        username: newUser.username,
        email: newUser.email,
        avatarUrl: newUser.avatarUrl,
      },
      token: token,
    });
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
    console.log(err);
  }
};

//login --> /api/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const token = await generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'None',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      message: 'Login successful',
      user: {
        userId: user._id,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl,
      },
      token: token,
    });
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
    console.log(err);
  }
};

//set-token --> /api/user/auth/set-token (used by OAuth flow)
export const setToken = async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ message: 'Token is required' });
    }

    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'None',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({ message: 'Token set successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
    console.log(err);
  }
};

//logout --> /api/auth/logout
export const logout = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: 'User not logged in' });
    }
    clearCookies(res);
    res.status(200).json({ message: 'Logout successful' });
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
    console.log(err);
  }
};
