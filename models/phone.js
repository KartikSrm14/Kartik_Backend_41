const mongoose = require("mongoose");

const phoneSchema = new mongoose.Schema(
  {
    phoneName: {
      type: String,
      required: [true, "Phone name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price must be a positive number"],
    },
    isIOS: {
      type: Boolean,
      default: false,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Phone", phoneSchema);
