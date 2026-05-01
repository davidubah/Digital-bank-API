const express = require("express");
const router = express.Router();

const {
  createAccount,
  getBalance,
} = require("../controllers/accountController");

router.post("/create", createAccount);
router.get("/balance/:accountNumber", getBalance);

module.exports = router;