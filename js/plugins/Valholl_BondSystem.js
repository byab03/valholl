class BondSystem {
  constructor() {
    this.bonds = {
      FENRIR: {
        nombre: "Fenrir",
        capa: "bestia",
        pasiva: {
          effects: [
            { stat: "pAtkVsBestia", mod: 0.2 },
            { stat: "agi", mod: 0.1 }
          ]
        },
        transform: {
          duracionTurnos: 3,
          mod: [
            { stat: "pAtk", mod: 0.4 },
            { stat: "agi", mod: 0.25 }
          ],
          estadoAnexo: "sangrado",
          vecesPorCombate: 1
        },
        invocacion: {
          skillId: 201,
          nombre: "Aullido de la Manada"
        },
        aprendibles: [
          { skillId: 202, nivelGE: 5 },
          { skillId: 203, nivelGE: 20 },
          { skillId: 204, nivelGE: 50 }
        ]
      }
    };
  }

  applyPassive(actor) {
    const bond = this.bonds[actor.bond.id];
    if (!bond) return;
    for (const effect of bond.pasiva.effects) {
      if (actor.stats[effect.stat] !== undefined) {
        actor.stats[effect.stat] = actor.stats[effect.stat] * (1 + effect.mod);
      } else {
        actor.stats[effect.stat] = effect.mod;
      }
    }
  }

  activateTransform(actor) {
    const bond = actor.bond;
    if (bond.transformUses >= bond.transformMaxUses) return false;
    const t = this.bonds[actor.bond.id].transform;
    for (const m of t.mod) {
      actor.stats[m.stat] = (actor.stats[m.stat] || 0) * (1 + m.mod);
    }
    actor.transformTurnsRemaining = t.duracionTurnos;
    bond.transformUses += 1;
    return true;
  }

  getSummonSkill(bondId) {
    return this.bonds[bondId].invocacion;
  }

  getLearnableSkills(bondId) {
    return this.bonds[bondId].aprendibles;
  }
}

module.exports = BondSystem;
