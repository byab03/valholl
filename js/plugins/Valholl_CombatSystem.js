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

  // --- Stagger ---
  addStaggerDamage(enemy, amount) {
    enemy.stagger = (enemy.stagger || 0) + amount;
  }

  isStaggered(enemy) {
    return (enemy.stagger || 0) >= (enemy.staggerThreshold || 30);
  }

  getStaggerDamageMultiplier(enemy) {
    return this.isStaggered(enemy) ? 1.5 : 1.0;
  }

  resetStagger(enemy) {
    enemy.stagger = 0;
  }

  // --- Dynamic Resistances ---
  applyElementalHit(actor, element) {
    actor.resistances = actor.resistances || {};
    actor.resistances[element] = (actor.resistances[element] || 0) + 0.1;
  }

  // --- Combined Attacks ---
  getCombinedAttackBonus(a, b) {
    const bondA = (a.bondWith && a.bondWith[b.name]) || 0;
    const bondB = (b.bondWith && b.bondWith[a.name]) || 0;
    if (bondA > 60 && bondB > 60) return 1.5;
    return 1.0;
  }

  // --- Charged Attacks ---
  chargeAttack(actor) {
    actor.charged = true;
  }

  getChargeDamageMultiplier(actor) {
    return actor.charged ? 2 : 1;
  }

  consumeCharge(actor) {
    actor.charged = false;
  }
}

module.exports = CombatSystem;
