const BondSystem = require("../js/plugins/Valholl_BondSystem");

test("BondSystem carga vínculos épicos para 7 personajes del DLC 1", () => {
  const system = new BondSystem();
  const bonds = system.loadBonds("dlc1");
  expect(bonds.length).toBe(7);
});

test("Cada vínculo tiene id, nombre, pasiva, transformación, invocación y aprendibles", () => {
  const system = new BondSystem();
  const bonds = system.loadBonds("dlc1");
  for (const b of bonds) {
    expect(b.id).toBeDefined();
    expect(b.nombre).toBeDefined();
    expect(b.pasiva).toBeDefined();
    expect(b.transformacion).toBeDefined();
    expect(b.invocacion).toBeDefined();
    expect(b.aprendibles).toBeDefined();
    expect(Array.isArray(b.aprendibles)).toBe(true);
  }
});

test("Björn tiene vínculo con Legado de Sangre", () => {
  const system = new BondSystem();
  const bonds = system.loadBonds("dlc1");
  const bjorn = bonds.find(b => b.id === "bjorn");
  expect(bjorn).toBeDefined();
  expect(bjorn.pasiva).toBeDefined();
  expect(bjorn.transformacion).toBeDefined();
});
