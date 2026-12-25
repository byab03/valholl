const FurySystem = require("../js/plugins/Valholl_FurySystem.js");

test("character at 100% fury is at threshold", () => {
  expect(FurySystem.isAtThreshold({ _vhFuria: 100 })).toBe(true);
});

test("character at 99% fury is not at threshold", () => {
  expect(FurySystem.isAtThreshold({ _vhFuria: 99 })).toBe(false);
});

test("character at 0% fury is not at threshold", () => {
  expect(FurySystem.isAtThreshold({ _vhFuria: 0 })).toBe(false);
});

test("triggerUltimate consumes fury and returns true when at threshold", () => {
  const char = { _vhFuria: 100 };
  expect(FurySystem.triggerUltimate(char)).toBe(true);
  expect(char._vhFuria).toBe(0);
});

test("triggerUltimate returns false when not at threshold", () => {
  const char = { _vhFuria: 50 };
  expect(FurySystem.triggerUltimate(char)).toBe(false);
  expect(char._vhFuria).toBe(50);
});
