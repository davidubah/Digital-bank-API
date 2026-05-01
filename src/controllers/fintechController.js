const axios = require("axios");
const {
  setToken
} = require("../services/nibssService");

require("dotenv").config();

const BASE_URL = process.env.API_BASE_URL;

/**
 * Step 1: Onboard fintech
 */
const onboardFintech = async (req, res) => {
  try {
    const { name, email } = req.body;

    const response = await axios.post(`${BASE_URL}/fintech/onboard`, {
      name,
      email,
    });

    return res.json(response.data);
  } catch (err) {
    return res.status(500).json({
      message: err.response?.data || "Onboarding failed",
    });
  }
};

/**
 * Step 2: Generate Token
 */
const generateToken = async (req, res) => {
  try {
    const { apiKey, apiSecret } = req.body;

    const response = await axios.post(`${BASE_URL}/auth/token`, {
      apiKey,
      apiSecret,
    });

    // IMPORTANT: store token in memory
    setToken(response.data.token);

    return res.json(response.data);
  } catch (err) {
    return res.status(500).json({
      message: err.response?.data || "Token generation failed",
    });
  }
};

module.exports = {
  onboardFintech,
  generateToken,
};