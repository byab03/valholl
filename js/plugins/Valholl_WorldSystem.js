class WorldSystem {
  constructor() {
    this.worlds = {};
    this.unlocked = new Set();
  }

  loadWorlds(dlcId) {
    const fs = require("fs");
    const path = require("path");
    const filePath = path.join(__dirname, `../../data/maps/${dlcId}_worlds.json`);
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    this.worlds = {};
    for (const w of data.mundos) {
      this.worlds[w.id] = w;
    }
    return data.mundos;
  }

  getWorld(id) {
    return this.worlds[id] || null;
  }

  isUnlocked(id) {
    return this.unlocked.has(id);
  }

  unlockWorld(id) {
    this.unlocked.add(id);
  }
}

module.exports = WorldSystem;
