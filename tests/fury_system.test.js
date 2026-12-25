const FurySystem = require("../js/plugins/Valholl_FurySystem.js");

test("fury increases when add() is called", () => {
  const char = { _vhFuria: 0 };
  FurySystem.add(char, 15);
  expect(char._vhFuria).toBe(15);
});

test("fury is capped at 100", () => {
  const char = { _vhFuria: 95 };
  FurySystem.add(char, 100);
  expect(char._vhFuria).toBe(100);
});

test("fury cannot exceed 100", () => {
  const char = { _vhFuria: 0 };
  FurySystem.add(char, 150);
  expect(char._vhFuria).toBe(100);
});
