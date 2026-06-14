const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { addFans } = require("../utils/fans");
const { syncLeaderboard } = require("../utils/leaderboard");
const { isFameMod } = require("../utils/permissions");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("spotlight")
    .setDescription("Spotlight a member and reward them with fans.")
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("The member to spotlight")
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option
        .setName("fans")
        .setDescription("Fans to award (max 20!)")
        .setRequired(true)
        .setMinValue(0)
    )
    .addStringOption(option =>
      option
        .setName("message")
        .setDescription("Why are they being spotlighted?")
        .setRequired(true)
    ),

  async execute(interaction) {
    if (!isFameMod(interaction)) {
      await interaction.reply({
        content: "⭐ You need to be a Fame moderator to use this command.",
        ephemeral: true,
      });
      return;
    }

    const user = interaction.options.getUser("user");
    const fans = interaction.options.getInteger("fans");
    const message = interaction.options.getString("message");

    const record = addFans(user.id, fans);
    await syncLeaderboard(interaction.client);

    const embed = new EmbedBuilder()
      .setTitle("🌟 YOU'RE AWESOME!")
      .setDescription(`${user} ${message}\n\n**+${fans} fans**`)
      .setThumbnail(user.displayAvatarURL({ size: 256 }))
      .setColor("#ffcc00")
      .setFooter({
        text: `Spotlighted by ${interaction.user.username}`,
        iconURL: interaction.user.displayAvatarURL({ size: 128 }),
      });

    await interaction.reply({
      embeds: [embed],
    });
  },
};