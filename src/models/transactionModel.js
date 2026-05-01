const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
    },

    type: {
      type: String,
      enum: ["TRANSFER"],
    },

    fromAccount: String,
    toAccount: String,
    amount: Number,

    reference: {
      type: String,
      unique: true,
    },

    status: {
      type: String,
      default: "SUCCESS",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);