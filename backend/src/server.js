// Import the CommonJS module's module.exports value.
import accounts from "./accounts.cjs";
import { getAllTransactions, getTrasactions } from "./transactions.js";
import express from "express";

const app = express();

app.use(express.json());

app.use((req, resp, next) => {
  console.log("Middleware 1");
  next(); // passes control to next middleware function
});

app.use((req, resp, next) => {
  console.log("Middleware 2");
  next(); // without this, req will be pending and eventually timeout as no response was sent
});
// error log handler middleware
const handleErrorLog = (err, req, resp, next) => {
  console.log("Logging Error: ", err);
  const currentStatus = err.status || 500;
  const message = err.message || "Internal server error.";
  resp.status(currentStatus).json({
    message: message,
  });
};

const requestLogger = (req, resp, next) => {
  const { path, method } = req;
  console.log("Request Path: " + path);
  console.log("Request Method: " + method);
  next();
};

app.use(requestLogger);

// create middleware function to validate acc
const validateAccount = (req, resp, next) => {
  const { balance } = req.body;
  if (balance == null || balance < 0 || typeof balance != "number") {
    return resp.status(400).json({
      message: "Balance must be non-negative number",
    });
  }
  next();
};

// other than next(), we have res.send/res.json, next(err)

// get req
app.get("/health", (req, resp) => {
  resp.status(200).json({
    status: "up",
    service: "internal-banking-api",
  });
});

app.get("/api/accounts/:id", (req, resp) => {
  const id = req.params.id;
  const acc = accounts.getAccount(id);
  if (acc != null) {
    resp.status(200).json(acc);
  } else {
    resp.status(404).json({ error: "Account ID not found" });
  }
});

app.get("/api/accounts", (req, resp) => {
  const allAccounts = accounts.getAllAccount();
  resp.status(200).json(allAccounts);
});

app.get("/api/transactions/:accId", (req, resp) => {
  const accId = req.params.accId;
  const txn = getTrasactions(accId);
  if (txn != null) {
    resp.status(200).json(txn);
  } else {
    resp.status(404).json({
      error: "Transaction not found.",
    });
  }
});

app.get("/api/transactions", (req, resp) => {
  const allTransactions = getAllTransactions();
  resp.status(200).json(allTransactions);
});

// create
app.post("/api/accounts", validateAccount, (req, resp) => {
  const allAcc = accounts.getAllAccount();
  if (req.body) {
    const newAccount = {
      id: Date.now(),
      ...req.body,
    };
    allAcc.push(newAccount);
  } else {
    resp.status(500).json({
      error: "Error creating records",
    });
  }
  resp.status(201).json(allAcc);
});

// patch - partial update
app.patch("/api/accounts/:id", (req, resp) => {
  if (req.params?.id != null) {
    const account = accounts.getAccount(req.params.id);
    if (account != null) {
      account.balance = req.body.balance;
      const allAcc = accounts.getAllAccount();
      resp.json(allAcc);
    } else {
      resp.status(404).json({
        error: "Account not found",
      });
    }
  } else {
    resp.status(500).json({
      error: "Id is missing",
    });
  }
});

app.use(handleErrorLog);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Banking API running on PORT ${PORT}`);
});
