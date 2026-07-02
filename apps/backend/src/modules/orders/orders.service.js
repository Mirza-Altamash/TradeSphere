const ordersRepository = require('./orders.repository');

const createOrder = async (orderData) => {
  return await ordersRepository.createOrder(orderData);
};

const getAllOrders = async (userId) => {
  return await ordersRepository.getAllOrders(userId);
};

module.exports = {
  createOrder,
  getAllOrders
};
