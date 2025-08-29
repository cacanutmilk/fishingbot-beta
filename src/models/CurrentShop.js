const mongoose = require('mongoose');

const currentShopSchema = new mongoose.Schema({
  items: [{
    name: String,
    type: String,
    cost: Number,
    rarityToShow: String
  }],
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CurrentShop', currentShopSchema);
