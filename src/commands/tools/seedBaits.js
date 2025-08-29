const mongoose = require('mongoose');
const Bait = require('../../models/Bait');
const baitData = require('../../data/baits.json');
require('dotenv').config();

async function seedBaits() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    await Bait.deleteMany({});
    console.log('Old baits deleted');

    // Validate data here if you want
    console.log('Inserting new baits...');
    await Bait.insertMany(baitData);
    console.log('Baits inserted successfully');

  } catch (err) {
    console.error('Error during seeding:', err);
  }
}

seedBaits();
