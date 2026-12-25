const EnemySystem = require("../js/plugins/Valholl_EnemySystem");

test("EnemySystem carga 5 jefes ocultos + 1 jefe final del DLC 1", () => {
  const system = new EnemySystem();
  const bosses = system.loadEnemies("dlc1");
  expect(bosses.length).toBe(6);
});

test("Cada jefe oculto tiene id, nombre, mundo, requisito, mecánica única, recompensa y stats", () => {
  const system = new EnemySystem();
  const bosses = system.loadEnemies("dlc1");
  const ocultos = bosses.filter(b => b.tipo === "jefe_oculto");
  for (const b of ocultos) {
    expect(b.id).toBeDefined();
    expect(b.nombre).toBeDefined();
    expect(b.mundo).toBeDefined();
    expect(b.requisito).toBeDefined();
    expect(b.mecanica_unica).toBeDefined();
    expect(b.recompensa).toBeDefined();
    expect(b.stats).toBeDefined();
    expect(b.stats.hp).toBeGreaterThan(0);
  }
});

test("Jefe final Vigía de Odín tiene tipo jefe_final y stats", () => {
  const system = new EnemySystem();
  const bosses = system.loadEnemies("dlc1");
  const vigia = bosses.find(b => b.id === "vigia_de_odin");
  expect(vigia).toBeDefined();
  expect(vigia.tipo).toBe("jefe_final");
  expect(vigia.stats.hp).toBeGreaterThan(0);
  expect(vigia.fases).toBeDefined();
});

test("Los 5 jefes ocultos son: Forjador de Sombras, Rey de Elfos Olvidado, Diosa de la Niebla, Herrero de Pesadillas, Vigía de Hel", () => {
  const system = new EnemySystem();
  const bosses = system.loadEnemies("dlc1");
  const nombres = bosses.filter(b => b.tipo === "jefe_oculto").map(b => b.id);
  expect(nombres).toContain("forjador_de_sombras");
  expect(nombres).toContain("rey_de_elfos_olvidado");
  expect(nombres).toContain("diosa_de_la_niebla");
  expect(nombres).toContain("herrero_de_pesadillas");
  expect(nombres).toContain("vigia_de_hel");
});
