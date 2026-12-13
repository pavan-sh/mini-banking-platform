const mongoose = require("mongoose");

//Schema: Defines the structure and rules of a document.

const accountSchema = new mongoose.Schema({
  accountNumber: {
    type: String,
    required: true,
    unique: true, // Creates a unique index
  },
  accountHolder: {
    type: String,
    required: true,
    trim: true,
  },
  balance: {
    type: Number,
    required: true,
    min: 0,
  },
  accountTypes: {
    type: String,
    enum: ["SAVINGS", "CURRENT"],
    default: "SAVINGS",
  },
});

//Model: Provides methods to interact with the MongoDB collection using that schema.

const Account = mongoose.model("Account", accountSchema);

module.exports = Account;
