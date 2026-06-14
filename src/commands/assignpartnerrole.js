const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { setPartnerRole } = require("../utils/settings");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("assignpartnerrole")
    .setDescription("Assign the role Fame gives to Starstruck partners.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addRoleOption(option =>
      option
        .setName("role")
        .setDescription("The partner role")
        .setRequired(true)
    ),

  async execute(interaction) {
    const role = interaction.options.getRole("role");
    setPartnerRole(role.id);

    await interaction.reply({
      content: `⭐ Partner role assigned to ${role}.`,
      ephemeral: true,
    });
  },
};