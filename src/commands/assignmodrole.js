const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { getSettings, saveSettings } = require("../utils/settings");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("assignmodrole")
    .setDescription("Assign the role allowed to use Fame mod commands.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addRoleOption(option =>
      option
        .setName("role")
        .setDescription("The Fame mod role")
        .setRequired(true)
    ),

  async execute(interaction) {
    const role = interaction.options.getRole("role");
    const settings = getSettings();

    settings.modRoleId = role.id;
    saveSettings(settings);

    await interaction.reply({
      content: `⭐ Fame mod role assigned to ${role}.`,
      ephemeral: true,
    });
  },
};