const FurySystem = require("../js/plugins/Valholl_FurySystem");

test("character at 100% fury is at threshold", () => {
  const system = new FurySystem();
  const char = { hp: 100, maxHp: 100, fury: 100 };
  expect(system.isAtThreshold(char)).toBe(true);
});

test("character at 99% fury is not at threshold", () => {
  const system = new FurySystem();
  const char = { hp: 100, maxHp: 100, fury: 99 };
  expect(system.isAtThreshold(char)).toBe(false);
});

test("character at 0% fury is not at threshold", () => {
  const system = new FurySystem();
  const char = { hp: 100, maxHp: 100, fury: 0 };
  expect(system.isAtThreshold(char)).toBe(false);
});

test("triggerUltimate consumes fury and returns true when at threshold", () => {
  const system = new FurySystem();
  const char = { hp: 100, maxHp: 100, fury: 100 };
  expect(system.triggerUltimate(char)).toBe(true);
  expect(char.fury).toBe(0);
});

test("triggerUltimate returns false when not at threshold", () => {
  const system = new FurySystem();
  const char = { hp: 100, maxHp: 100, fury: 50 };
  expect(system.triggerUltimate(char)).toBe(false);
  expect(char.fury).toBe(50);
});
