const RuneSystem = require("../js/plugins/Valholl_RuneSystem");

test("rune system has 4 slots max", () => {
  const system = new RuneSystem();
  expect(system.getMaxSlots()).toBe(4);
});

test("equip rune adds bonus to actor stats", () => {
  const system = new RuneSystem();
  const actor = { name: "Eirik", stats: { pAtk: 10, pDef: 5, agi: 8 } };
  const rune = { id: "E_FUEGO_1", nombre: "Rún de Fuego", tipo: "ofensiva", elemento: "fuego", efecto: { stat: "pAtk", mod: 0.08 } };
  system.equipRune(actor, rune, 0);
  expect(actor.stats.pAtk).toBeCloseTo(10.8);
  expect(system.getEquippedRune(actor, 0)).toBe(rune);
});

test("cannot equip more than 4 runes", () => {
  const system = new RuneSystem();
  const actor = { name: "Eirik", stats: { pAtk: 10 } };
  const rune = { id: "E_FUEGO_1", nombre: "Rún de Fuego", tipo: "ofensiva", elemento: "fuego", efecto: { stat: "pAtk", mod: 0.08 } };
  for (let i = 0; i < 4; i++) {
    system.equipRune(actor, { ...rune, id: `rune_${i}` }, i);
  }
  const result = system.equipRune(actor, { ...rune, id: "rune_5" }, 4);
  expect(result).toBe(false);
  expect(system.getEquippedCount(actor)).toBe(4);
});

test("unequip rune removes bonus", () => {
  const system = new RuneSystem();
  const actor = { name: "Eirik", stats: { pAtk: 10 } };
  const rune = { id: "E_FUEGO_1", nombre: "Rún de Fuego", tipo: "ofensiva", elemento: "fuego", efecto: { stat: "pAtk", mod: 0.08 } };
  system.equipRune(actor, rune, 0);
  expect(actor.stats.pAtk).toBeCloseTo(10.8);
  system.unequipRune(actor, 0);
  expect(actor.stats.pAtk).toBe(10);
  expect(system.getEquippedRune(actor, 0)).toBeNull();
});

test("opposite elemental synergy gives +50% damage bonus", () => {
  const system = new RuneSystem();
  const actor = { name: "Eirik", stats: { pAtk: 10 }, runes: [] };
  system.equipRune(actor, { id: "E_FUEGO_1", nombre: "Rún de Fuego", tipo: "ofensiva", elemento: "fuego", efecto: { stat: "pAtk", mod: 0.08 }, sinergia: ["HIELO"] }, 0);
  system.equipRune(actor, { id: "D_HIELO_1", nombre: "Rún de Hielo", tipo: "defensiva", elemento: "hielo", efecto: { stat: "pDef", mod: 0.10 }, sinergia: ["FUEGO"] }, 1);
  const bonus = system.getSynergyBonus(actor);
  expect(bonus.damageMultiplier).toBeGreaterThan(1);
  expect(bonus.damageMultiplier).toBe(1.5);
});
