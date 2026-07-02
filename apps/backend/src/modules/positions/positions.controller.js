const positionsService = require('./positions.service');
const asyncHandler = require('../../middleware/asyncHandler');
const { getDBStatus } = require('../../config/db');
const AppError = require('../../utils/AppError');

const getAllPositions = asyncHandler(async (req, res, next) => {
  if (!getDBStatus()) {
    return next(new AppError('Database connection unavailable', 503));
  }
  
  const positions = await positionsService.getAllPositions();
  res.json(positions);
});

module.exports = {
  getAllPositions,
};
