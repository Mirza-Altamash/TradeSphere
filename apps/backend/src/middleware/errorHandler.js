/**
 * Global Error Handling Middleware
 * Centralizes error responses and formatting.
 */
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // In production, we don't want to leak stack traces
  const isProd = process.env.NODE_ENV === 'production';

  res.status(err.statusCode).json({
    success: false,
    status: err.status,
    message: err.message,
    ...( !isProd && { stack: err.stack, error: err } )
  });
};

module.exports = errorHandler;
