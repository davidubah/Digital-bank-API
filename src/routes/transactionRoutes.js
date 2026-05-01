const express = require("express");
const router = express.Router();

const {
  getCustomerTransactions,
} = require("../controllers/transferController");

router.get("/:kycID", getCustomerTransactions);

module.exports = router;