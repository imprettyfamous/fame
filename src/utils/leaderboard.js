const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

const { getFansData } = require("./fans");
const { getSettings, getSupportLink } = require("./settings");

function buildLeaderboardEmbed(client, imageUrl = null) {
  const data = getFansData();
  const settings = getSettings();

  const entries = Object.entries(data)
    .map(([userId, record]) => ({
      userId,
      fans: Number(record.fans) || 0,
      title: record.title || null,
      temporaryTitle: record.temporaryTitle || null,
    }))
    .filter(entry => entry.fans > 0 || entry.title || entry.temporaryTitle)
    .sort((a, b) => b.fans - a.fans);

  const lines = entries.length
    ? entries.map((entry, index) => {
        const tempTitle = entry.temporaryTitle
          ? ` 🏷️ **${entry.temporaryTitle}**`
          : "";

        const title = entry.title
          ? ` "${entry.title}"`
          : "";

        return `**${index + 1}.** <@${entry.userId}>${tempTitle}${title} — **${entry.fans} fans**`;
      })
    : ["No artists have fans yet. Tragic."];

  const embed = new EmbedBuilder()
    .setTitle("⭐ STARS OF THE SERVER")
    .setDescription(lines.join("\n"))
    .setColor("#ffcc00")
    .setFooter({ text: "Updated whenever Fame changes the crowd." });

  const finalImage = imageUrl || settings.leaderboardImage;

  if (finalImage) {
    embed.setImage(finalImage);
  }

  return embed;
}

function buildLeaderboardComponents() {
  return [
    new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel("Support Starstruck")
        .setEmoji("❤️‍🔥")
        .setStyle(ButtonStyle.Link)
        .setURL(getSupportLink())
    ),
  ];
}

async function syncLeaderboard(client) {
  const settings = getSettings();

  if (!settings.leaderboardChannelId || !settings.leaderboardMessageId) {
    return { ok: false, reason: "Leaderboard has not been posted yet." };
  }

  const channel = await client.channels.fetch(settings.leaderboardChannelId);
  const message = await channel.messages.fetch(settings.leaderboardMessageId);

  await message.edit({
    embeds: [buildLeaderboardEmbed(client)],
    components: buildLeaderboardComponents(),
  });

  return { ok: true };
}

module.exports = {
  buildLeaderboardEmbed,
  buildLeaderboardComponents,
  syncLeaderboard,
};