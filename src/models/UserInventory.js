// src/models/UserInventory.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const inventorySchema = new Schema({
  userId: { type: String, required: true, unique: true },

  fish: [{
    item: { type: Schema.Types.ObjectId, ref: 'Fish' },
    quantity: { type: Number, default: 0 },
  }],

  rods: {
    type: Map,
    of: Number,
    default: {}
  },

  bait: {
    type: Map,
    of: Number,
    default: {}
  },

  lastFishTimestamp: { type: Number, default: 0 }
});

module.exports = mongoose.model('UserInventory', inventorySchema);
