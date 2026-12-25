const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadDLCEncounters() {
  const text = fs.readFileSync(path.join(pbsDir, "dlc1_encounters.json"), "utf8");
  const data = JSON.parse(text);
  return data.encuentros;
}

test("Encuentros DLC 1 definidos para los 5 mundos", () => {
  const encounters = loadDLCEncounters();
  const worlds = [...new Set(encounters.map(e => e.mundoId))];
  expect(worlds.length).toBe(5);
});

test("Cada encuentro tiene mundo, enemigo, nivel y tasa", () => {
  const encounters = loadDLCEncounters();
  for (const e of encounters) {
    expect(e.mundoId).toBeDefined();
    expect(e.enemigo).toBeDefined();
    expect(e.nivel).toBeDefined();
    expect(e.tasa).toBeDefined();
    expect(e.tasa).toBeGreaterThan(0);
    expect(e.tasa).toBeLessThanOrEqual(100);
  }
});

test("Los 5 mundos tienen encuentros: Nidavellir, Svartalfheim, Vanaheim, Niðavellir, Valaskjálf", () => {
  const encounters = loadDLCEncounters();
  const nombres = encounters.map(e => e.mundoId);
  expect(nombres).toContain("nidavellir");
  expect(nombres).toContain("svartalfheim");
  expect(nombres).toContain("vanaheim");
  expect(nombres).toContain("niðavellir");
  expect(nombres).toContain("valaskjalf");
});
