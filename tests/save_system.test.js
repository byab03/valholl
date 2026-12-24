const SaveSystem = require("../js/plugins/Valholl_Save");

test("save system creates a save slot with player state", () => {
  const save = new SaveSystem();
  const player = {
    name: "Eirik",
    hp: 120,
    maxHp: 120,
    fury: 45,
    equippedRunes: ["E_FUEGO_1"],
    bondLevel: 1,
    inventory: ["pocion_curacion"],
    skat: 100,
    oro: 50,
    currentMap: "midgard_01"
  };
  const slot = save.createSave("slot1", player);
  expect(slot).toBeDefined();
  expect(slot.player.name).toBe("Eirik");
  expect(slot.player.fury).toBe(45);
  expect(slot.timestamp).toBeDefined();
});

test("save system saves and loads a slot", () => {
  const save = new SaveSystem();
  const player = {
    name: "Sigrid",
    hp: 100,
    maxHp: 100,
    fury: 0,
    equippedRunes: [],
    bondLevel: 0,
    inventory: [],
    skat: 0,
    oro: 0,
    currentMap: "midgard_01"
  };
  save.createSave("slot1", player);
  const loaded = save.loadSave("slot1");
  expect(loaded).toBeDefined();
  expect(loaded.player.name).toBe("Sigrid");
  expect(loaded.player.currentMap).toBe("midgard_01");
});

test("save system lists all save slots", () => {
  const save = new SaveSystem();
  save.createSave("slot1", { name: "Eirik", hp: 100, maxHp: 100, fury: 0, equippedRunes: [], bondLevel: 0, inventory: [], skat: 0, oro: 0, currentMap: "midgard_01" });
  save.createSave("slot2", { name: "Fenja", hp: 90, maxHp: 90, fury: 10, equippedRunes: [], bondLevel: 0, inventory: [], skat: 5, oro: 0, currentMap: "midgard_02" });
  const slots = save.listSaves();
  expect(slots.length).toBe(2);
  expect(slots[0].id).toBe("slot1");
  expect(slots[1].id).toBe("slot2");
});

test("save system returns null for nonexistent slot", () => {
  const save = new SaveSystem();
  expect(save.loadSave("nonexistent")).toBeNull();
});

test("save system persists fury, runes, and bond level", () => {
  const save = new SaveSystem();
  const player = {
    name: "Eirik",
    hp: 100,
    maxHp: 100,
    fury: 78,
    equippedRunes: ["E_FUEGO_1", "D_ESCUDO_1"],
    bondLevel: 3,
    inventory: ["piedra_runa"],
    skat: 200,
    oro: 75,
    currentMap: "midgard_02"
  };
  save.createSave("slot1", player);
  const loaded = save.loadSave("slot1");
  expect(loaded.player.fury).toBe(78);
  expect(loaded.player.equippedRunes).toEqual(["E_FUEGO_1", "D_ESCUDO_1"]);
  expect(loaded.player.bondLevel).toBe(3);
});
