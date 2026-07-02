const holdingsRepository = require('./holdings.repository');

const getAllHoldings = async () => {
  return await holdingsRepository.findAll();
};

module.exports = {
  getAllHoldings,
};
