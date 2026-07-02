const { verifyAccessToken } = require('../utils/jwt');
const AppError = require('../utils/AppError');

const requireAuth = (req, res, next) => {
  let token;

  // 1. Check if token exists in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('You are not logged in. Please log in to get access.', 401));
  }

  try {
    // 2. Verify token
    const decoded = verifyAccessToken(token);
    
    // 3. Attach user ID to req
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return next(new AppError('Invalid or expired token. Please log in again.', 401));
  }
};

module.exports = requireAuth;
