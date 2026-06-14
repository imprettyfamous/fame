const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { getSettings, setLeaderboardMessage } = require("../utils/settings");
const {
  buildLeaderboardEmbed,
  buildLeaderboardComponents,
} = require("../utils/leaderboard");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("postleaderboard")
    .setDescription("Post Fame's Stars of the Server leaderboard.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption(option =>
      option
        .setName("image")
        .setDescription("Optional image or gif URL for the leaderboard embed")
        .setRequired(false)
    ),

  async execute(interaction) {
    const settings = getSettings();
    const imageUrl = interaction.options.getString("image") || null;

    if (!settings.leaderboardChannelId) {
      await interaction.reply({
        content: "⭐ Assign a leaderboard channel first with `/assignleaderboardchannel`.",
        ephemeral: true,
      });
      return;
    }

    const channel = await interaction.client.channels.fetch(settings.leaderboardChannelId);

    const message = await channel.send({
      embeds: [buildLeaderboardEmbed(interaction.client, imageUrl)],
      components: buildLeaderboardComponents(),
    });

    setLeaderboardMessage(channel.id, message.id, imageUrl);

    await interaction.reply({
      content: `⭐ Stars of the Server leaderboard posted in ${channel}.`,
      ephemeral: true,
    });
  },
};