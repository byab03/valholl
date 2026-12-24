class FurySystem {
  addFury(character, source, amount) {
    let added = 0;
    if (source === "damage") added = 15;
    if (source === "attack") added = 10;
    if (character.hp / character.maxHp < 0.5) added *= 2;
    character.fury = Math.max(0, Math.min(100, (character.fury || 0) + added));
  }

  isAtThreshold(character) {
    return (character.fury || 0) >= 100;
  }

  triggerUltimate(character) {
    if (!this.isAtThreshold(character)) return false;
    character.fury = 0;
    return true;
  }

  applyGloryOrDeath(character) {
    if (!this.isAtThreshold(character)) return null;
    character.gloryOrDeath = true;
    return {
      damageMultiplier: 3,
      damageTakenMultiplier: 1.5,
    };
  }
}

module.exports = FurySystem;
