const accountRepository = require("../repositories/accounts.repository");

const getAllAccounts = async () => {
  return accountRepository.findAll();
};

const getAccountsById = async (id) => {
  const account = await accountRepository.findById(id);

  if (!account) {
    const error = new Error("Account not found");
    error.status = 404;
    throw error;
  }

  return account;
};

const createAccount = async (accDetails) => {
  const account = await accountRepository.create(accDetails);
  return account;
};

module.exports = {
  getAllAccounts,
  getAccountsById,
  createAccount,
};
