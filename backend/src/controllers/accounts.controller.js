const accountService = require("../services/accounts.service");

const getAllAccounts = (req, res, next) => {
  const accounts = accountService.getAllAccounts();
  res.status(200).json(accounts);
};

const getAccountsById = (req, res, next) => {
  const accounts = accountService.getAccountsById(Number(req.params.id));
  res.status(200).json(accounts);
};

module.exports = {
  getAllAccounts,
  getAccountsById,
};
