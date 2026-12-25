const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadActo2Worlds() {
  const text = fs.readFileSync(path.join(pbsDir, "acto2_worlds.json"), "utf8");
  const data = JSON.parse(text);
  return data.mundos;
}

function loadActo3Worlds() {
  const text = fs.readFileSync(path.join(pbsDir, "acto3_worlds.json"), "utf8");
  const data = JSON.parse(text);
  return data.mundos;
}

function loadActo23Characters() {
  const text = fs.readFileSync(path.join(pbsDir, "acto2_3_characters.json"), "utf8");
  const data = JSON.parse(text);
  return data.jugables;
}

function loadActo23Enemies() {
  const text = fs.readFileSync(path.join(pbsDir, "acto2_3_enemies.json"), "utf8");
  const data = JSON.parse(text);
  return data.jefes;
}

test("Acto II tiene 2 mundos: Muspelheim y Niflheim", () => {
  const worlds = loadActo2Worlds();
  expect(worlds.length).toBe(2);
  const nombres = worlds.map(w => w.id);
  expect(nombres).toContain("muspelheim");
  expect(nombres).toContain("niflheim");
});

test("Acto III tiene 2 mundos: Helheim y Yggdrasil", () => {
  const worlds = loadActo3Worlds();
  expect(worlds.length).toBe(2);
  const nombres = worlds.map(w => w.id);
  expect(nombres).toContain("helheim");
  expect(nombres).toContain("yggdrasil");
});

test("Cada mundo tiene nivel recomendado mayor que 12 (post-Acto I)", () => {
  const worlds = [...loadActo2Worlds(), ...loadActo3Worlds()];
  for (const w of worlds) {
    expect(w.nivelRecomendado).toBeGreaterThan(12);
  }
});

test("3 nuevos personajes jugables: Brandr, Hvitserk, Einar", () => {
  const chars = loadActo23Characters();
  expect(chars.length).toBe(3);
  const nombres = chars.map(c => c.id);
  expect(nombres).toContain("brandr");
  expect(nombres).toContain("hvitserk");
  expect(nombres).toContain("einar");
});

test("4 jefes de Acto II y III: Surtur, Dragón de Escarcha, Hela, Odín", () => {
  const enemies = loadActo23Enemies();
  const nombres = enemies.map(e => e.id);
  expect(nombres).toContain("surtur");
  expect(nombres).toContain("dragon_escarcha");
  expect(nombres).toContain("hela");
  expect(nombres).toContain("odin");
});

test("Odín tiene 3 fases de batalla", () => {
  const enemies = loadActo23Enemies();
  const odin = enemies.find(e => e.id === "odin");
  expect(odin).toBeDefined();
  expect(odin.fases).toBe(3);
  expect(odin.nivel).toBe(60);
});
