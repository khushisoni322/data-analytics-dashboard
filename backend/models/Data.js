const mongoose = require("mongoose");

const DataSchema = new mongoose.Schema({
  product: String,
  category: String,
  revenue: Number,
  quantity: Number,
  date: Date,
  status: String
});

module.exports = mongoose.model("Data", DataSchema);