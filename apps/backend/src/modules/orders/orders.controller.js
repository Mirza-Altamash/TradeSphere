const ordersService = require('./orders.service');
const asyncHandler = require('../../middleware/asyncHandler');
const { getDBStatus } = require('../../config/db');
const AppError = require('../../utils/AppError');

const createNewOrder = asyncHandler(async (req, res, next) => {
  if (!getDBStatus()) {
    return next(new AppError('Database connection unavailable', 503));
  }
  
  const orderData = {
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  };
  
  const order = await ordersService.createOrder(orderData);
  res.status(201).json({
    status: 'success',
    data: order
  });
});

const getAllOrders = asyncHandler(async (req, res, next) => {
  if (!getDBStatus()) {
    return next(new AppError('Database connection unavailable', 503));
  }
  const orders = await ordersService.getAllOrders(req.user?.id);
  res.status(200).json(orders); // Legacy format for this route seems to be just the array
});

module.exports = {
  createNewOrder,
  getAllOrders
};
