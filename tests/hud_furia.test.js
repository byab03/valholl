const FuriaHUD = require("../js/plugins/Valholl_HUD_Furia");

test("HUD calculates fury percentage from 0-100", () => {
  const hud = new FuriaHUD();
  expect(hud.furyPct({ fury: 0 })).toBe(0);
  expect(hud.furyPct({ fury: 50 })).toBe(50);
  expect(hud.furyPct({ fury: 100 })).toBe(100);
});

test("HUD returns 'critical' color when fury >= 100%", () => {
  const hud = new FuriaHUD();
  expect(hud.furyColor({ fury: 100 })).toBe("#d4a017");
  expect(hud.furyColor({ fury: 99 })).toBe("#e3b341");
});

test("HUD returns 'warning' color when fury >= 50% and < 100%", () => {
  const hud = new FuriaHUD();
  expect(hud.furyColor({ fury: 50 })).toBe("#e3b341");
  expect(hud.furyColor({ fury: 49 })).toBe("#3fb950");
});

test("HUD returns 'normal' color when fury < 50%", () => {
  const hud = new FuriaHUD();
  expect(hud.furyColor({ fury: 0 })).toBe("#3fb950");
  expect(hud.furyColor({ fury: 25 })).toBe("#3fb950");
});

test("HUD formats bar text with current/max", () => {
  const hud = new FuriaHUD();
  expect(hud.barText({ fury: 37 })).toBe("37/100");
  expect(hud.barText({ fury: 100 })).toBe("100/100");
});

test("HUD determines if bar should be visible (fury > 0)", () => {
  const hud = new FuriaHUD();
  expect(hud.isVisible({ fury: 0 })).toBe(false);
  expect(hud.isVisible({ fury: 1 })).toBe(true);
  expect(hud.isVisible({ fury: 100 })).toBe(true);
});
