const FurySystem = require("../js/plugins/Valholl_FurySystem.js");

test("FurySystem existe y expone API", () => {
  expect(FurySystem).toBeDefined();
  expect(typeof FurySystem.add).toBe("function");
  expect(typeof FurySystem.get).toBe("function");
  expect(typeof FurySystem.consume).toBe("function");
  expect(typeof FurySystem.ready).toBe("function");
  expect(typeof FurySystem.isAtThreshold).toBe("function");
  expect(typeof FurySystem.triggerUltimate).toBe("function");
  expect(typeof FurySystem.applyGloryOrDeath).toBe("function");
});

test("FurySystem.add() acumula furia correctamente", () => {
  const battler = { _vhFuria: 0 };
  FurySystem.add(battler, 15);
  expect(FurySystem.get(battler)).toBe(15);
});

test("FurySystem.add() acumula furia correctamente (sin multiplicador de riesgo)", () => {
  const battler = { _vhFuria: 0 };
  FurySystem.add(battler, 15);
  expect(FurySystem.get(battler)).toBe(15);
});

test("FurySystem.add() no duplica furia por sí solo (el multiplicador aplica en gainHp del motor)", () => {
  const battler = { hp: 40, mhp: 100, _vhFuria: 0 };
  FurySystem.add(battler, 15);
  expect(FurySystem.get(battler)).toBe(15);
});

test("FurySystem.isAtThreshold() detecta furia al 100%", () => {
  expect(FurySystem.isAtThreshold({ _vhFuria: 100 })).toBe(true);
  expect(FurySystem.isAtThreshold({ _vhFuria: 99 })).toBe(false);
});

test("FurySystem.triggerUltimate() consume furia y devuelve true en umbral", () => {
  const battler = { _vhFuria: 100 };
  expect(FurySystem.triggerUltimate(battler)).toBe(true);
  expect(FurySystem.get(battler)).toBe(0);
});

test("FurySystem.applyGloryOrDeath() da ×3 daño y +1.5× recibido en furia 100%", () => {
  const battler = { _vhFuria: 100 };
  const result = FurySystem.applyGloryOrDeath(battler);
  expect(result.damageMultiplier).toBe(3);
  expect(result.damageTakenMultiplier).toBe(1.5);
  expect(battler.gloryOrDeath).toBe(true);
});

test("FurySystem.applyGloryOrDeath() devuelve null si furia < 100%", () => {
  const battler = { _vhFuria: 99 };
  expect(FurySystem.applyGloryOrDeath(battler)).toBeNull();
});
