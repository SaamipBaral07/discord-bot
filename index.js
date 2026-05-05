import 'dotenv/config';
import { Client, Events, GatewayIntentBits } from 'discord.js';

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent], });

client.on('messageCreate', (message) => {
  if (message.author.bot) return; // Ignore messages from bots
  if(message.content.startsWith('create')) {
    const url=message.content.split('create')[1];
    return message.reply({
      content: `Here is your URL: ${url}`,
    });
  }
  message.reply({
    content: 'Hello From Bot',
  });
});

const { DISCORD_TOKEN } = process.env;

if (!DISCORD_TOKEN) {
  throw new Error('Missing DISCORD_TOKEN in environment.');
}

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('Pong!');
  }
});

client.login(DISCORD_TOKEN);
