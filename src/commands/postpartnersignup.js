const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("postpartnersignup")
    .setDescription("Post the Starstruck partner signup embed.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(option =>
      option
        .setName("channel")
        .setDescription("Where should Fame post the signup?")
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    ),

async execute(interaction) {
  await interaction.deferReply({ ephemeral: true });

  const channel = interaction.options.getChannel("channel");

  const embed = new EmbedBuilder()
    .setTitle("⭐ STARSTRUCK PARTNER SIGNUP")
    .setDescription(
      [
        "Making Starstruck content? Drop your creator link below to get the **Partner** role.",
        "",
        "Twitch, YouTube, TikTok, Instagram, or other creator links are welcome.",
      ].join("\n")
    )
    .setColor("#ffcc00");

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("partner_signup")
      .setLabel("Apply")
      .setEmoji("⭐")
      .setStyle(ButtonStyle.Primary)
  );

  await channel.send({
    embeds: [embed],
    components: [row],
  });

  await interaction.editReply({
    content: `⭐ Partner signup posted in ${channel}.`,
  });
}
};