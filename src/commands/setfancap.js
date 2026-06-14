const {
  SlashCommandBuilder,
  PermissionFlagsBits,
} = require("discord.js");

const { setFanCap } = require("../utils/settings");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("setfancap")
    .setDescription("Set the maximum fan reward Fame Mods can give.")
    .setDefaultMemberPermissions(
      PermissionFlagsBits.ManageGuild
    )
    .addIntegerOption(option =>
      option
        .setName("amount")
        .setDescription("Fan reward cap")
        .setRequired(true)
        .setMinValue(0)
    ),

  async execute(interaction) {
    const amount = interaction.options.getInteger("amount");

    setFanCap(amount);

    await interaction.reply({
      content: `⭐ Fame Mod fan cap set to **${amount}**.`,
      ephemeral: true,
    });
  },
};