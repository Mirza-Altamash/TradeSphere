const { PositionsModel } = require('./positions.model');

const findAll = async () => {
  return await PositionsModel.find({});
};

module.exports = {
  findAll,
};
