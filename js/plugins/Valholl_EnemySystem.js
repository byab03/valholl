class EnemySystem {
  constructor() {
    this.enemies = {};
  }

  loadEnemies(dlcId) {
    const fs = require("fs");
    const path = require("path");
    const filePath = path.join(__dirname, `../../data/pbs/${dlcId}_enemies.json`);
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    this.enemies = {};
    for (const e of data.jefes_ocultos) {
      this.enemies[e.id] = { ...e, tipo: "jefe_oculto" };
    }
    this.enemies[data.jefe_final.id] = { ...data.jefe_final, tipo: "jefe_final" };
    return [...data.jefes_ocultos, data.jefe_final];
  }

  getEnemy(id) {
    return this.enemies[id] || null;
  }
}

module.exports = EnemySystem;
