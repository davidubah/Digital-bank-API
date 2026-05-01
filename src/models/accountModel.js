const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
      unique: true, // ensures 1 account per customer
    },

    accountNumber: {
      type: String,
      unique: true,
    },

    balance: {
      type: Number,
      default: 15000, // REQUIRED by assignment
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Account", accountSchema);