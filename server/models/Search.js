const mongoose = require("mongoose");
const searchSchema = new mongoose.Schema({
  userId: String,
  term: String,
  timestamp: Date
});
module.exports = mongoose.model("Search", searchSchema);
