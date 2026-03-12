import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
  },
  password: {
    type: String,
  },
  authProvider: {
    type: String,
    default: 'local',
    enum: ['local', 'google'],
  },
  providerId: {
    type: String,
  },
  avatarUrl: {
    type: String,
    default:
      'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fprofile&ved=0CBYQjRxqFwoTCPjh38itu5IDFQAAAAAdAAAAABAH&opi=89978449',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model('User', userSchema);
export default User;
