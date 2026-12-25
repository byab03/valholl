class CharacterSystem {
  constructor() {
    this.characters = {};
  }

  loadCharacters(dlcId) {
    const fs = require("fs");
    const path = require("path");
    const filePath = path.join(__dirname, `../../data/pbs/${dlcId}_characters.json`);
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    this.characters = {};
    for (const c of data.jugables) {
      this.characters[c.id] = c;
    }
    return data.jugables;
  }

  getCharacter(id) {
    return this.characters[id] || null;
  }
}

module.exports = CharacterSystem;
