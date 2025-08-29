const mongoose = require('mongoose');

const shopItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['Rod', 'Bait', 'Boost', 'Role'], required: true },
  cost: { type: Number, required: true },
  rarityToShow: { type: String }
});

module.exports = mongoose.model('ShopItem', shopItemSchema);
