const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    dob: String,

    phone: String,

    kycType: {
      type: String,
      enum: ["BVN", "NIN"],
    },

    kycID: {
      type: String,
      unique: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Customer", customerSchema);