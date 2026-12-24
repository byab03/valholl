const CombatSystem = require("../js/plugins/Valholl_CombatSystem");

test("stagger accumulates damage and triggers +50% damage taken", () => {
  const system = new CombatSystem();
  const enemy = { name: "Draugr", hp: 100, maxHp: 100, stagger: 0, staggerThreshold: 30 };
  system.addStaggerDamage(enemy, 10);
  expect(enemy.stagger).toBe(10);
  expect(system.isStaggered(enemy)).toBe(false);
  system.addStaggerDamage(enemy, 25);
  expect(enemy.stagger).toBe(35);
  expect(system.isStaggered(enemy)).toBe(true);
  expect(system.getStaggerDamageMultiplier(enemy)).toBe(1.5);
});

test("stagger resets after being staggered", () => {
  const system = new CombatSystem();
  const enemy = { name: "Draugr", hp: 100, maxHp: 100, stagger: 0, staggerThreshold: 30 };
  system.addStaggerDamage(enemy, 35);
  expect(system.isStaggered(enemy)).toBe(true);
  system.resetStagger(enemy);
  expect(enemy.stagger).toBe(0);
  expect(system.isStaggered(enemy)).toBe(false);
});

test("dynamic resistance increases +10% per same element hit", () => {
  const system = new CombatSystem();
  const actor = { name: "Eirik", resistances: { fuego: 0 } };
  system.applyElementalHit(actor, "fuego");
  expect(actor.resistances.fuego).toBe(0.1);
  system.applyElementalHit(actor, "fuego");
  expect(actor.resistances.fuego).toBe(0.2);
  system.applyElementalHit(actor, "fuego");
  expect(actor.resistances.fuego).toBeCloseTo(0.3);
});

test("combined attack gives +50% damage when two allies have bond > 60", () => {
  const system = new CombatSystem();
  const a = { name: "Eirik", bondWith: { Sigrid: 70 } };
  const b = { name: "Sigrid", bondWith: { Eirik: 70 } };
  expect(system.getCombinedAttackBonus(a, b)).toBe(1.5);
});

test("combined attack gives no bonus when bond <= 60", () => {
  const system = new CombatSystem();
  const a = { name: "Eirik", bondWith: { Sigrid: 50 } };
  const b = { name: "Sigrid", bondWith: { Eirik: 50 } };
  expect(system.getCombinedAttackBonus(a, b)).toBe(1.0);
});

test("charged attack stores charge for next turn", () => {
  const system = new CombatSystem();
  const actor = { name: "Eirik", charged: 0 };
  system.chargeAttack(actor);
  expect(actor.charged).toBe(true);
  expect(system.getChargeDamageMultiplier(actor)).toBe(2);
  // After using the charge, it resets
  system.consumeCharge(actor);
  expect(actor.charged).toBe(false);
  expect(system.getChargeDamageMultiplier(actor)).toBe(1);
});
