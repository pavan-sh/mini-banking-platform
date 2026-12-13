const accountsModel = require("../models/accounts.model");

const findAll = () => {
  return accountsModel.find();
};

const findById = (accId) => {
  return accountsModel.findOne({
    accountNumber: accId,
  });
};

module.exports = {
  findAll,
  findById,
};
