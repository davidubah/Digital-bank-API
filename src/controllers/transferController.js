const Account = require("../models/accountModel");
const Transaction = require("../models/transactionModel");
const Customer = require("../models/customerModel");

/**
 * NAME ENQUIRY
 */
const nameEnquiry = async (req, res) => {
  try {
    const { accountNumber } = req.params;

    const account = await Account.findOne({ accountNumber });

    if (!account) {
      return res.status(404).json({
        message: "Account not found",
      });
    }

    return res.json({
      accountNumber: account.accountNumber,
      balance: account.balance,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

/**
 * TRANSFER FUNDS
 */
const transfer = async (req, res) => {
  try {
    const { from, to, amount } = req.body;

    const sender = await Account.findOne({ accountNumber: from });
    const receiver = await Account.findOne({ accountNumber: to });

    if (!sender || !receiver) {
      return res.status(404).json({
        message: "Account not found",
      });
    }

    if (sender.balance < amount) {
      return res.status(400).json({
        message: "Insufficient balance",
      });
    }

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save();
    await receiver.save();

    const transaction = await Transaction.create({
      customerId: sender.customerId,
      type: "TRANSFER",
      fromAccount: from,
      toAccount: to,
      amount,
      reference: "TX" + Date.now(),
    });

    return res.json({
      message: "Transfer successful",
      transaction,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

/**
 * CUSTOMER TRANSACTION HISTORY
 */
const getCustomerTransactions = async (req, res) => {
  try {
    const { kycID } = req.params;

    const customer = await Customer.findOne({ kycID });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    const transactions = await Transaction.find({
      customerId: customer._id,
    });

    return res.json({
      transactions,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  nameEnquiry,
  transfer,
  getCustomerTransactions,
};