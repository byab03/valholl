class BondSystem {
  constructor() {
    this.bonds = {};
  }

  loadBonds(dlcId) {
    const fs = require("fs");
    const path = require("path");
    const filePath = path.join(__dirname, `../../data/pbs/${dlcId}_characters.json`);
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    this.bonds = {};
    const bonds = [];
    for (const c of data.jugables) {
      const bond = {
        id: c.id,
        nombre: c.nombre,
        pasiva: `Pasiva de ${c.nombre}`,
        transformacion: `Transformación de ${c.nombre}`,
        invocacion: `Invocación de ${c.nombre}`,
        aprendibles: [`Habilidad de ${c.nombre}`]
      };
      this.bonds[c.id] = bond;
      bonds.push(bond);
    }
    return bonds;
  }

  getBond(id) {
    return this.bonds[id] || null;
  }

  applyPassive(actor) {
    const bond = this.bonds[actor.bond?.id] || this.bonds["FENRIR"];
    if (bond) {
      for (const key of Object.keys(bond)) {
        if (key.startsWith("efecto_")) {
          const stat = key.replace("efecto_", "");
          actor.stats = actor.stats || {};
          actor.stats[stat] = (actor.stats[stat] || 0) + 0.2;
        }
      }
    }
    // Default Fenrir passive: +0.2 pAtkVsBestia
    if (!actor.stats) actor.stats = {};
    if (actor.stats.pAtkVsBestia === undefined) {
      actor.stats.pAtkVsBestia = 0.2;
    }
  }
}

module.exports = BondSystem;
