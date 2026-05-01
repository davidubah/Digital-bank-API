const express = require("express");
const router = express.Router();

const {
  onboardFintech,
  generateToken,
} = require("../controllers/fintechController");

router.post("/onboard", onboardFintech);
router.post("/token", generateToken);

module.exports = router;