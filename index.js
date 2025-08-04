const { Client, GatewayIntentBits } = require('discord.js');
const token = process.env.TOKEN;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === '/ping') {
    message.reply('Pong!');
  }

  if (message.content.startsWith('!kick')) {
    if (!message.member.permissions.has('KickMembers')) return message.reply("You don't have permission.");
    const member = message.mentions.members.first();
    if (!member) return message.reply("Mention someone to kick.");
    await member.kick();
    message.channel.send(`${member.user.tag} has been kicked.`);
  }

  if (message.content.startsWith('!ban')) {
    if (!message.member.permissions.has('BanMembers')) return message.reply("You don't have permission.");
    const member = message.mentions.members.first();
    if (!member) return message.reply("Mention someone to ban.");
    await member.ban();
    message.channel.send(`${member.user.tag} has been banned.`);
  }

  if (message.content.startsWith('!warn')) {
    const member = message.mentions.members.first();
    if (!member) return message.reply("Mention someone to warn.");
    message.channel.send(`${member.user.tag} has been warned. (This is a mock warning.)`);
  }
});

client.login(token);