const mongoose = require('mongoose');

const fishSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  chance: { type: Number, required: true },
  worth: { type: Number, default: 0 },
  rarity: { type: String, enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic', 'Unknown'], required: true },
  isLimited: { type: Boolean, default: false },
});

module.exports = mongoose.model('Fish', fishSchema);
