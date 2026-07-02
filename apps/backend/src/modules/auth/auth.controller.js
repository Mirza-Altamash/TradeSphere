const authService = require('./auth.service');
const asyncHandler = require('../../middleware/asyncHandler');
const { getDBStatus } = require('../../config/db');
const AppError = require('../../utils/AppError');

const REFRESH_COOKIE_NAME = 'refreshToken';
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

const signup = asyncHandler(async (req, res, next) => {
  if (!getDBStatus()) return next(new AppError('Database connection unavailable', 503));
  
  const { user, accessToken, refreshToken } = await authService.signup(req.body);
  
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, COOKIE_OPTIONS);
  
  res.status(201).json({
    status: 'success',
    data: {
      user: { id: user._id, email: user.email, username: user.username },
      accessToken
    }
  });
});

const login = asyncHandler(async (req, res, next) => {
  if (!getDBStatus()) return next(new AppError('Database connection unavailable', 503));

  const { email, password } = req.body;
  const { user, accessToken, refreshToken } = await authService.login(email, password);

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, COOKIE_OPTIONS);

  res.status(200).json({
    status: 'success',
    data: {
      user: { id: user._id, email: user.email, username: user.username },
      accessToken
    }
  });
});

const logout = asyncHandler(async (req, res) => {
  // Clear refresh token in DB if user is attached (handled in auth middleware)
  if (req.user) {
    await authService.logout(req.user.id);
  }
  
  res.clearCookie(REFRESH_COOKIE_NAME);
  res.status(200).json({ status: 'success', message: 'Logged out successfully' });
});

const refresh = asyncHandler(async (req, res, next) => {
  const token = req.cookies[REFRESH_COOKIE_NAME];
  if (!token) {
    return next(new AppError('No refresh token provided', 401));
  }

  const { accessToken, refreshToken } = await authService.refreshAccess(token);
  
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, COOKIE_OPTIONS);
  
  res.status(200).json({
    status: 'success',
    data: { accessToken }
  });
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await authService.getUserProfile(req.user.id);
  res.status(200).json({
    status: 'success',
    data: { user }
  });
});

module.exports = {
  signup,
  login,
  logout,
  refresh,
  getProfile
};
