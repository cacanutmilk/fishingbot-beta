const mongoose = require('mongoose');

const userBalanceSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  balance: { type: Number, default: 0 },
  lastUpdate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UserBalance', userBalanceSchema);
