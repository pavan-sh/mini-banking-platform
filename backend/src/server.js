require("dotenv").config();

const express = require("express");
const connectDB = require("./config/database");
const app = express();

const accountRoute = require("../src/routes/account.routes");
const transactionsRoute = require("../src/routes/transactions.routes");
app.use(express.json());

app.use("/api/accounts", accountRoute);
app.use("/api/transactions", transactionsRoute);

app.use((error, request, response, next) => {
  response.status(error.status || 500).json({
    message: error.message || "Internal server error",
  });
});

async function startServer() {
  await connectDB();
  console.log("MongoDB connected");
  app.listen(3000, () => {
    console.log("Server running on PORT 3000");
  });
}

startServer();
