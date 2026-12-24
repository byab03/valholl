class FurySystem {
  addFury(character, source, amount) {
    let added = 0;
    if (source === "damage") added = 15; // cargaDanioRecibido * 100
    if (source === "attack") added = 10; // cargaAtaque * 100
    if (character.hp / character.maxHp < 0.5) added *= 2;
    character.fury = Math.max(0, Math.min(100, (character.fury || 0) + added));
  }
}

module.exports = FurySystem;
