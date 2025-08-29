const mongoose = require('mongoose');

const dailySchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  lastClaimed: { type: Date }
});

module.exports = mongoose.model('Daily', dailySchema);
