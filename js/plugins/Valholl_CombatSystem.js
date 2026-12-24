class CombatSystem {
  constructor() {
    this.combatants = [];
    this.currentIndex = -1;
    this.turnCount = 0;
  }

  calculateInitiative(character) {
    return character.agi || 0;
  }

  addCombatant(character) {
    character.initiative = this.calculateInitiative(character);
    this.combatants.push(character);
    this.combatants.sort((a, b) => b.initiative - a.initiative);
    return character;
  }

  getCombatants() {
    return this.combatants;
  }

  nextTurn() {
    if (this.combatants.length === 0) return null;
    this.currentIndex = (this.currentIndex + 1) % this.combatants.length;
    this.turnCount++;
    return this.combatants[this.currentIndex];
  }

  getCurrentTurn() {
    if (this.currentIndex < 0 || this.currentIndex >= this.combatants.length) return null;
    return this.combatants[this.currentIndex];
  }

  getTurnCount() {
    return this.turnCount;
  }
}

module.exports = CombatSystem;
