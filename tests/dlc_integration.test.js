const DLCIntegration = require("../js/plugins/Valholl_DLCIntegration");

test("DLCIntegration inicia con DLC no desbloqueado", () => {
  const system = new DLCIntegration();
  expect(system.isDLCUnlocked("dlc1")).toBe(false);
});

test("DLCIntegration desbloquea DLC tras completar Acto I", () => {
  const system = new DLCIntegration();
  system.completeActoI();
  expect(system.isDLCUnlocked("dlc1")).toBe(true);
});

test("DLCIntegration verifica requisitos de jefe final del DLC", () => {
  const system = new DLCIntegration();
  system.completeActoI();
  system.completeDLCWorld("dlc1", "nidavellir");
  system.completeDLCWorld("dlc1", "svartalfheim");
  system.completeDLCWorld("dlc1", "vanaheim");
  system.completeDLCWorld("dlc1", "niðavellir");
  system.completeDLCWorld("dlc1", "valaskjalf");
  expect(system.canAccessFinalBoss("dlc1")).toBe(true);
});

test("DLCIntegration no permite acceder al jefe final sin completar todos los mundos", () => {
  const system = new DLCIntegration();
  system.completeActoI();
  system.completeDLCWorld("nidavellir");
  expect(system.canAccessFinalBoss("dlc1")).toBe(false);
});
