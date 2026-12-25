const FurySystem = require("../js/plugins/Valholl_FurySystem.js");

test("glory or death gives 3x damage and 1.5x damage taken at 100% fury", () => {
  const char = { _vhFuria: 100, gloryOrDeath: false };
  const result = FurySystem.applyGloryOrDeath(char);
  expect(result.damageMultiplier).toBe(3);
  expect(result.damageTakenMultiplier).toBe(1.5);
  expect(char.gloryOrDeath).toBe(true);
});

test("glory or death returns null when fury below 100%", () => {
  const char = { _vhFuria: 99, gloryOrDeath: false };
  const result = FurySystem.applyGloryOrDeath(char);
  expect(result).toBeNull();
  expect(char.gloryOrDeath).toBe(false);
});
