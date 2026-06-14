const path = require("path");
const { readJson, writeJson } = require("./json");

const FANS_PATH = path.join(__dirname, "../../data/fans.json");

function getFansData() {
  return readJson(FANS_PATH, {});
}

function saveFansData(data) {
  writeJson(FANS_PATH, data);
}

function getFanRecord(userId) {
  const data = getFansData();

  return data[userId] || {
    fans: 0,
    title: null,
    temporaryTitle: null,
  };
}

function removeFanRecord(userId) {
  const data = getFansData();

  if (!data[userId]) {
    return {
      ok: false,
      reason: "That user is not on the leaderboard.",
    };
  }

  delete data[userId];
  saveFansData(data);

  return {
    ok: true,
  };
}

function normalizeRecord(record) {
  return {
    fans: Number(record.fans) || 0,
    title: record.title || null,
    temporaryTitle: record.temporaryTitle || null,
  };
}

function setFans(userId, amount) {
  const data = getFansData();
  const current = normalizeRecord(getFanRecord(userId));

  data[userId] = {
    ...current,
    fans: amount,
  };

  saveFansData(data);
  return data[userId];
}

function addFans(userId, amount) {
  const current = normalizeRecord(getFanRecord(userId));
  return setFans(userId, current.fans + amount);
}

function setTitle(userId, title) {
  const data = getFansData();
  const current = normalizeRecord(getFanRecord(userId));

  data[userId] = {
    ...current,
    title: title || null,
  };

  saveFansData(data);
  return data[userId];
}

function setTemporaryTitle(userId, temporaryTitle) {
  const data = getFansData();
  const current = normalizeRecord(getFanRecord(userId));

  data[userId] = {
    ...current,
    temporaryTitle: temporaryTitle || null,
  };

  saveFansData(data);
  return data[userId];
}

module.exports = {
  getFansData,
  getFanRecord,
  setFans,
  addFans,
  setTitle,
  setTemporaryTitle,
  removeFanRecord,
};