import User from '../models/user.model.js';
import Items from '../models/item.model.js';
import cloudinary from '../config/cloudinary.js';

export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    res.status(200).json({
      message: 'User profile fetched successfully',
      user,
    });
  } catch (err) {
    console.error('Get User Profile Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    if (user.authProvider === 'google') {
      return res.status(400).json({
        message: 'Google authenticated users cannot update profile',
      });
    }

    const { username, avatarBase64 } = req.body;

    user.username = username || user.username;

    if (avatarBase64) {
      try {
        const uploadRes = await cloudinary.uploader.upload(avatarBase64, {
          folder: 'bringmeback/avatars',
          width: 400,
          height: 400,
          crop: 'fill',
          gravity: 'face',
        });
        user.avatarUrl = uploadRes.secure_url;
      } catch (uploadErr) {
        console.error('Cloudinary upload error:', uploadErr);
        return res
          .status(500)
          .json({ message: 'Failed to upload avatar image' });
      }
    }

    await user.save();

    res.status(200).json({
      message: 'User profile updated successfully',
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl,
        authProvider: user.authProvider,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    console.error('Update User Profile Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const getUserCreatedItems = async (req, res) => {
  try {
    const userId = req.user._id;
    const items = await Items.find({ reportedBy: userId })
      .populate('reportedBy', 'username email')
      .sort({ createdAt: -1 });
    res.status(200).json({
      message: 'User created items fetched successfully',
      items,
    });
  } catch (err) {
    console.error('Get User Created Items Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const updateItemRecoveryStatus = async (req, res) => {
  try {
    const userId = req.user._id;
    const { itemId, isRecovered } = req.body;

    const item = await Items.findOne({ _id: itemId, reportedBy: userId });
    if (!item) {
      return res.status(404).json({
        message: 'Item not found or you are not authorized to update this item',
      });
    }

    item.isRecovered = isRecovered;
    await item.save();

    res.status(200).json({
      message: 'Item recovery status updated successfully',
      item,
    });
  } catch (err) {
    console.error('Update Item Recovery Status Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};
