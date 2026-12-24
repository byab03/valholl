class Economy {
  constructor() {
    this.oro = 0;
    this.skat = 0;
  }

  getOro() {
    return this.oro;
  }

  getSkat() {
    return this.skat;
  }

  addOro(amount) {
    this.oro += amount;
  }

  addSkat(amount) {
    this.skat += amount;
  }

  canAffordOroItem(cost) {
    return this.oro >= cost;
  }

  canAffordSkatItem(cost) {
    return this.skat >= cost;
  }

  spendOro(amount) {
    if (this.oro < amount) return false;
    this.oro -= amount;
    return true;
  }

  spendSkat(amount) {
    if (this.skat < amount) return false;
    this.skat -= amount;
    return true;
  }
}

module.exports = Economy;
