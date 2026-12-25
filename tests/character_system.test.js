const CharacterSystem = require("../js/plugins/Valholl_CharacterSystem");

test("CharacterSystem carga 7 personajes jugables del DLC 1", () => {
  const system = new CharacterSystem();
  const chars = system.loadCharacters("dlc1");
  expect(chars.length).toBe(7);
});

test("Cada personaje tiene id, nombre, rol, arma, definitiva y stats", () => {
  const system = new CharacterSystem();
  const chars = system.loadCharacters("dlc1");
  for (const c of chars) {
    expect(c.id).toBeDefined();
    expect(c.nombre).toBeDefined();
    expect(c.rol).toBeDefined();
    expect(c.arma).toBeDefined();
    expect(c.definitiva).toBeDefined();
    expect(c.stats).toBeDefined();
    expect(c.stats.hp).toBeGreaterThan(0);
    expect(c.stats.atk).toBeGreaterThan(0);
  }
});

test("Personajes tienen los IDs correctos", () => {
  const system = new CharacterSystem();
  const chars = system.loadCharacters("dlc1");
  const ids = chars.map(c => c.id);
  expect(ids).toContain("bjorn");
  expect(ids).toContain("astor");
  expect(ids).toContain("hel");
  expect(ids).toContain("vidar");
  expect(ids).toContain("nyx");
  expect(ids).toContain("modi");
  expect(ids).toContain("sigyn");
});
