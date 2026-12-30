const fs = require("fs");
const path = require("path");

const mapsDir = path.join(__dirname, "../Mundos/Alfheim/Data");

function loadAlfheimWorld() {
  const text = fs.readFileSync(path.join(mapsDir, "alfheim.json"), "utf8");
  return JSON.parse(text);
}

test("Alfheim mundo definido con estructura completa", () => {
  const world = loadAlfheimWorld();
  expect(world.id).toBe("alfheim");
  expect(world.name).toBe("Alfheim");
  expect(world.act).toBe("Acto I");
  expect(world.recommendedLevel).toBeGreaterThanOrEqual(20);
  expect(world.baseClimate).toBeDefined();
  expect(world.zones).toBeDefined();
  expect(world.zones.length).toBeGreaterThanOrEqual(4);
});

test("Alfheim tiene zonas narrativas requeridas", () => {
  const world = loadAlfheimWorld();
  const zoneIds = world.zones.map(z => z.id);
  expect(zoneIds).toContain("alfheim_ciudad");           // Safe zone ciudad élfica
  expect(zoneIds).toContain("praetorium_dryadalis");     // Dungeon puzles luz/runas
  expect(zoneIds).toContain("vidblainn");                // Santuario Yggdrasil
  expect(zoneIds).toContain("reina_ljosalfar_arena");    // Boss Final
});

test("Alfheim transiciones narrativas correctas", () => {
  const world = loadAlfheimWorld();
  const transitions = world.transitions.map(t => `${t.from}→${t.to}`);
  expect(transitions).toContain("alfheim_ciudad→praetorium_dryadalis");
  expect(transitions).toContain("praetorium_dryadalis→vidblainn");
  expect(transitions).toContain("vidblainn→reina_ljosalfar_arena");
});

test("Alfheim items clave definidos", () => {
  const world = loadAlfheimWorld();
  expect(world.keyItems).toContain("runas_luz");
  expect(world.keyItems).toContain("lluvia_estrellas_esencia");
  expect(world.keyItems).toContain("particulas_estrella");
  expect(world.keyItems).toContain("corona_ljosalfar");
});

test("Alfheim beats narrativos incluyen decisión moral", () => {
  const world = loadAlfheimWorld();
  expect(world.narrativeBeats).toContain("llegada_bifrost");
  expect(world.narrativeBeats).toContain("exploracion_ciudad_lluvia_estrellas");
  expect(world.narrativeBeats).toContain("dungeon_praetorium_puzles_luz");
  expect(world.narrativeBeats).toContain("boss_reina_ljosalfar_puzles_combate");
  expect(world.narrativeBeats).toContain("decision_moral_elfos_luz_oscuro");
});
