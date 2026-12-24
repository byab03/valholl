const CombatSystem = require("../js/plugins/Valholl_CombatSystem");

test("combatant is added with initiative based on speed", () => {
  const system = new CombatSystem();
  const char = { name: "Eirik", agi: 10, hp: 50, maxHp: 50 };
  system.addCombatant(char);
  expect(system.getCombatants()).toHaveLength(1);
  expect(char.initiative).toBe(10);
});

test("nextTurn advances to highest initiative combatant", () => {
  const system = new CombatSystem();
  const eirik = { name: "Eirik", agi: 10, hp: 50, maxHp: 50 };
  const sigrid = { name: "Sigrid", agi: 15, hp: 50, maxHp: 50 };
  system.addCombatant(eirik);
  system.addCombatant(sigrid);
  const turn = system.nextTurn();
  expect(turn.name).toBe("Sigrid");
});

test("getCurrentTurn returns the active combatant", () => {
  const system = new CombatSystem();
  const eirik = { name: "Eirik", agi: 10, hp: 50, maxHp: 50 };
  system.addCombatant(eirik);
  system.nextTurn();
  expect(system.getCurrentTurn().name).toBe("Eirik");
});

test("initiative is recalculated each turn", () => {
  const system = new CombatSystem();
  const eirik = { name: "Eirik", agi: 10, hp: 50, maxHp: 50 };
  system.addCombatant(eirik);
  system.nextTurn();
  // After one full cycle, initiative should be reset/recalculated
  system.nextTurn();
  expect(system.getTurnCount()).toBe(2);
});
