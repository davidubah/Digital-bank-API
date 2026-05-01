const express = require("express");
const router = express.Router();

const { onboardCustomer } = require("../controllers/customerController");

router.post("/onboard", onboardCustomer);

module.exports = router;