const AppError = require('../utils/AppError');

const validateRequest = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    if (error.issues && Array.isArray(error.issues)) {
      const message = error.issues.map(err => `${err.path.join('.')}: ${err.message}`).join(', ');
      return next(new AppError(`Validation Error: ${message}`, 400));
    }
    next(error);
  }
};

module.exports = validateRequest;
