const express = require("express");
const cors = require("cors");
const fintechRoutes = require("./routes/fintechRoutes");
const customerRoutes = require("./routes/customerRoutes");
const accountRoutes = require("./routes/accountRoutes");
const transferRoutes = require("./routes/transferRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Digital Banking API Running");
});
app.use("/api/fintech", fintechRoutes);
app.use("/api/account", accountRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api", transferRoutes);
app.use("/api/transactions", transactionRoutes);

module.exports = app;