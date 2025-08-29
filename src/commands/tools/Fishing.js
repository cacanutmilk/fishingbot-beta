const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const Fish = require('../../models/Fish');
const UserInventory = require('../../models/UserInventory');
const Rod = require('../../models/Rod');
const Bait = require('../../models/Bait');

const rarityData = {
    Common: { color: '#A0A0A0' },
    Uncommon: { color: '#00FF00' },
    Rare: { color: '#0000FF' },
    Epic: { color: '#800080' },
    Legendary: { color: '#FFD700' },
    Mythic: { color: '#FF4500' }
};

// Removed roleRarityBoosts, replacing with rod + bait boosts only for Epic rarity
async function getEpicBoostFromInventory(inventory) {
    let epicBoost = 0;

    // rods and bait stored as arrays [{name, quantity}] or objects? Assuming array of objects.
    if (inventory.rods && inventory.rods.length > 0) {
        for (const rodEntry of inventory.rods) {
            const rod = await Rod.findOne({ name: rodEntry.name });
            if (rod && rod.rarityBonus && rod.rarityBonus.Epic) {
                epicBoost += rod.rarityBonus.Epic * (rodEntry.quantity || 1);
            }
        }
    }

    if (inventory.bait && inventory.bait.length > 0) {
        for (const baitEntry of inventory.bait) {
            const bait = await Bait.findOne({ name: baitEntry.name });
            if (bait && bait.bonus && bait.bonus.Epic) {
                epicBoost += bait.bonus.Epic * (baitEntry.quantity || 1);
            }
        }
    }

    return epicBoost;
}

// Modified getRandomFish to apply Epic boosts only from rods + bait
async function getRandomFish(epicBoost) {
    const fishes = await Fish.find();

    const boostedFishes = fishes.map(fish => {
        let boost = 0;
        if (fish.rarity === 'Epic') boost = epicBoost; // Only boost Epic rarity
        return { ...fish.toObject(), chance: fish.chance + boost };
    });

    const totalChance = boostedFishes.reduce((a, f) => a + f.chance, 0);
    const rand = Math.random() * totalChance;

    let cumulative = 0;
    for (const fish of boostedFishes) {
        cumulative += fish.chance;
        if (rand <= cumulative) return fish;
    }
    return boostedFishes[boostedFishes.length - 1];
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName('fishing')
        .setDescription('Go fishing and try your luck!'),

    async execute(interaction) {
        const userId = interaction.user.id;
        const member = interaction.member;
        const now = Date.now();

        // Fetch user inventory or create new
        let inventory = await UserInventory.findOne({ userId });
        if (!inventory) {
            inventory = new UserInventory({
                userId,
                fish: [],
                rods: [{ name: 'Wooden Rod', quantity: 1 }],
                bait: [{ name: 'Worm', quantity: 1 }],
                lastFishTimestamp: 0,
            });
        }


        const staffBypass = member.roles.cache.some(r => r.name === 'Staff');
        const cooldownTime = staffBypass ? 5 : 30; // seconds
        const passed = (now - (inventory.lastFishTimestamp || 0)) / 1000;

        if (passed < cooldownTime) {
            return interaction.reply({
                content: `⏳ Wait **${Math.ceil(cooldownTime - passed)}s** before fishing again.`,
                ephemeral: true
            });
        }

        inventory.lastFishTimestamp = now;
        await inventory.save();

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('reel')
                .setLabel('🎣 Reel!')
                .setStyle(ButtonStyle.Primary)
        );

        await interaction.reply({
            content: '🐟 A fish is biting! Click **Reel!** to catch it!',
            components: [row]
        });

        const collector = interaction.channel.createMessageComponentCollector({
            filter: i => i.user.id === userId && i.customId === 'reel',
            max: 1,
            time: 30000
        });

        collector.on('collect', async i => {
            await i.deferUpdate();

            // Calculate Epic boost from rods and bait
            const epicBoost = await getEpicBoostFromInventory(inventory);
            const fish = await getRandomFish(epicBoost);

            // Add or update fish in inventory
            const fishEntry = inventory.fish.find(f => f.item.equals(fish._id));
            if (fishEntry) {
                fishEntry.quantity += 1;
            } else {
                inventory.fish.push({ item: fish._id, quantity: 1, onModel: 'Fish' });
            }
            await inventory.save();

            const embed = new EmbedBuilder()
                .setTitle('🏆 You caught a fish!')
                .setColor(rarityData[fish.rarity]?.color || '#00FFFF')
                .addFields(
                    { name: 'Caught', value: `**${fish.rarity} ${fish.name}**`, inline: true },
                    { name: 'Worth', value: fish.rarity === 'Mythic' ? '❌ UNSellable' : `💰 ${fish.worth} coins`, inline: true }
                )
                .setFooter({ text: 'Added to your inventory!' });

            await interaction.editReply({ content: '', embeds: [embed], components: [] });
        });

        collector.on('end', async (_, reason) => {
            if (reason === 'time') {
                await interaction.editReply({ content: '💨 The fish swam away...', components: [] });
            }
        });
    }
};
