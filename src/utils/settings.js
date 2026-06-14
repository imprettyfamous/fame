const path = require("path");
const { readJson, writeJson } = require("./json");

const SETTINGS_PATH = path.join(__dirname, "../../data/settings.json");

function getSettings() {
  return readJson(SETTINGS_PATH, {});
}

function saveSettings(settings) {
  writeJson(SETTINGS_PATH, settings);
}

function setLeaderboardChannel(channelId) {
  const settings = getSettings();

  settings.leaderboardChannelId = channelId;

  saveSettings(settings);
  return settings;
}

function setLeaderboardMessage(channelId, messageId, imageUrl = null) {
  const settings = getSettings();

  settings.leaderboardChannelId = channelId;
  settings.leaderboardMessageId = messageId;
  settings.leaderboardImage = imageUrl;

  saveSettings(settings);
  return settings;
}

function setSpotlightChannel(channelId) {
  const settings = getSettings();
  settings.spotlightChannelId = channelId;
  saveSettings(settings);
  return settings;
}

function setTopSpotChannel(channelId) {
  const settings = getSettings();
  settings.topspotChannelId = channelId;
  saveSettings(settings);
  return settings;
}

function setPartnerRole(roleId) {
  const settings = getSettings();
  settings.partnerRoleId = roleId;
  saveSettings(settings);
  return settings;
}

function setSupportLink(url) {
  const settings = getSettings();
  settings.supportLink = url;
  saveSettings(settings);
  return settings;
}

function getSupportLink() {
  const settings = getSettings();
  return settings.supportLink || "https://ko-fi.com/s/7696f6ad7c";
}

function setFanCap(amount) {
  const settings = getSettings();
  settings.fanCap = amount;
  saveSettings(settings);
  return settings;
}

function getFanCap() {
  const settings = getSettings();
  return Number(settings.fanCap) || 100;
}

module.exports = {
  getSettings,
  saveSettings,
  setLeaderboardChannel,
  setLeaderboardMessage,
  setSpotlightChannel,
  setTopSpotChannel,

  setSupportLink,
  getSupportLink,

  setFanCap,
  getFanCap,

  setPartnerRole,
};