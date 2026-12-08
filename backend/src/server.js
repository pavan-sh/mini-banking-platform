const express = require("express");
const app = express();

const accountRoute = require("../src/routes/account.routes");
app.use(express.json());

app.use("/api/accounts", accountRoute);

app.use((error, request, response, next) => {
  response.status(error.status || 500).json({
    message: error.message || "Internal server error",
  });
});

app.listen(3000, () => {
  console.log("Server running on PORT 3000");
});
