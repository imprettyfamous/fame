const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require("discord.js");
const { setTopSpotChannel } = require("../utils/settings");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("assigntopspotchannel")
    .setDescription("Assign where Fame will post TopSpot challenges.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(option =>
      option
        .setName("channel")
        .setDescription("The TopSpot channel")
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    ),

  async execute(interaction) {
    const channel = interaction.options.getChannel("channel");
    setTopSpotChannel(channel.id);

    await interaction.reply({
      content: `⭐ TopSpot channel assigned to ${channel}.`,
      ephemeral: true,
    });
  },
};