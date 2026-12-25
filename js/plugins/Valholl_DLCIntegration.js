class DLCIntegration {
  constructor() {
    this.dlcUnlocked = new Set();
    this.dlcWorldsCompleted = new Set();
    this.actoICompleted = false;
  }

  completeActoI() {
    this.actoICompleted = true;
    this.dlcUnlocked.add("dlc1");
  }

  isActoICompleted() {
    return this.actoICompleted;
  }

  unlockDLC(dlcId) {
    if (this.actoICompleted) {
      this.dlcUnlocked.add(dlcId);
      return true;
    }
    return false;
  }

  isDLCUnlocked(dlcId) {
    return this.dlcUnlocked.has(dlcId);
  }

  completeDLCWorld(dlcId, worldId) {
    if (!this.dlcUnlocked.has(dlcId)) return false;
    this.dlcWorldsCompleted.add(`${dlcId}:${worldId}`);
    return true;
  }

  isDLCWorldCompleted(dlcId, worldId) {
    return this.dlcWorldsCompleted.has(`${dlcId}:${worldId}`);
  }

  canAccessFinalBoss(dlcId) {
    if (!this.dlcUnlocked.has(dlcId)) return false;
    const dlcWorlds = {
      dlc1: ["nidavellir", "svartalfheim", "vanaheim", "niðavellir", "valaskjalf"]
    };
    const worlds = dlcWorlds[dlcId];
    if (!worlds) return false;
    return worlds.every(w => this.dlcWorldsCompleted.has(`${dlcId}:${w}`));
  }
}

module.exports = DLCIntegration;
