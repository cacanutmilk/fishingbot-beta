const mongoose = require('mongoose');
const Rod = require('../../models/Rod'); // Adjust if necessary
require('dotenv').config();


const rods = [
  { 
    name: "Wooden Rod", 
    rarityBonus: { Common: 0, Uncommon: 0, Rare: 0, Epic: 0, Legendary: 0, Mythic: 0 }, 
    price: 100, 
    isLimited: false 
  },
  { 
    name: "Bamboo Rod", 
    rarityBonus: { Common: 1, Uncommon: 0, Rare: 0, Epic: 0, Legendary: 0, Mythic: 0 }, 
    price: 150, 
    isLimited: false 
  },
  { 
    name: "Fiberglass Rod", 
    rarityBonus: { Common: 0, Uncommon: 1, Rare: 0, Epic: 0, Legendary: 0, Mythic: 0 }, 
    price: 300, 
    isLimited: false 
  },
  { 
    name: "Carbon Rod", 
    rarityBonus: { Common: 0, Uncommon: 2, Rare: 0, Epic: 0, Legendary: 0, Mythic: 0 }, 
    price: 400, 
    isLimited: false 
  },
  { 
    name: "Titanium Rod", 
    rarityBonus: { Common: 0, Uncommon: 0, Rare: 2, Epic: 0, Legendary: 0, Mythic: 0 }, 
    price: 700, 
    isLimited: false 
  },
  { 
    name: "Enchanted Rod", 
    rarityBonus: { Common: 0, Uncommon: 0, Rare: 2, Epic: 1, Legendary: 0, Mythic: 0 }, 
    price: 850, 
    isLimited: false 
  },
  { 
    name: "Neptune's Rod", 
    rarityBonus: { Common: 0, Uncommon: 0, Rare: 0, Epic: 3, Legendary: 0, Mythic: 0 }, 
    price: 1200, 
    isLimited: true 
  },
  { 
    name: "Void Rod", 
    rarityBonus: { Common: 0, Uncommon: 1, Rare: 2, Epic: 4, Legendary: 0, Mythic: 0 }, 
    price: 1400, 
    isLimited: true 
  },
  { 
    name: "Celestial Rod", 
    rarityBonus: { Common: 0, Uncommon: 0, Rare: 0, Epic: 1, Legendary: 2, Mythic: 0 }, 
    price: 2000, 
    isLimited: true 
  },
  { 
    name: "Divine Rod of the Depths", 
    rarityBonus: { Common: 0, Uncommon: 0, Rare: 0, Epic: 0, Legendary: 0, Mythic: 3 }, 
    price: 3000, 
    isLimited: true 
  }
];


async function seedRods() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB for seeding rods.');

    await Rod.deleteMany({});
    console.log('Cleared old rod data.');

    await Rod.insertMany(rods);
    console.log('Seeded rod data successfully.');
  } catch (err) {
    console.error('Error seeding rods:', err);
  } 
}

seedRods()
  .then(() => {
    console.log('Seeding process finished.');
  })
  .catch((err) => {
    console.error('Seeding process failed:', err);
  });

