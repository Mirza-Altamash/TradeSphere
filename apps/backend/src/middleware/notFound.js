const AppError = require('../utils/AppError');

/**
 * 404 Not Found Middleware
 * Catches requests to undefined routes and forwards an AppError to the global error handler.
 */
const notFound = (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
};

module.exports = notFound;
