const express = require("express");
const router = express.Router();

const {
  nameEnquiry,
  transfer,
} = require("../controllers/transferController");

router.get("/name-enquiry/:accountNumber", nameEnquiry);
router.post("/transfer", transfer);

module.exports = router;