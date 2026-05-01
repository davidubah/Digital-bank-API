const axios = require("axios");
require("dotenv").config();

const BASE_URL = process.env.API_BASE_URL;

// store token in memory (simple version for assignment)
let token = null;

/**
 * Set token after login
 */
const setToken = (newToken) => {
  token = newToken;
};

/**
 * Get auth headers
 */
const authHeader = () => {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

/**
 * Example: onboard fintech
 */
const onboardFintech = async (data) => {
  const res = await axios.post(`${BASE_URL}/fintech/onboard`, data);
  return res.data;
};

/**
 * Generate token
 */
const generateToken = async (data) => {
  const res = await axios.post(`${BASE_URL}/auth/token`, data);
  return res.data;
};

/**
 * Insert BVN
 */
const insertBVN = async (data) => {
  const res = await axios.post(`${BASE_URL}/insertBvn`, data);
  return res.data;
};

/**
 * Validate BVN
 */
const validateBVN = async (data) => {
  const res = await axios.post(`${BASE_URL}/validateBvn`, data);
  return res.data;
};

/**
 * Create account (IMPORTANT)
 */
const createAccount = async (data) => {
  const res = await axios.post(
    `${BASE_URL}/account/create`,
    data,
    { headers: authHeader() }
  );
  return res.data;
};

module.exports = {
  onboardFintech,
  generateToken,
  insertBVN,
  validateBVN,
  createAccount,
  setToken,
};