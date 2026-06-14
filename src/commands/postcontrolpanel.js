const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("postcontrolpanel")
    .setDescription("Post Fame's backstage control panel.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle("⭐ BACKSTAGE CONTROL PANEL")
      .setDescription(
        [
          "Welcome backstage. Use these controls to manage Starstruck community events.",
          "",
          "**🎵 Host TopSpot**",
          "Create a music-sharing challenge for the community.",
          "Participants earn either **fans** or a **temporary event title**.",
          "Feel free to attach silly image/GIF links to your challenge!",
          "",
          "**🛑 End TopSpot**",
          "Close the active TopSpot challenge, disable submissions, and post a playlist of submitted songs!",
          "",
          "**🌟 Spotlight Member**",
          "Give a shoutout to a community member and reward them with fans or a **permanent leaderboard title**.",
          "",
          "__Title Note__",
          "- TopSpot titles are temporary/event titles (e.g. 'Summer 2026').",
          "- Spotlight titles are permanent titles (e.g. 'The World's Okayest Musician').",
        ].join("\n")
      )
      .setColor("#ffcc00")
      .setFooter({
        text: `Posted by ${interaction.user.username}`,
        iconURL: interaction.user.displayAvatarURL({ size: 128 }),
      });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("control_host_topspot")
        .setLabel("Host TopSpot")
        .setEmoji("🎵")
        .setStyle(ButtonStyle.Primary),

      new ButtonBuilder()
        .setCustomId("control_end_topspot")
        .setLabel("End TopSpot")
        .setEmoji("🛑")
        .setStyle(ButtonStyle.Danger),

      new ButtonBuilder()
        .setCustomId("control_spotlight")
        .setLabel("Spotlight Member")
        .setEmoji("🌟")
        .setStyle(ButtonStyle.Secondary)
    );

    await interaction.reply({
      embeds: [embed],
      components: [row],
    });
  },
};