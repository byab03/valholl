const RuneSystem = require("../js/plugins/Valholl_RuneSystem");

test("RuneSystem carga runas para personajes del DLC 1", () => {
  const system = new RuneSystem();
  const runes = system.loadRunes("dlc1");
  expect(runes.length).toBeGreaterThan(0);
});

test("Cada runa tiene id, nombre, tipo, efecto y rareza", () => {
  const system = new RuneSystem();
  const runes = system.loadRunes("dlc1");
  for (const r of runes) {
    expect(r.id).toBeDefined();
    expect(r.nombre).toBeDefined();
    expect(r.tipo).toBeDefined();
    expect(r.efecto).toBeDefined();
    expect(r.rareza).toBeDefined();
  }
});

test("RuneSystem puede obtener una runa por ID", () => {
  const system = new RuneSystem();
  system.loadRunes("dlc1");
  const rune = system.getRune("runa_fuego_dlc1");
  expect(rune).toBeDefined();
  expect(rune.nombre).toBeDefined();
});
