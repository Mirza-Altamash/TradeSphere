const positionsRepository = require('./positions.repository');

const getAllPositions = async () => {
  return await positionsRepository.findAll();
};

module.exports = {
  getAllPositions,
};
