const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  discordId: { type: String, required: true, unique: true },
  fish: {
    type: Map,
    of: Number,
    default: {},
  },
  lastCast: { type: Date, default: new Date(0) }
});

module.exports = mongoose.model('Player', playerSchema);
