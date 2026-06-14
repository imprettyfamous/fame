require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  Collection,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
  UserSelectMenuBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  EmbedBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

// Commands
const setFansCommand = require("./src/commands/setfans");
const setTitleCommand = require("./src/commands/settitle");
const assignLeaderboardChannelCommand = require("./src/commands/assignleaderboardchannel");
const postLeaderboardCommand = require("./src/commands/postleaderboard");
const assignModRoleCommand = require("./src/commands/assignmodrole");
const postControlPanelCommand = require("./src/commands/postcontrolpanel");
const assignSpotlightChannelCommand = require("./src/commands/assignspotlightchannel");
const assignTopSpotChannelCommand = require("./src/commands/assigntopspotchannel");
const setSupportLinkCommand = require("./src/commands/setsupportlink");
const setFanCapCommand = require("./src/commands/setfancap");
const postCommand = require("./src/commands/post");
const removeFromLeaderboardCommand = require("./src/commands/removefromleaderboard");
const assignPartnerRoleCommand = require("./src/commands/assignpartnerrole");
const postPartnerSignupCommand = require("./src/commands/postpartnersignup");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.commands = new Collection();

client.commands.set(setFansCommand.data.name, setFansCommand);
client.commands.set(setTitleCommand.data.name, setTitleCommand);
client.commands.set(assignLeaderboardChannelCommand.data.name, assignLeaderboardChannelCommand);
client.commands.set(postLeaderboardCommand.data.name, postLeaderboardCommand);
client.commands.set(assignModRoleCommand.data.name, assignModRoleCommand);
client.commands.set(postControlPanelCommand.data.name, postControlPanelCommand);
client.commands.set(assignSpotlightChannelCommand.data.name, assignSpotlightChannelCommand);
client.commands.set(assignTopSpotChannelCommand.data.name, assignTopSpotChannelCommand);
client.commands.set(setSupportLinkCommand.data.name,setSupportLinkCommand);
client.commands.set(setFanCapCommand.data.name, setFanCapCommand);
client.commands.set(postCommand.data.name, postCommand);
client.commands.set(removeFromLeaderboardCommand.data.name, removeFromLeaderboardCommand);
client.commands.set(assignPartnerRoleCommand.data.name, assignPartnerRoleCommand);
client.commands.set(postPartnerSignupCommand.data.name, postPartnerSignupCommand);

client.once("ready", async () => {
  console.log(`Logged in as ${client.user.tag}`);
  console.log("Guild count:", client.guilds.cache.size);

  await client.application.commands.set([
    setFansCommand.data.toJSON(),
    setTitleCommand.data.toJSON(),
    assignLeaderboardChannelCommand.data.toJSON(),
    postLeaderboardCommand.data.toJSON(),
    assignModRoleCommand.data.toJSON(),
    postControlPanelCommand.data.toJSON(),
    assignSpotlightChannelCommand.data.toJSON(),
    assignTopSpotChannelCommand.data.toJSON(),
    setSupportLinkCommand.data.toJSON(),
    setFanCapCommand.data.toJSON(),
    postCommand.data.toJSON(),
    removeFromLeaderboardCommand.data.toJSON(),
    assignPartnerRoleCommand.data.toJSON(),
    postPartnerSignupCommand.data.toJSON(),
  ]);

  console.log("Slash commands registered.");
});

client.on("interactionCreate", async (interaction) => {
  try {
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;

      await command.execute(interaction);
      return;
    }

    const { isFameMod } = require("./src/utils/permissions");

    // BUTTONS
    if (interaction.isButton()) {

    if (interaction.customId === "partner_signup") {
    const modal = new ModalBuilder()
        .setCustomId("partner_signup_modal")
        .setTitle("Starstruck Partner Signup");

    const linkInput = new TextInputBuilder()
        .setCustomId("creator_link")
        .setLabel("Creator Link")
        .setPlaceholder("YouTube, Twitch, TikTok, Instagram, etc.")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    modal.addComponents(
        new ActionRowBuilder().addComponents(linkInput)
    );

    await interaction.showModal(modal);
    return;
    }


      // PUBLIC: Submit TopSpot Song
      if (interaction.customId === "topspot_submit") {
        const { getTopSpot } = require("./src/utils/topspot");

        const topspot = getTopSpot();

        if (!topspot.active) {
          await interaction.reply({
            content: "🎵 This TopSpot challenge is closed.",
            ephemeral: true,
          });
          return;
        }

        const modal = new ModalBuilder()
          .setCustomId("topspot_submission_modal")
          .setTitle("Submit Your Song");

        const titleInput = new TextInputBuilder()
          .setCustomId("song_title")
          .setLabel("Song Title")
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        const artistInput = new TextInputBuilder()
          .setCustomId("artist")
          .setLabel("Artist")
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        const linkInput = new TextInputBuilder()
          .setCustomId("song_link")
          .setLabel("Song Link")
          .setPlaceholder("Spotify, YouTube, SoundCloud, Apple Music, etc.")
          .setStyle(TextInputStyle.Short)
          .setRequired(false);

        const noteInput = new TextInputBuilder()
          .setCustomId("note")
          .setLabel("Optional Note")
          .setPlaceholder("Why did you pick this song?")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(false);

        modal.addComponents(
          new ActionRowBuilder().addComponents(titleInput),
          new ActionRowBuilder().addComponents(artistInput),
          new ActionRowBuilder().addComponents(linkInput),
          new ActionRowBuilder().addComponents(noteInput)
        );

        await interaction.showModal(modal);
        return;
      }

      // MOD-ONLY BUTTONS
      if (!isFameMod(interaction)) {
        await interaction.reply({
          content: "⭐ You need to be a Fame moderator to use these controls.",
          ephemeral: true,
        });
        return;
      }

      if (interaction.customId === "control_host_topspot") {
        const row = new ActionRowBuilder().addComponents(
          new StringSelectMenuBuilder()
            .setCustomId("topspot_reward_type")
            .setPlaceholder("Choose a TopSpot reward type")
            .addOptions(
              new StringSelectMenuOptionBuilder()
                .setLabel("Fans")
                .setDescription("Reward participants with fans")
                .setValue("fans")
                .setEmoji("⭐"),
              new StringSelectMenuOptionBuilder()
                .setLabel("Custom Title")
                .setDescription("Reward participants with a leaderboard title")
                .setValue("title")
                .setEmoji("🏷️")
            )
        );

        await interaction.reply({
          content: "🎵 Choose the reward type for this TopSpot event.",
          components: [row],
          ephemeral: true,
        });

        return;
      }

      if (interaction.customId === "control_end_topspot") {
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder()
            .setCustomId("confirm_end_topspot")
            .setLabel("Yes, End TopSpot")
            .setEmoji("🛑")
            .setStyle(ButtonStyle.Danger)
        );

        await interaction.reply({
          content: "🛑 Are you sure you want to end the current TopSpot?",
          components: [row],
          ephemeral: true,
        });

        return;
      }

      if (interaction.customId === "confirm_end_topspot") {
        const { endTopSpot } = require("./src/utils/topspot");

        const result = endTopSpot();

        if (!result.ok) {
          await interaction.reply({
            content: `⭐ ${result.reason}`,
            ephemeral: true,
          });
          return;
        }

        const topspot = result.topspot;

        const submissions = topspot.submissions || [];

        const playlistText = submissions.length
        ? submissions.map((entry, index) => {
            const listen = entry.songLink
                ? ` — [listen here](${entry.songLink})`
                : "";

            const note = entry.note
                ? `\n<@${entry.userId}> — ${entry.note}`
                : `\n<@${entry.userId}>`;

            return `**${index + 1}. ${entry.artist} - ${entry.songTitle}**${listen}${note}`;
            }).join("\n\n")
        : "No songs were submitted. Tragic.";

        const rewardText =
          topspot.rewardType === "fans"
            ? `**+${topspot.reward} fans**`
            : `🏷️ **${topspot.reward}**`;

        const embed = new EmbedBuilder()
          .setTitle("🎵 TOPSPOT COMPLETE")
          .setDescription(
            [
              "**Prompt:**",
              topspot.prompt,
              "",
              `**Reward:** ${rewardText}`,
              "",
              `**Submissions:** ${topspot.submissions?.length || 0}`,
              "",
              "This challenge is now closed.",
            ].join("\n")
          )
          .setColor("#ffcc00")
          .setFooter({ text: "Thanks for sharing your songs!" });

        if (topspot.image) embed.setImage(topspot.image);

        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder()
            .setCustomId("topspot_submit_closed")
            .setLabel("Submissions Closed")
            .setEmoji("🔒")
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(true)
        );

        try {
          const channel = await interaction.client.channels.fetch(topspot.channelId);
          const message = await channel.messages.fetch(topspot.messageId);

          await message.edit({
            embeds: [embed],
            components: [row],
          });

        const playlistEmbed = new EmbedBuilder()
        .setTitle("🎧 TOPSPOT PLAYLIST")
        .setDescription(
            [
            "**Prompt:**",
            topspot.prompt,
            "",
            playlistText,
            "",
            ].join("\n")
        )
        .setColor("#ffcc00")
        .setFooter({ text: "Built by our awesome Starstruck community." });

        if (topspot.image) {
        playlistEmbed.setImage(topspot.image);
        }

        const supportRow = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setLabel("Support Starstruck")
            .setEmoji("❤️‍🔥")
            .setStyle(ButtonStyle.Link)
            .setURL(getSupportLink())
        );

        await channel.send({
        embeds: [playlistEmbed],
        components: [supportRow],
        });

        } catch (error) {
          console.error("Failed to edit TopSpot message:", error);
        }

        await interaction.reply({
          content: "🛑 TopSpot ended. Public challenge post updated.",
          ephemeral: true,
        });

        return;
      }

      if (interaction.customId === "control_spotlight") {
        const row = new ActionRowBuilder().addComponents(
          new UserSelectMenuBuilder()
            .setCustomId("spotlight_user_select")
            .setPlaceholder("Choose a member to spotlight")
            .setMinValues(1)
            .setMaxValues(1)
        );

        await interaction.reply({
          content: "🌟 Choose the member you want to spotlight.",
          components: [row],
          ephemeral: true,
        });

        return;
      }
    }

    // USER SELECT MENUS
    if (interaction.isUserSelectMenu()) {
      if (!isFameMod(interaction)) {
        await interaction.reply({
          content: "⭐ You need to be a Fame moderator to use these controls.",
          ephemeral: true,
        });
        return;
      }

      if (interaction.customId === "spotlight_user_select") {
        const selectedUserId = interaction.values[0];

        const row = new ActionRowBuilder().addComponents(
          new StringSelectMenuBuilder()
            .setCustomId(`spotlight_reward_type_${selectedUserId}`)
            .setPlaceholder("Choose a Spotlight reward type")
            .addOptions(
              new StringSelectMenuOptionBuilder()
                .setLabel("Fans")
                .setDescription("Reward this member with fans")
                .setValue("fans")
                .setEmoji("⭐"),
              new StringSelectMenuOptionBuilder()
                .setLabel("Custom Title")
                .setDescription("Reward this member with a leaderboard title")
                .setValue("title")
                .setEmoji("🏷️")
            )
        );

        await interaction.reply({
          content: `🌟 Choose a reward type for <@${selectedUserId}>.`,
          components: [row],
          ephemeral: true,
        });

        return;
      }
    }

    // STRING SELECT MENUS
    if (interaction.isStringSelectMenu()) {
      if (!isFameMod(interaction)) {
        await interaction.reply({
          content: "⭐ You need to be a Fame moderator to use these controls.",
          ephemeral: true,
        });
        return;
      }

      if (interaction.customId === "topspot_reward_type") {
        const rewardType = interaction.values[0];

        const modal = new ModalBuilder()
          .setCustomId(`topspot_modal_${rewardType}`)
          .setTitle("Host TopSpot");

        const promptInput = new TextInputBuilder()
          .setCustomId("prompt")
          .setLabel("TopSpot Prompt")
          .setPlaceholder("What song is #1 on your Halloween playlist right now?")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true);

        const rewardInput = new TextInputBuilder()
          .setCustomId("reward")
          .setLabel(
            rewardType === "fans" ? "Fan Reward Amount" : "Custom Title Reward"
          )
          .setPlaceholder(
            rewardType === "fans"
              ? "Example: 5"
              : "Example: 2026 Christmas Icon"
          )
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        const imageInput = new TextInputBuilder()
          .setCustomId("image")
          .setLabel("Optional Image/GIF URL")
          .setStyle(TextInputStyle.Short)
          .setRequired(false);

        modal.addComponents(
          new ActionRowBuilder().addComponents(promptInput),
          new ActionRowBuilder().addComponents(rewardInput),
          new ActionRowBuilder().addComponents(imageInput)
        );

        await interaction.showModal(modal);
        return;
      }

      if (interaction.customId.startsWith("spotlight_reward_type_")) {
        const selectedUserId = interaction.customId.replace(
          "spotlight_reward_type_",
          ""
        );
        const rewardType = interaction.values[0];

        const modal = new ModalBuilder()
          .setCustomId(`spotlight_modal_${rewardType}_${selectedUserId}`)
          .setTitle("Spotlight Member");

        const messageInput = new TextInputBuilder()
          .setCustomId("message")
          .setLabel("Spotlight Message")
          .setPlaceholder("Example: donated to the Ko-fi page!")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true);

        const rewardInput = new TextInputBuilder()
          .setCustomId("reward")
          .setLabel(
            rewardType === "fans" ? "Fan Reward Amount" : "Custom Title Reward"
          )
          .setPlaceholder(
            rewardType === "fans" ? "Example: 5" : "Example: Ko-fi Hero"
          )
          .setStyle(TextInputStyle.Short)
          .setRequired(true);

        modal.addComponents(
          new ActionRowBuilder().addComponents(messageInput),
          new ActionRowBuilder().addComponents(rewardInput)
        );

        await interaction.showModal(modal);
        return;
      }
    }

    // MODAL SUBMITS
    if (interaction.isModalSubmit()) {

    if (interaction.customId === "partner_signup_modal") {
    const { getSettings } = require("./src/utils/settings");

    const settings = getSettings();

    if (!settings.partnerRoleId) {
        await interaction.reply({
        content: "⭐ Partner role has not been configured yet.",
        ephemeral: true,
        });
        return;
    }

    const creatorLink =
        interaction.fields.getTextInputValue("creator_link");

        let parsedUrl;

        try {
        parsedUrl = new URL(creatorLink);
        } catch {
        await interaction.reply({
            content: "⭐ Please submit a valid link.",
            ephemeral: true,
        });
        return;
        }

        if (parsedUrl.protocol !== "https:") {
        await interaction.reply({
            content: "⭐ Creator links must start with `https://`.",
            ephemeral: true,
        });
        return;
        }

    try {
        const member = await interaction.guild.members.fetch(
        interaction.user.id
        );

        await member.roles.add(settings.partnerRoleId);

        await interaction.reply({
        content:
            `⭐ Welcome to the Starstruck Partner Program!\n\n` +
            `You now have access to share your channel/content with the community!`,
        ephemeral: true,
        });

    } catch (error) {
        console.error(error);

        await interaction.reply({
        content:
            "⭐ Something went wrong while assigning the Partner role.",
        ephemeral: true,
        });
    }

    return;
    }


      // PUBLIC: TopSpot song submission
      if (interaction.customId === "topspot_submission_modal") {
        const { submitToTopSpot } = require("./src/utils/topspot");
        const { addFans, setTemporaryTitle } = require("./src/utils/fans");
        const { syncLeaderboard } = require("./src/utils/leaderboard");

        const songTitle = interaction.fields.getTextInputValue("song_title");
        const artist = interaction.fields.getTextInputValue("artist");
        const songLink = interaction.fields.getTextInputValue("song_link") || "";
        const note = interaction.fields.getTextInputValue("note") || "";

        const result = submitToTopSpot({
          userId: interaction.user.id,
          username: interaction.user.username,
          songTitle,
          artist,
          songLink,
          note,
        });

        if (!result.ok) {
          await interaction.reply({
            content: `🎵 ${result.reason}`,
            ephemeral: true,
          });
          return;
        }

        const topspot = result.topspot;

        if (result.type === "new") {
          if (topspot.rewardType === "fans") {
            addFans(interaction.user.id, Number(topspot.reward));
          }

          if (topspot.rewardType === "title") {
            setTemporaryTitle(interaction.user.id, topspot.reward);
          }

          await syncLeaderboard(interaction.client);
        }

        await interaction.reply({
          content:
            result.type === "updated"
              ? "🎵 Your TopSpot submission was updated!"
              : "🎵 Your TopSpot submission was received!",
          ephemeral: true,
        });

        return;
      }

      // MOD-ONLY MODALS
      if (!isFameMod(interaction)) {
        await interaction.reply({
          content: "⭐ You need to be a Fame moderator to use these controls.",
          ephemeral: true,
        });
        return;
      }

      if (interaction.customId.startsWith("spotlight_modal_")) {
        const { getSettings } = require("./src/utils/settings");
        const { addFans, setTitle } = require("./src/utils/fans");
        const { syncLeaderboard } = require("./src/utils/leaderboard");

        const parts = interaction.customId.split("_");
        const rewardType = parts[2];
        const userId = parts[3];

        const message = interaction.fields.getTextInputValue("message");
        const reward = interaction.fields.getTextInputValue("reward");

        const settings = getSettings();

        if (!settings.spotlightChannelId) {
          await interaction.reply({
            content: "⭐ Assign a spotlight channel first with `/assignspotlightchannel`.",
            ephemeral: true,
          });
          return;
        }

        const user = await interaction.client.users.fetch(userId);

        let rewardText = "";

        if (rewardType === "fans") {
          const amount = Number(reward);

          if (!Number.isInteger(amount) || amount < 0) {
            await interaction.reply({
              content: "⭐ Fan reward must be a whole number.",
              ephemeral: true,
            });
            return;
          }

          addFans(userId, amount);
          rewardText = `**+${amount} fans**`;
        }

        if (rewardType === "title") {
          setTitle(userId, reward);
          rewardText = `**New Title:** "${reward}"`;
        }

        await syncLeaderboard(interaction.client);

        const channel = await interaction.client.channels.fetch(
          settings.spotlightChannelId
        );

        const embed = new EmbedBuilder()
          .setTitle("🌟 YOU'RE AWESOME!")
          .setDescription(`${user} ${message}\n\n${rewardText}`)
          .setThumbnail(user.displayAvatarURL({ size: 256 }))
          .setColor("#ffcc00")
          .setFooter({
            text: `Spotlighted by ${interaction.user.username}`,
            iconURL: interaction.user.displayAvatarURL({ size: 128 }),
          });

        await channel.send({ embeds: [embed] });

        await interaction.reply({
          content: `⭐ Spotlight posted for ${user}.`,
          ephemeral: true,
        });

        return;
      }

      if (interaction.customId.startsWith("topspot_modal_")) {
        const { getSettings } = require("./src/utils/settings");
        const { getTopSpot, endTopSpot, createTopSpot } = require("./src/utils/topspot");

        const rewardType = interaction.customId.replace("topspot_modal_", "");
        const prompt = interaction.fields.getTextInputValue("prompt");
        const reward = interaction.fields.getTextInputValue("reward");
        const image = interaction.fields.getTextInputValue("image") || null;

        const settings = getSettings();

        if (!settings.topspotChannelId) {
          await interaction.reply({
            content: "⭐ Assign a TopSpot channel first with `/assigntopspotchannel`.",
            ephemeral: true,
          });
          return;
        }

        if (rewardType === "fans") {
          const amount = Number(reward);

          if (!Number.isInteger(amount) || amount < 0) {
            await interaction.reply({
              content: "⭐ Fan reward must be a whole number.",
              ephemeral: true,
            });
            return;
          }
        }

        const oldTopSpot = getTopSpot();

        if (oldTopSpot.active && oldTopSpot.channelId && oldTopSpot.messageId) {
          endTopSpot();

          try {
            const oldChannel = await interaction.client.channels.fetch(oldTopSpot.channelId);
            const oldMessage = await oldChannel.messages.fetch(oldTopSpot.messageId);

            const oldEmbed = EmbedBuilder.from(oldMessage.embeds[0])
              .setTitle("🎵 TOPSPOT COMPLETE")
              .setFooter({ text: "Closed because a new TopSpot started." });

            const closedRow = new ActionRowBuilder().addComponents(
              new ButtonBuilder()
                .setCustomId("topspot_submit_closed")
                .setLabel("Submissions Closed")
                .setEmoji("🔒")
                .setStyle(ButtonStyle.Secondary)
                .setDisabled(true)
            );

            await oldMessage.edit({
              embeds: [oldEmbed],
              components: [closedRow],
            });
          } catch (error) {
            console.error("Failed to auto-close previous TopSpot:", error);
          }
        }

        const rewardText =
          rewardType === "fans"
            ? `**+${reward} fans**`
            : `🏷️ **${reward}**`;

        const embed = new EmbedBuilder()
          .setTitle("🎵 TOPSPOT CHALLENGE")
          .setDescription(
            [
              "**Prompt:**",
              prompt,
              "",
              `**Reward:** ${rewardText}`,
              "*(share any song that you think fits the prompt)*",
            ].join("\n")
          )
          .setColor("#ffcc00")
          .setFooter({
            text: `Hosted by ${interaction.user.username}`,
            iconURL: interaction.user.displayAvatarURL({ size: 128 }),
          });

        if (image) embed.setImage(image);

        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder()
            .setCustomId("topspot_submit")
            .setLabel("Submit Song")
            .setEmoji("🎧")
            .setStyle(ButtonStyle.Primary)
        );

        const channel = await interaction.client.channels.fetch(
          settings.topspotChannelId
        );

        const message = await channel.send({
          embeds: [embed],
          components: [row],
        });

        createTopSpot({
          prompt,
          rewardType,
          reward,
          image,
          hostUserId: interaction.user.id,
          channelId: channel.id,
          messageId: message.id,
        });

        await interaction.reply({
          content: `🎵 TopSpot posted in ${channel}.`,
          ephemeral: true,
        });

        return;
      }
    }
  } catch (error) {
    console.error(error);

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: "Fame crashed while handling that interaction.",
        ephemeral: true,
      });
    } else {
      await interaction.reply({
        content: "Fame crashed while handling that interaction.",
        ephemeral: true,
      });
    }
  }
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content === "!fame") {
    message.reply("⭐ Fame is online! The crowd is watching.");
  }

if (message.content === "!submissions") {
  const { getTopSpot } = require("./src/utils/topspot");

  const topspot = getTopSpot();

  if (!topspot.active) {
    await message.reply(
      "🎵 There is no active TopSpot challenge."
    );
    return;
  }

  await message.reply(
    `🎵 Current TopSpot submissions: **${topspot.submissions?.length || 0}**`
  );

  return;
}

});

client.login(process.env.DISCORD_TOKEN);