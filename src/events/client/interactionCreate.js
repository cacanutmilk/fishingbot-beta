const { Events } = require('discord.js');

module.exports = {
    name: Events.InteractionCreate,

    async execute(interaction) {
        try {
            // Slash commands
            if (interaction.isChatInputCommand()) {
                const command = interaction.client.commands.get(interaction.commandName);
                if (!command) {
                    console.error(`No command matching ${interaction.commandName} was found.`);
                    return interaction.reply({ content: '❌ Command not found!', ephemeral: true });
                }

                await command.execute(interaction);
            }

            // Context menu commands (user/message right-click)
            else if (interaction.isContextMenuCommand()) {
                const command = interaction.client.commands.get(interaction.commandName);
                if (!command) return;

                await command.execute(interaction);
            }

            // Buttons
            else if (interaction.isButton()) {
                // You can set custom IDs like "accept_ticket", "deny_ticket", etc.
                const customId = interaction.customId;

                if (customId === 'example_button') {
                    await interaction.reply({ content: '✅ Button clicked!', ephemeral: true });
                }
            }

            // Select menus
            else if (interaction.isStringSelectMenu()) {
                const selected = interaction.values[0];

                await interaction.reply({ content: `You selected: **${selected}**`, ephemeral: true });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: '⚠️ There was an error executing this interaction.', ephemeral: true });
            } else {
                await interaction.reply({ content: '⚠️ There was an error executing this interaction.', ephemeral: true });
            }
        }
    },
};
