const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "../Mundos/Alfheim/Data");

function loadAlfheimCharacters() {
  const text = fs.readFileSync(path.join(dataDir, "acto1_alfheim_characters.json"), "utf8");
  return JSON.parse(text);
}

function loadAlfheimEnemies() {
  const text = fs.readFileSync(path.join(dataDir, "acto1_alfheim_enemies.json"), "utf8");
  return JSON.parse(text);
}

function loadAlfheimKeyItems() {
  const text = fs.readFileSync(path.join(dataDir, "acto1_alfheim_key_items.json"), "utf8");
  return JSON.parse(text);
}

test("Alfheim personajes: Freyr (NPC aliado), Andlang (guía), Elfos Luz", () => {
  const data = loadAlfheimCharacters();
  expect(data.npcs_aliados).toBeDefined();
  expect(data.npcs_aliados.length).toBeGreaterThanOrEqual(2);
  const freyr = data.npcs_aliados.find(n => n.id === "freyr");
  expect(freyr).toBeDefined();
  expect(freyr.rol).toBe("Dios Vanir / Aliado");
  const andlang = data.npcs_aliados.find(n => n.id === "andlang");
  expect(andlang).toBeDefined();
  expect(andlang.rol).toBe("Guía / Mensajero de los Cielos");
});

test("Alfheim enemigos comunes: Elfo Luz Guardián, Runa Viva Luz, Espectro Dryadalis", () => {
  const data = loadAlfheimEnemies();
  expect(data.enemigos_comunes).toBeDefined();
  expect(data.enemigos_comunes.length).toBeGreaterThanOrEqual(3);
  const ids = data.enemigos_comunes.map(e => e.id);
  expect(ids).toContain("elfo_luz_guardian");
  expect(ids).toContain("runa_viva_luz");
  expect(ids).toContain("espectro_dryadalis");
});

test("Alfheim boss final: Reina Ljósálfar (Nv.20, puzles luz en combate)", () => {
  const data = loadAlfheimEnemies();
  expect(data.jefe_final).toBeDefined();
  const reina = data.jefe_final;
  expect(reina.id).toBe("reina_ljosalfar");
  expect(reina.nombre).toBe("Reina Ljósálfar");
  expect(reina.nivel).toBe(20);
  expect(reina.mecanica_unica.toLowerCase()).toContain("puzles");
  expect(reina.mecanica_unica.toLowerCase()).toContain("luz");
  expect(reina.fases).toBeGreaterThanOrEqual(2);
});

test("Alfheim items clave: Runas Luz, Lluvia Estrellas Esencia, Partículas Estrella, Corona Ljósálfar", () => {
  const data = loadAlfheimKeyItems();
  expect(data.items).toBeDefined();
  const ids = data.items.map(i => i.id);
  expect(ids).toContain("runas_luz");
  expect(ids).toContain("lluvia_estrellas_esencia");
  expect(ids).toContain("particulas_estrella");
  expect(ids).toContain("corona_ljosalfar");
});

test("Alfheim encuentros definidos para las 4 zonas", () => {
  const fs = require("fs");
  const path = require("path");
  const dataDir = path.join(__dirname, "../Mundos/Alfheim/Data");
  const text = fs.readFileSync(path.join(dataDir, "acto1_alfheim_encounters.json"), "utf8");
  const data = JSON.parse(text);
  expect(data.encuentros).toBeDefined();
  const zonas = [...new Set(data.encuentros.map(e => e.zona))];
  expect(zonas).toContain("alfheim_ciudad");
  expect(zonas).toContain("praetorium_dryadalis");
  expect(zonas).toContain("vidblainn");
  expect(zonas).toContain("reina_ljosalfar_arena");
});
