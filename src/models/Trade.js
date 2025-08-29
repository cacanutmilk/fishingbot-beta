const mongoose = require('mongoose');

const tradeSchema = new mongoose.Schema({
  fromUserId: { type: String, required: true },
  toUserId: { type: String, required: true },
  items: [{
    name: String,
    type: { type: String, enum: ['Fish', 'Rod', 'Bait'] },
    quantity: Number
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Trade', tradeSchema);
