const accountRepository = require("../repositories/accounts.repository");

const getAllAccounts = () => {
  return accountRepository.findAll();
};

const getAccountsById = (id) => {
  const accounts = accountRepository.findById(id);

  if (!accounts) {
    const error = new Error("Account not found");
    error.status = 404;
    throw error;
  }

  return accounts;
};

module.exports = {
  getAllAccounts,
  getAccountsById,
};
