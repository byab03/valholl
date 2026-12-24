class RuneSystem {
  constructor() {
    this.maxSlots = 4;
  }

  getMaxSlots() {
    return this.maxSlots;
  }

  getEquippedCount(actor) {
    return (actor.equippedRunes || []).filter(Boolean).length;
  }

  getEquippedRune(actor, slot) {
    return (actor.equippedRunes || [])[slot] || null;
  }

  equipRune(actor, rune, slot) {
    if (slot < 0 || slot >= this.maxSlots) return false;
    actor.equippedRunes = actor.equippedRunes || [];
    actor.equippedRunes[slot] = rune;
    this._applyRuneBonus(actor, rune);
    return true;
  }

  unequipRune(actor, slot) {
    actor.equippedRunes = actor.equippedRunes || [];
    const rune = actor.equippedRunes[slot];
    if (!rune) return false;
    actor.equippedRunes[slot] = null;
    this._removeRuneBonus(actor, rune);
    return true;
  }

  _applyRuneBonus(actor, rune) {
    actor.stats = actor.stats || {};
    const { stat, mod } = rune.efecto || {};
    if (stat === "slots") {
      this.maxSlots += mod;
    } else {
      actor.stats[stat] = (actor.stats[stat] || 0) * (1 + mod);
    }
  }

  _removeRuneBonus(actor, rune) {
    actor.stats = actor.stats || {};
    const { stat, mod } = rune.efecto || {};
    if (stat !== "slots") {
      actor.stats[stat] = (actor.stats[stat] || 0) / (1 + mod);
    }
  }

  getSynergyBonus(actor) {
    const runes = (actor.equippedRunes || []).filter(Boolean);
    for (let i = 0; i < runes.length; i++) {
      for (let j = i + 1; j < runes.length; j++) {
        const a = runes[i];
        const b = runes[j];
        if (a.sinergia && a.sinergia.includes(b.elemento.toUpperCase()) &&
            b.sinergia && b.sinergia.includes(a.elemento.toUpperCase())) {
          return { damageMultiplier: 1.5 };
        }
      }
    }
    return { damageMultiplier: 1.0 };
  }
}

module.exports = RuneSystem;
