const { SlashCommandBuilder } = require('discord.js');
const ms = require('ms');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('giveaway')
    .setDescription('Start a giveaway')
    .addStringOption(o => o.setName('time').setRequired(true))
    .addStringOption(o => o.setName('prize').setRequired(true)),

  async execute(interaction) {
    const time = ms(interaction.options.getString('time'));
    const prize = interaction.options.getString('prize');

    const msg = await interaction.reply({
      content: `🎉 **GIVEAWAY** 🎉\nPrize: **${prize}**\nReact 🎉 to enter!`,
      fetchReply: true
    });

    await msg.react('🎉');

    setTimeout(async () => {
      const users = await msg.reactions.cache.get('🎉').users.fetch();
      const winner = users.filter(u => !u.bot).random();
      interaction.followUp(` Winner: ${winner}`);
    }, time);
  }
};
