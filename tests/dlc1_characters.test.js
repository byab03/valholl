const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadDLCCharacters() {
  const text = fs.readFileSync(path.join(pbsDir, "dlc1_characters.json"), "utf8");
  const data = JSON.parse(text);
  return data.jugables;
}

function loadDLCEnemies() {
  const text = fs.readFileSync(path.join(pbsDir, "dlc1_enemies.json"), "utf8");
  const data = JSON.parse(text);
  return [...data.jefes_ocultos, data.jefe_final];
}

test("7 personajes jugables del DLC definidos", () => {
  const chars = loadDLCCharacters();
  const jugables = chars.filter(c => c.tipo === "jugable");
  expect(jugables.length).toBe(7);
});

test("Los 7 personajes jugables son: Björn, Astor, Hel, Vidar, Nyx, Móði, Sigyn", () => {
  const chars = loadDLCCharacters();
  const nombres = chars.filter(c => c.tipo === "jugable").map(c => c.id);
  expect(nombres).toContain("bjorn");
  expect(nombres).toContain("astor");
  expect(nombres).toContain("hel");
  expect(nombres).toContain("vidar");
  expect(nombres).toContain("nyx");
  expect(nombres).toContain("modi");
  expect(nombres).toContain("sigyn");
});

test("Cada personaje jugable tiene rol, arma y definitiva definidas", () => {
  const chars = loadDLCCharacters();
  for (const c of chars.filter(c => c.tipo === "jugable")) {
    expect(c.rol).toBeDefined();
    expect(c.arma).toBeDefined();
    expect(c.definitiva).toBeDefined();
    expect(c.stats).toBeDefined();
    expect(c.stats.hp).toBeGreaterThan(0);
  }
});

test("5 jefes ocultos definidos", () => {
  const bosses = loadDLCEnemies();
  const ocultos = bosses.filter(b => b.tipo === "jefe_oculto");
  expect(ocultos.length).toBe(5);
});

test("Jefe final Vigía de Odín definido", () => {
  const bosses = loadDLCEnemies();
  const vigia = bosses.find(b => b.id === "vigia_de_odin");
  expect(vigia).toBeDefined();
  expect(vigia.tipo).toBe("jefe_final");
  expect(vigia.nivel).toBeGreaterThan(12); // Post-Acto I
  expect(vigia.stats.hp).toBeGreaterThan(0);
});
