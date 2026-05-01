const Account = require("../models/accountModel");
const Customer = require("../models/customerModel");

/**
 * CREATE ACCOUNT
 */
const createAccount = async (req, res) => {
  try {
    const { kycID } = req.body;

    // 1. Find customer
    const customer = await Customer.findOne({ kycID });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found. Please onboard first.",
      });
    }

    // 2. Check if account already exists
    const existing = await Account.findOne({
      customerId: customer._id,
    });

    if (existing) {
      return res.status(400).json({
        message: "Account already exists for this customer",
      });
    }

    // 3. Generate account number
    const accountNumber = "10" + Math.floor(10000000 + Math.random() * 90000000);

    // 4. Create account (auto ₦15,000 funding)
    const account = await Account.create({
      customerId: customer._id,
      accountNumber,
      balance: 15000,
    });

    return res.status(201).json({
      message: "Account created successfully",
      account,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Account creation failed",
      error: err.message,
    });
  }
};
module.exports = { createAccount };



/**
 * GET BALANCE
 */
const getBalance = async (req, res) => {
  try {
    const { accountNumber } = req.params;

    const account = await Account.findOne({ accountNumber });

    if (!account) {
      return res.status(404).json({
        message: "Account not found",
      });
    }

    return res.json({
      accountNumber,
      balance: account.balance,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
module.exports = { createAccount, getBalance };


