const mongoose = require("mongoose");

const NewStudents = new mongoose.Schema({
  name: String,
  role: String,
});

module.exports = mongoose.model("students", NewStudents);
