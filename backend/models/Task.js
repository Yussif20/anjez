const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  description: { type: String },
  time: { type: String },
  date: { type: String },
});

module.exports = mongoose.model("Task", TaskSchema);
