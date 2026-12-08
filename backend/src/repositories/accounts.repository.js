const accounts = [
  { id: 101, name: "Rahul", balance: 50000 },
  { id: 102, name: "Priya", balance: 75000 },
  { id: 103, name: "Amit", balance: 25000 },
];

const findAll = () => {
  return accounts;
};

const findById = (accId) => {
  return accounts.find((acc) => acc.id === accId);
};

module.exports = {
  findAll,
  findById,
};
