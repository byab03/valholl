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
}

module.exports = BondSystem;
