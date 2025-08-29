const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require('discord.js');
const UserInventory = require('../../models/UserInventory');
const Fish = require('../../models/Fish');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('checkinventory')
    .setDescription('Check your current inventory: fish, rods, and bait.'),

  async execute(interaction) {
    const userId = interaction.user.id;

    let inventory = await UserInventory.findOne({ userId }).populate('fish.item');

    if (!inventory) {
      return interaction.reply({
        content: '❌ You have no items in your inventory yet. Try `/fishing` to start fishing!',
        flags: MessageFlags.Ephemeral
      });
    }

    // Format fish entries with null checking
    const fishEntries = inventory.fish
      .filter(f => f.item != null) // Filter out null items
      .map(f => `🎣 **${f.item.rarity} ${f.item.name}** × ${f.quantity}`);

    // Handle Mongoose Maps properly - convert to plain object first
    const rodsObj = inventory.rods ? Object.fromEntries(inventory.rods) : {};
    const rodEntries = Object.entries(rodsObj).map(
      ([name, quantity]) => `🪝 **${name}** × ${quantity}`
    );

    // Handle bait Maps properly
    const baitObj = inventory.bait ? Object.fromEntries(inventory.bait) : {};
    const baitEntries = Object.entries(baitObj).map(
      ([name, quantity]) => `🪱 **${name}** × ${quantity}`
    );

    const embed = new EmbedBuilder()
      .setTitle(`🎒 ${interaction.user.username}'s Inventory`)
      .setColor('#00BFFF')
      .addFields(
        {
          name: 'Fish',
          value: fishEntries.length ? fishEntries.join('\n') : 'None yet. Go fishing!',
        },
        {
          name: 'Rods',
          value: rodEntries.length ? rodEntries.join('\n') : 'No rods in inventory.',
        },
        {
          name: 'Bait',
          value: baitEntries.length ? baitEntries.join('\n') : 'No bait in inventory.',
        },
      )
      .setFooter({ text: 'Inventory updates as you fish and buy items!' });

    await interaction.reply({ embeds: [embed] });
  }
};