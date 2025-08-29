const mongoose = require('mongoose');

const rodSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  rarityBonus: { type: Map, of: Number, default: {} },
  price: { type: Number, required: true },
  isLimited: { type: Boolean, default: false }
});

module.exports = mongoose.model('Rod', rodSchema);
