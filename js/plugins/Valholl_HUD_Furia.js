class FuriaHUD {
  constructor() {
    this.maxFury = 100;
  }

  furyPct(actor) {
    return Math.max(0, Math.min(100, actor.fury || 0));
  }

  furyColor(actor) {
    const pct = this.furyPct(actor);
    if (pct >= 100) return "#d4a017"; // critical - gold
    if (pct >= 50) return "#e3b341"; // warning - amber
    return "#3fb950"; // normal - green
  }

  barText(actor) {
    return `${this.furyPct(actor)}/100`;
  }

  isVisible(actor) {
    return (actor.fury || 0) > 0;
  }
}

module.exports = FuriaHUD;
