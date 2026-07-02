/**
 * Wraps async route handlers to catch promises rejections
 * and pass them to the global error handler middleware.
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = asyncHandler;
