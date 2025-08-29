const mongoose = require('mongoose');

const baitSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  rarity: { 
    type: String, 
    enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'], 
    required: true 
  },
  isLimited: { type: Boolean, default: false },
  uses: { type: Number, default: 0 },
  bonus: {
    type: Map,
    of: Number,
    default: {}
  }
});

module.exports = mongoose.model('Bait', baitSchema);
