class SaveSystem {
  constructor() {
    this.saves = {};
  }

  createSave(slotId, playerState) {
    const slot = {
      id: slotId,
      player: JSON.parse(JSON.stringify(playerState)),
      timestamp: new Date().toISOString()
    };
    this.saves[slotId] = slot;
    return slot;
  }

  loadSave(slotId) {
    if (!this.saves[slotId]) return null;
    return JSON.parse(JSON.stringify(this.saves[slotId]));
  }

  listSaves() {
    return Object.values(this.saves).map(s => ({
      id: s.id,
      playerName: s.player.name,
      currentMap: s.player.currentMap,
      timestamp: s.timestamp
    }));
  }

  deleteSave(slotId) {
    if (this.saves[slotId]) {
      delete this.saves[slotId];
      return true;
    }
    return false;
  }
}

module.exports = SaveSystem;
