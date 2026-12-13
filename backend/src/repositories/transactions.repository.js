const transactions = [
  { id: 1, accountId: "ACC101", amount: 500 },
  { id: 2, accountId: "ACC101", amount: 200 },
  { id: 3, accountId: "ACC102", amount: 1000 },
];

const getAll = () => {
  return transactions;
};

const findByAccountId = (accId) => {
  return transactions.find((acc) => acc.accountId == accId);
};

module.exports = {
  getAll,
  findByAccountId,
};
