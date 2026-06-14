const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { setFans } = require("../utils/fans");
const { syncLeaderboard } = require("../utils/leaderboard");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("setfans")
    .setDescription("Set a member's fans.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("The member to update")
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option
        .setName("fans")
        .setDescription("The number of fans to set")
        .setRequired(true)
        .setMinValue(0)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser("user");
    const fans = interaction.options.getInteger("fans");

    const record = setFans(user.id, fans);
    await syncLeaderboard(interaction.client);

    await interaction.reply({
      content: `⭐ Set ${user}'s fans to **${record.fans}**.`,
      ephemeral: true,
    });
  },
};