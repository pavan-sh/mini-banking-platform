const accountService = require("../services/accounts.service");

const getAllAccounts = async (req, res, next) => {
  const accounts = await accountService.getAllAccounts();
  res.status(200).json(accounts);
};

const getAccountsById = async (req, res, next) => {
  const account = await accountService.getAccountsById(req.params.id);
  res.status(200).json(account);
};

const createAccount = async (req, res, next) => {
  const account = await accountService.createAccount(req.body);
  res.status(201).json(account);
};

module.exports = {
  getAllAccounts,
  getAccountsById,
  createAccount,
};
