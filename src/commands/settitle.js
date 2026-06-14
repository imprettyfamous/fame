const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { setTitle } = require("../utils/fans");
const { syncLeaderboard } = require("../utils/leaderboard");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("settitle")
    .setDescription("Set or clear a member's leaderboard title.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("The member to update")
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("title")
        .setDescription("Title to display. Use clear to wipe it.")
        .setRequired(true)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser("user");
    const title = interaction.options.getString("title").trim();

    const shouldClearTitle = ["null", "none", "clear", "remove"].includes(
      title.toLowerCase()
    );

    const normalizedTitle = shouldClearTitle ? null : title;

    const record = setTitle(user.id, normalizedTitle);
    await syncLeaderboard(interaction.client);

    await interaction.reply({
      content: shouldClearTitle
        ? `⭐ Cleared ${user}'s title.`
        : `⭐ Set ${user}'s title to **"${record.title}"**.`,
      ephemeral: true,
    });
  },
};