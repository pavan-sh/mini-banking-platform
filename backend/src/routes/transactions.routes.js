const express = require("express");
const router = express.Router();

const transactionsController = require("../controllers/transactions.controller");

router.get("/", transactionsController.getAllTransactionsData);
router.get("/:id", transactionsController.getTrasactionsById);

module.exports = router;
