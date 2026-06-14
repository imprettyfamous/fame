const path = require("path");
const { readJson, writeJson } = require("./json");

const TOPSPOT_PATH = path.join(__dirname, "../../data/topspot.json");

function getTopSpot() {
  return readJson(TOPSPOT_PATH, {
    active: false,
    submissions: [],
  });
}

function endTopSpot() {
  const topspot = getTopSpot();

  if (!topspot.active) {
    return {
      ok: false,
      reason: "There is no active TopSpot event.",
    };
  }

  topspot.active = false;
  topspot.endedAt = Date.now();

  saveTopSpot(topspot);

  return {
    ok: true,
    topspot,
  };
}

function submitToTopSpot({ userId, username, songTitle, artist, songLink, note }) {
  const topspot = getTopSpot();

  if (!topspot.active) {
    return {
      ok: false,
      reason: "This TopSpot challenge is closed.",
    };
  }

  const submission = {
    userId,
    username,
    songTitle,
    artist,
    songLink: songLink || null,
    note: note || null,
    submittedAt: Date.now(),
  };

  const existingIndex = topspot.submissions.findIndex(
    entry => entry.userId === userId
  );

  let type = "new";

  if (existingIndex >= 0) {
    topspot.submissions[existingIndex] = submission;
    type = "updated";
  } else {
    topspot.submissions.push(submission);
  }

  saveTopSpot(topspot);

  return {
    ok: true,
    type,
    topspot,
    submission,
  };
}

function saveTopSpot(data) {
  writeJson(TOPSPOT_PATH, data);
}

function createTopSpot(data) {
  const topspot = {
    active: true,
    prompt: data.prompt,
    rewardType: data.rewardType,
    reward: data.reward,
    image: data.image || null,
    hostUserId: data.hostUserId,
    channelId: data.channelId,
    messageId: data.messageId,
    createdAt: Date.now(),
    submissions: [],
  };

  saveTopSpot(topspot);
  return topspot;
}

module.exports = {
  getTopSpot,
  saveTopSpot,
  createTopSpot,
  endTopSpot,
  submitToTopSpot,
};