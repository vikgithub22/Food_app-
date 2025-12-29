const mongoose = require("mongoose");

// schema
const ordersSchema = new mongoose.Schema(
  {
    foods: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "food",
      },
    ],
    payment: {},
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      default: "Not Processed",
        enum: [ 'preparing', 'on the way', 'delivered', 'Not Processed', 'Processing', 'Cancelled' ]
    }

  },
  { timestamps: true }
);
module.exports = mongoose.model("Orders", ordersSchema);
