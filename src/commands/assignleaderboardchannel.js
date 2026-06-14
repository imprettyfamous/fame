const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require("discord.js");
const { setLeaderboardChannel } = require("../utils/settings");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("assignleaderboardchannel")
    .setDescription("Assign the channel where Fame's leaderboard will live.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(option =>
      option
        .setName("channel")
        .setDescription("The leaderboard channel")
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    ),

  async execute(interaction) {
    const channel = interaction.options.getChannel("channel");

    setLeaderboardChannel(channel.id);

    await interaction.reply({
      content: `⭐ Leaderboard channel assigned to ${channel}.`,
      ephemeral: true,
    });
  },
};