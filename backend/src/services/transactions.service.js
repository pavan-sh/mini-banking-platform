const transactionsRepository = require("../repositories/transactions.repository");

const getAllTransactions = () => {
  return transactionsRepository.getAll();
};

const findTransaction = (accId) => {
  return transactionsRepository.findByAccountId(accId);
};

module.exports = {
  getAllTransactions,
  findTransaction,
};
