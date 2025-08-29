const mongoose = require('mongoose');
const Fish = require('../../models/Fish'); // Adjust this path if needed
require('dotenv').config();

const fishes = [
  { "name": "Drowned Goldfish", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Guppy", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Tilapia", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Atlantic Cod", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Carp", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Trout", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Salmon", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Sardine", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Catfish", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Haddock", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },
  { "name": "Anchovy", "chance": 0.5, "worth": 10, "rarity": "Common", "isLimited": false },

  { "name": "Bass", "chance": 0.3, "worth": 30, "rarity": "Uncommon", "isLimited": false },
  { "name": "Mackerel", "chance": 0.3, "worth": 30, "rarity": "Uncommon", "isLimited": false },
  { "name": "Herring", "chance": 0.3, "worth": 30, "rarity": "Uncommon", "isLimited": false },
  { "name": "Perch", "chance": 0.3, "worth": 30, "rarity": "Uncommon", "isLimited": false },
  { "name": "Whitefish", "chance": 0.3, "worth": 30, "rarity": "Uncommon", "isLimited": false },
  { "name": "Flounder", "chance": 0.3, "worth": 30, "rarity": "Uncommon", "isLimited": false },
  { "name": "Pollock", "chance": 0.3, "worth": 30, "rarity": "Uncommon", "isLimited": false },

  { "name": "Clownfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Mahi-mahi", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Sturgeon", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Swordfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Pufferfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Anglerfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Electric Eel", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Barracuda", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Grouper", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Tarpon", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Moray Eel", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Triggerfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Lionfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Parrotfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Butterflyfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Surgeonfish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },
  { "name": "Drum fish", "chance": 0.15, "worth": 75, "rarity": "Rare", "isLimited": false },

  { "name": "Bluefish Tuna", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Napoleon Wrasse", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Giant Freshwater Stingray", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Oarfish", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Giant Trevally", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Arapaima", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Sawfish", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Greenland Shark", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Black Dragonfish", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Ribbonfish", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Slender Snipe Eel", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Bigeye Tuna", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },
  { "name": "Lake Sturgeon", "chance": 0.04, "worth": 150, "rarity": "Epic", "isLimited": false },

  { "name": "Devil's Hole Pupfish", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Coelacanth", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Goliath Tigerfish", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Alligator Gar", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Golden Mahseer", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Opah", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Arapaima gigas", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Nile Perch", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Giant Grouper", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Golden Dorado", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },

  { "name": "Koi", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Atlantic Blue Marlin", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Arowana", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Beluga Sturgeon", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Pearlscale Goldfish", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Platinum Arowana", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Koi Platinum Ogon", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },
  { "name": "Sailfish", "chance": 0.009, "worth": 500, "rarity": "Legendary", "isLimited": false },

  { "name": "Chinese Paddlefish", "chance": 0.001, "worth": 0, "rarity": "Mythic", "isLimited": false },
  { "name": "Megalodon", "chance": 0.001, "worth": 0, "rarity": "Mythic", "isLimited": false },
  { "name": "Dunkleosteus", "chance": 0.001, "worth": 0, "rarity": "Mythic", "isLimited": false },
  { "name": "Leviathan", "chance": 0.001, "worth": 0, "rarity": "Mythic", "isLimited": false },

  { "name": "Kraken", "chance": 0.00000001, "worth": 0, "rarity": "Unknown", "isLimited": true },
  { "name": "Hippocamp", "chance": 0.00000001, "worth": 0, "rarity": "Unknown", "isLimited": true },
  { "name": "Ichthyocentaur", "chance": 0.00000001, "worth": 0, "rarity": "Unknown", "isLimited": true },
  { "name": "Aspidochelone", "chance": 0.00000001, "worth": 0, "rarity": "Unknown", "isLimited": true }

];

// Async function to seed the fishes
async function seedFishes() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear the Fish collection
    await Fish.deleteMany({});
    console.log('🗑️  Cleared old fish data');

    // Insert new fishes
    await Fish.insertMany(fishes);
    console.log('🐟 Seeded fish data successfully');

  } catch (error) {
    console.error('❌ Error seeding fishes:', error);
  }
}

seedFishes();
