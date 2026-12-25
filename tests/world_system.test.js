const WorldSystem = require("../js/plugins/Valholl_WorldSystem");

test("WorldSystem carga 5 mundos del DLC 1", () => {
  const system = new WorldSystem();
  const worlds = system.loadWorlds("dlc1");
  expect(worlds.length).toBe(5);
});

test("Cada mundo tiene id, nombre, descripción y nivel recomendado", () => {
  const system = new WorldSystem();
  const worlds = system.loadWorlds("dlc1");
  for (const w of worlds) {
    expect(w.id).toBeDefined();
    expect(w.nombre).toBeDefined();
    expect(w.descripcion).toBeDefined();
    expect(w.nivelRecomendado).toBeDefined();
  }
});

test("WorldSystem puede obtener un mundo por ID", () => {
  const system = new WorldSystem();
  system.loadWorlds("dlc1");
  const mundo = system.getWorld("nidavellir");
  expect(mundo).toBeDefined();
  expect(mundo.nombre).toBe("Nidavellir");
});

test("WorldSystem retorna null para mundo inexistente", () => {
  const system = new WorldSystem();
  system.loadWorlds("dlc1");
  const mundo = system.getWorld("no_existe");
  expect(mundo).toBeNull();
});

test("WorldSystem sabe si un mundo está desbloqueado", () => {
  const system = new WorldSystem();
  system.loadWorlds("dlc1");
  expect(system.isUnlocked("nidavellir")).toBe(false); // Bloqueado hasta completar Acto I
  system.unlockWorld("nidavellir");
  expect(system.isUnlocked("nidavellir")).toBe(true);
});
