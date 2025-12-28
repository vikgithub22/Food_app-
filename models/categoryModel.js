const mongoose = require("mongoose");

// schema
const categorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
    },
    imageUrl: {
      type: String,
      default:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsEsV7rAGxcTwMTzvDbwZaA3m7JmlYLUaCCw&s",
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Category", categorySchema);
