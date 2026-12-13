const accountsModel = require("../models/accounts.model");

const findAll = () => {
  return accountsModel.find();
};

const findById = (accId) => {
  return accountsModel.findOne({
    accountNumber: accId,
  });
};

const create = (accDetails) => {
  return accountsModel.create(accDetails);
};

module.exports = {
  findAll,
  findById,
  create,
};
