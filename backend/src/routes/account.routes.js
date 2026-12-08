const express = require("express");
const router = express.Router();

const accountController = require("../controllers/accounts.controller");
router.get("/", accountController.getAllAccounts);
router.get("/:id", accountController.getAccountsById);

module.exports = router;
