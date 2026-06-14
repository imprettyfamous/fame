const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

const { getSupportLink } = require("../utils/settings");

const COLORS = {
  yellow: "#ffcc00",
  red: "#ff3131",
  blue: "#3b82f6",
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName("post")
    .setDescription("Post a custom Fame embed.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption(option =>
      option
        .setName("channel")
        .setDescription("Where should Fame post?")
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("title")
        .setDescription("Embed title")
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("body")
        .setDescription("Embed body. Use | for line breaks.")
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("color")
        .setDescription("Embed color")
        .addChoices(
          { name: "Yellow", value: "yellow" },
          { name: "Red", value: "red" },
          { name: "Blue", value: "blue" }
        )
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName("image")
        .setDescription("Optional image/gif URL")
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName("footer")
        .setDescription("Optional footer text")
        .setRequired(false)
    )
    .addBooleanOption(option =>
      option
        .setName("support_button")
        .setDescription("Attach a Support Starstruck button?")
        .setRequired(false)
    ),

  async execute(interaction) {
    const channel = interaction.options.getChannel("channel");
    const title = interaction.options.getString("title");
    const body = interaction.options.getString("body").replaceAll("|", "\n");
    const color = interaction.options.getString("color") || "yellow";
    const image = interaction.options.getString("image");
    const footer = interaction.options.getString("footer");
    const supportButton = interaction.options.getBoolean("support_button") || false;

    const embed = new EmbedBuilder()
      .setTitle(title)
      .setDescription(body)
      .setColor(COLORS[color] || COLORS.yellow);

    if (image) {
      embed.setImage(image);
    }

    if (footer) {
      embed.setFooter({ text: footer });
    }

    const payload = {
      embeds: [embed],
    };

    if (supportButton) {
      payload.components = [
        new ActionRowBuilder().addComponents(
          new ButtonBuilder()
            .setLabel("Support Starstruck")
            .setEmoji("❤️‍🔥")
            .setStyle(ButtonStyle.Link)
            .setURL(getSupportLink())
        ),
      ];
    }

    await channel.send(payload);

    await interaction.reply({
      content: `⭐ Posted in ${channel}.`,
      ephemeral: true,
    });
  },
};