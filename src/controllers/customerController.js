const axios = require("axios");
const Customer = require("../models/customerModel");

const BASE_URL = process.env.API_BASE_URL;

/**
 * ONBOARD CUSTOMER (BVN or NIN)
 */
const onboardCustomer = async (req, res) => {
  try {
    const { kycType, kycID } = req.body;

    let response;

    // 1. Validate BVN or NIN
    if (kycType === "BVN") {
      response = await axios.post(`${BASE_URL}/validateBvn`, {
        bvn: kycID,
      });
    } else {
      response = await axios.post(`${BASE_URL}/validateNin`, {
        nin: kycID,
      });
    }

    const data = response.data.data || response.data.response;

    // 2. Check if customer already exists
    const exists = await Customer.findOne({ kycID });

    if (exists) {
      return res.status(400).json({
        message: "Customer already onboarded",
      });
    }

    // 3. Save customer
    const customer = await Customer.create({
      firstName: data.firstName,
      lastName: data.lastName,
      dob: data.dob,
      phone: data.phone || "",
      kycType,
      kycID,
    });

    return res.status(201).json({
      message: "Customer onboarded successfully",
      customer,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.response?.data || "Onboarding failed",
    });
  }
};

module.exports = { onboardCustomer };