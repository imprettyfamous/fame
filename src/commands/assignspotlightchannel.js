const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require("discord.js");
const { setSpotlightChannel } = require("../utils/settings");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("assignspotlightchannel")
    .setDescription("Assign where Fame will post spotlights.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(option =>
      option
        .setName("channel")
        .setDescription("The spotlight channel")
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    ),

  async execute(interaction) {
    const channel = interaction.options.getChannel("channel");
    setSpotlightChannel(channel.id);

    await interaction.reply({
      content: `⭐ Spotlight channel assigned to ${channel}.`,
      ephemeral: true,
    });
  },
};