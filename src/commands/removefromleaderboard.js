const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { removeFanRecord } = require("../utils/fans");
const { syncLeaderboard } = require("../utils/leaderboard");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("removefromleaderboard")
    .setDescription("Remove a member from Fame's leaderboard.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("The member to remove")
        .setRequired(true)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser("user");

    const result = removeFanRecord(user.id);

    if (!result.ok) {
      await interaction.reply({
        content: `⭐ ${result.reason}`,
        ephemeral: true,
      });
      return;
    }

    await syncLeaderboard(interaction.client);

    await interaction.reply({
      content: `⭐ Removed ${user} from the leaderboard.`,
      ephemeral: true,
    });
  },
};