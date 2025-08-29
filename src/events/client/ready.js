const { Events, ActivityType } = require('discord.js');

module.exports = {
    name: Events.ClientReady,
    once: true, // Only run once when bot is ready
    execute(client) {
        console.log(`✅ Logged in as ${client.user.tag}`);

        // Example bot status
        client.user.setPresence({
            activities: [{ name: '/help', type: ActivityType.Listening }],
            status: 'online', // online | idle | dnd | invisible
        });
    },
};
