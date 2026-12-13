const transactionsService = require("../services/transactions.service");

const getAllTransactionsData = (request, response, next) => {
  const data = transactionsService.getAllTransactions();
  response.status(200).json(data);
};

const getTrasactionsById = (request, response, next) => {
  const data = transactionsService.findTransaction(request.params.id);
  response.status(200).json(data);
};

module.exports = {
  getAllTransactionsData,
  getTrasactionsById,
};
