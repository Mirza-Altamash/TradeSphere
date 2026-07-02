const { HoldingsModel } = require('./holdings.model');

const findAll = async () => {
  return await HoldingsModel.find({});
};

module.exports = {
  findAll,
};
