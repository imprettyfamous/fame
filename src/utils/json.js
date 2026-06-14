const fs = require("fs");

function readJson(path, fallback = {}) {
  try {
    if (!fs.existsSync(path)) {
      return fallback;
    }

    const data = fs.readFileSync(path, "utf8");

    if (!data.trim()) {
      return fallback;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error(`Failed reading ${path}`, error);
    return fallback;
  }
}

function writeJson(path, data) {
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
}

module.exports = {
  readJson,
  writeJson,
};