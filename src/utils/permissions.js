const { PermissionFlagsBits } = require("discord.js");
const { getSettings } = require("./settings");

function isFameMod(interaction) {
  if (
    interaction.memberPermissions?.has(
      PermissionFlagsBits.ManageGuild
    )
  ) {
    return true;
  }

  const settings = getSettings();

  if (!settings.modRoleId) {
    return false;
  }

  return interaction.member.roles.cache.has(settings.modRoleId);
}

module.exports = {
  isFameMod,
};