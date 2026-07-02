const holdingsService = require('./holdings.service');
const asyncHandler = require('../../middleware/asyncHandler');
const { getDBStatus } = require('../../config/db');
const AppError = require('../../utils/AppError');

const getAllHoldings = asyncHandler(async (req, res, next) => {
  if (!getDBStatus()) {
    return next(new AppError('Database connection unavailable', 503));
  }
  
  const holdings = await holdingsService.getAllHoldings();
  res.json(holdings); // preserving exact response structure for legacy frontend compatibility
});

module.exports = {
  getAllHoldings,
};
