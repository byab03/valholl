const BondSystem = require("../js/plugins/Valholl_BondSystem");

test("Fenrir bond passive applies +20% attack vs beasts and +10% agi", () => {
  const system = new BondSystem();
  const actor = { name: "Eirik", stats: { pAtk: 10, agi: 8 }, bond: { id: "FENRIR", nivel: 1 } };
  system.applyPassive(actor);
  expect(actor.stats.pAtkVsBestia).toBe(0.2);
  expect(actor.stats.agi).toBeCloseTo(8.8);
});

test("Fenrir transformation gives +40% atk, +25% agi for 3 turns, once per combat", () => {
  const system = new BondSystem();
  const actor = { name: "Eirik", stats: { pAtk: 10, agi: 8 }, bond: { id: "FENRIR", transformUses: 0, transformMaxUses: 1 } };
  const result = system.activateTransform(actor);
  expect(result).toBe(true);
  expect(actor.stats.pAtk).toBeCloseTo(14);
  expect(actor.stats.agi).toBeCloseTo(10);
  expect(actor.transformTurnsRemaining).toBe(3);
  expect(actor.bond.transformUses).toBe(1);
});

test("Fenrir transformation cannot be used twice in same combat", () => {
  const system = new BondSystem();
  const actor = { name: "Eirik", stats: { pAtk: 10 }, bond: { id: "FENRIR", transformUses: 1, transformMaxUses: 1 } };
  const result = system.activateTransform(actor);
  expect(result).toBe(false);
});

test("Fenrir summon skill returns skill 201", () => {
  const system = new BondSystem();
  const summon = system.getSummonSkill("FENRIR");
  expect(summon.skillId).toBe(201);
  expect(summon.nombre).toBe("Aullido de la Manada");
});

test("Fenrir learnable skills return correct level requirements", () => {
  const system = new BondSystem();
  const skills = system.getLearnableSkills("FENRIR");
  expect(skills).toHaveLength(3);
  expect(skills[0]).toEqual({ skillId: 202, nivelGE: 5 });
  expect(skills[1]).toEqual({ skillId: 203, nivelGE: 20 });
  expect(skills[2]).toEqual({ skillId: 204, nivelGE: 50 });
});
