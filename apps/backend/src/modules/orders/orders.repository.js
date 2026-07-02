const { OrdersModel } = require('./orders.model');

const createOrder = async (orderData) => {
  const newOrder = new OrdersModel(orderData);
  return await newOrder.save();
};

const getAllOrders = async (userId) => {
  // If we had a user field we'd filter by userId. 
  // Since we haven't modified OrdersModel yet to link to users, we'll return all.
  return await OrdersModel.find({});
};

module.exports = {
  createOrder,
  getAllOrders
};
