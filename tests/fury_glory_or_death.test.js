const FurySystem = require("../js/plugins/Valholl_FurySystem");

test("glory or death gives 3x damage and 1.5x damage taken for 1 turn", () => {
  const system = new FurySystem();
  const char = { fury: 100, gloryOrDeath: false };
  const result = system.applyGloryOrDeath(char);
  expect(result.damageMultiplier).toBe(3);
  expect(result.damageTakenMultiplier).toBe(1.5);
  expect(char.gloryOrDeath).toBe(true);
});

test("glory or death returns null when fury below 100%", () => {
  const system = new FurySystem();
  const char = { fury: 99, gloryOrDeath: false };
  const result = system.applyGloryOrDeath(char);
  expect(result).toBeNull();
  expect(char.gloryOrDeath).toBe(false);
});
