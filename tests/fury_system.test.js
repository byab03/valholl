const FurySystem = require("../js/plugins/Valholl_FurySystem");

test("fury increases by 15% when character takes damage", () => {
  const system = new FurySystem();
  const char = { hp: 100, maxHp: 100, fury: 0 };
  system.addFury(char, "damage", 20);
  expect(char.fury).toBe(15);
});

test("fury increases by 10% when character attacks", () => {
  const system = new FurySystem();
  const char = { hp: 100, maxHp: 100, fury: 0 };
  system.addFury(char, "attack", 20);
  expect(char.fury).toBe(10);
});

test("fury is capped at 100", () => {
  const system = new FurySystem();
  const char = { hp: 100, maxHp: 100, fury: 95 };
  system.addFury(char, "damage", 100);
  expect(char.fury).toBe(100);
});

test("fury doubles when HP is below 50%", () => {
  const system = new FurySystem();
  const char = { hp: 40, maxHp: 100, fury: 0 }; // 40% HP < 50%
  system.addFury(char, "damage", 20);
  expect(char.fury).toBe(30);
});
