const WeatherSystem = require("../js/plugins/Valholl_WeatherSystem");

test("apply weather applies elemental bonuses and stat mods", () => {
  const system = new WeatherSystem();
  const actor = { name: "Eirik", elemBonus: {}, statMods: {} };
  system.applyWeather(actor, "LLUVIA");
  expect(actor.elemBonus.agua).toBe(0.2);
  expect(actor.elemBonus.fuego).toBe(-0.2);
});

test("weather system knows all 9 weather types from config", () => {
  const system = new WeatherSystem();
  const types = system.getWeatherTypes();
  expect(types).toContain("SOLEADO");
  expect(types).toContain("LLUVIA");
  expect(types).toContain("NIEVE");
  expect(types).toContain("TORMENTA");
  expect(types).toContain("NIEBLA");
  expect(types).toContain("CENIZAS");
  expect(types).toContain("AURORA");
  expect(types).toContain("TORMENTA_HIELO");
  expect(types).toContain("FUEGO_CREPUSCULO");
});

test("soleado has no modifiers", () => {
  const system = new WeatherSystem();
  const actor = { name: "Eirik", elemBonus: {}, statMods: {} };
  system.applyWeather(actor, "SOLEADO");
  expect(Object.keys(actor.elemBonus).length).toBe(0);
  expect(Object.keys(actor.statMods).length).toBe(0);
});

test("niebla reduces precision and increases evasion", () => {
  const system = new WeatherSystem();
  const actor = { name: "Eirik", elemBonus: {}, statMods: {} };
  system.applyWeather(actor, "NIEBLA");
  expect(actor.statMods.prec).toBe(-0.2);
  expect(actor.statMods.eva).toBe(0.2);
});

test("cenizas applies hp drain per turn and fire bonus", () => {
  const system = new WeatherSystem();
  const actor = { name: "Eirik", elemBonus: {}, statMods: {}, hpPerTurn: 0 };
  system.applyWeather(actor, "CENIZAS");
  expect(actor.elemBonus.fuego).toBe(0.3);
  expect(actor.hpPerTurn).toBe(-0.02);
});

test("getWeatherName returns display name", () => {
  const system = new WeatherSystem();
  expect(system.getWeatherName("LLUVIA")).toBe("Lluvia");
  expect(system.getWeatherName("NIEVE")).toBe("Nieve");
});
