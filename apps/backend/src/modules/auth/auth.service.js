const bcrypt = require('bcryptjs');
const User = require('./user.model');
const AppError = require('../../utils/AppError');
const { generateTokens } = require('../../utils/jwt');

const signup = async (userData) => {
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    throw new AppError('Email already in use', 400);
  }

  const hashedPassword = await bcrypt.hash(userData.password, 10);
  
  const user = new User({
    ...userData,
    password: hashedPassword,
  });

  const { accessToken, refreshToken } = generateTokens(user._id);
  user.refreshToken = refreshToken;
  
  await user.save();
  return { user, accessToken, refreshToken };
};

const login = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  const { accessToken, refreshToken } = generateTokens(user._id);
  user.refreshToken = refreshToken;
  await user.save();

  return { user, accessToken, refreshToken };
};

const logout = async (userId) => {
  await User.findByIdAndUpdate(userId, { refreshToken: null });
};

const refreshAccess = async (refreshToken) => {
  const user = await User.findOne({ refreshToken });
  if (!user) {
    throw new AppError('Invalid refresh token', 401);
  }

  // We could verify the token validity here using jwt.verify,
  // but if the token matches the DB, we generate a new pair.
  const tokens = generateTokens(user._id);
  user.refreshToken = tokens.refreshToken;
  await user.save();
  
  return tokens;
};

const getUserProfile = async (userId) => {
  const user = await User.findById(userId).select('-password -refreshToken');
  if (!user) throw new AppError('User not found', 404);
  return user;
};

module.exports = {
  signup,
  login,
  logout,
  refreshAccess,
  getUserProfile,
};
