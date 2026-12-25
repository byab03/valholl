class RuneSystem {
  constructor() {
    this.runes = {};
  }

  loadRunes(dlcId) {
    const fs = require("fs");
    const path = require("path");
    const filePath = path.join(__dirname, `../../data/pbs/${dlcId}_runes.json`);
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    this.runes = {};
    for (const r of data.runas) {
      this.runes[r.id] = r;
    }
    return data.runas;
  }

  getRune(id) {
    return this.runes[id] || null;
  }
}

module.exports = RuneSystem;
