const mongoose = require('mongoose');

const eventItemSchema = new mongoose.Schema({
  eventName: { type: String, required: true },
  isActive: { type: Boolean, default: false },
  items: [{
    type: { type: String, enum: ['Fish', 'Bait', 'Rod'], required: true },
    name: { type: String, required: true },
    chance: { type: Number },
    worth: { type: Number, default: 0 },
    rarity: { type: String, required: true }
  }]
});

module.exports = mongoose.model('EventItem', eventItemSchema);
