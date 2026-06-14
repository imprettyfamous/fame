const {
  SlashCommandBuilder,
  PermissionFlagsBits,
} = require("discord.js");

const { setSupportLink } = require("../utils/settings");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("setsupportlink")
    .setDescription("Set Fame's support link.")
    .setDefaultMemberPermissions(
      PermissionFlagsBits.ManageGuild
    )
    .addStringOption(option =>
      option
        .setName("url")
        .setDescription("Support URL")
        .setRequired(true)
    ),

  async execute(interaction) {
    const url = interaction.options.getString("url");

    setSupportLink(url);

    await interaction.reply({
      content: "❤️‍🔥 Support link updated.",
      ephemeral: true,
    });
  },
};