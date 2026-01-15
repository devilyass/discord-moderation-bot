const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const ms = require('ms');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Mute a member')
    .addUserOption(o => o.setName('user').setRequired(true))
    .addStringOption(o => o.setName('time').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const member = interaction.guild.members.cache.get(
      interaction.options.getUser('user').id
    );
    const time = ms(interaction.options.getString('time'));

    await member.timeout(time);
    interaction.reply(`Muted for ${ms(time, { long: true })}`);
  }
};
