const { SlashCommandBuilder } = require('discord.js');

// Import your mongoose models (adjust paths as needed)
const Fish = require('../../models/Fish');
const CurrentShop = require('../../models/CurrentShop');
const UserInventory = require('../../models/UserInventory');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('testmongo')
    .setDescription('Test MongoDB interactions: list fishes, shop items, and your inventory.'),

  async execute(interaction) {
    try {
      // Fetch first 5 fishes
      const fishes = await Fish.find().limit(5);
      const fishList = fishes.length > 0
        ? fishes.map(f => f.name).join(', ')
        : 'No fish found in database.';

      // Fetch current shop (populate shop items)
      const currentShop = await CurrentShop.findOne().populate('items').exec();
      let shopList = 'Shop is empty or not initialized.';
      if (currentShop && currentShop.items.length > 0) {
        shopList = currentShop.items.map(item => item.itemName).join(', ');
      }

      // Fetch user inventory for the interaction user
      const userId = interaction.user.id;
      const inventory = await UserInventory.findOne({ userId });
      let inventoryInfo = 'You have no inventory data yet.';
      if (inventory) {
        const fishCount = [...inventory.fish.values()].reduce((a, b) => a + b, 0);
        const rodCount = [...inventory.rods.values()].reduce((a, b) => a + b, 0);
        const baitCount = [...inventory.bait.values()].reduce((a, b) => a + b, 0);

        inventoryInfo = `Fish: ${fishCount}, Rods: ${rodCount}, Bait: ${baitCount}`;
      }

      // Reply with collected info
      await interaction.reply({
        content: 
          `**First 5 fishes in DB:** ${fishList}\n` +
          `**Current Shop Items:** ${shopList}\n` +
          `**Your Inventory:** ${inventoryInfo}`
      });

    } catch (error) {
      console.error('Error in /testmongo:', error);
      await interaction.reply({ content: '❌ Error fetching data from database.', ephemeral: true });
    }
  }
};
