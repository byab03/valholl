const fs = require("fs");
const path = require("path");

const mapsDir = path.join(__dirname, "../data/maps");

function loadDLCWorlds() {
  const text = fs.readFileSync(path.join(mapsDir, "dlc1_worlds.json"), "utf8");
  const data = JSON.parse(text);
  return data.mundos;
}

test("DLC1 tiene 5 mundos definidos", () => {
  const worlds = loadDLCWorlds();
  expect(worlds.length).toBe(5);
});

test("Cada mundo tiene id, nombre, descripción y nivel recomendado", () => {
  const worlds = loadDLCWorlds();
  for (const w of worlds) {
    expect(w.id).toBeDefined();
    expect(w.nombre).toBeDefined();
    expect(w.descripcion).toBeDefined();
    expect(w.nivelRecomendado).toBeDefined();
    expect(w.nivelRecomendado).toBeGreaterThan(12); // Post-Acto I (Draugr Rey es 12)
  }
});

test("Los 5 mundos son: Nidavellir, Svartalfheim, Vanaheim, Niðavellir, Valaskjálf", () => {
  const worlds = loadDLCWorlds();
  const nombres = worlds.map(w => w.id);
  expect(nombres).toContain("nidavellir");
  expect(nombres).toContain("svartalfheim");
  expect(nombres).toContain("vanaheim");
  expect(nombres).toContain("niðavellir"); // Niðavellir es diferente de Nidavellir
  expect(nombres).toContain("valaskjalf");
});
