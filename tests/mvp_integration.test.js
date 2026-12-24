const FurySystem = require("../js/plugins/Valholl_FurySystem");
const CombatSystem = require("../js/plugins/Valholl_CombatSystem");
const RuneSystem = require("../js/plugins/Valholl_RuneSystem");
const BondSystem = require("../js/plugins/Valholl_BondSystem");
const WeatherSystem = require("../js/plugins/Valholl_WeatherSystem");
const Economy = require("../js/plugins/Valholl_Economy");

test("all MVP plugins load without errors", () => {
  expect(FurySystem).toBeDefined();
  expect(CombatSystem).toBeDefined();
  expect(RuneSystem).toBeDefined();
  expect(BondSystem).toBeDefined();
  expect(WeatherSystem).toBeDefined();
  expect(Economy).toBeDefined();
});

test("integrated hero can use fury, runes, bond, and economy together", () => {
  const fury = new FurySystem();
  const combat = new CombatSystem();
  const runes = new RuneSystem();
  const bonds = new BondSystem();
  const weather = new WeatherSystem();
  const economy = new Economy();

  // Create hero
  const eirik = {
    name: "Eirik",
    hp: 120,
    maxHp: 120,
    fury: 0,
    stats: { pAtk: 10, agi: 8, pDef: 5 },
    equippedRunes: [],
    bond: { id: "FENRIR", nivel: 1, transformUses: 0, transformMaxUses: 1 }
  };

  // Fury: take damage → fury increases
  fury.addFury(eirik, "damage", 20);
  expect(eirik.fury).toBe(15);

  // Combat: add to initiative
  combat.addCombatant(eirik);
  expect(combat.getCombatants()).toHaveLength(1);

  // Runes: equip fire rune
  runes.equipRune(eirik, { id: "E_FUEGO_1", nombre: "Rún de Fuego", tipo: "ofensiva", elemento: "fuego", efecto: { stat: "pAtk", mod: 0.08 }, sinergia: ["HIELO"] }, 0);
  expect(eirik.stats.pAtk).toBeCloseTo(10.8);

  // Bond: apply Fenrir passive
  bonds.applyPassive(eirik);
  expect(eirik.stats.pAtkVsBestia).toBe(0.2);

  // Weather: apply rain
  weather.applyWeather(eirik, "LLUVIA");
  expect(eirik.elemBonus.agua).toBe(0.2);
  expect(eirik.elemBonus.fuego).toBe(-0.2);

  // Economy: add oro and skat
  economy.addOro(100);
  economy.addSkat(50);
  expect(economy.getOro()).toBe(100);
  expect(economy.getSkat()).toBe(50);

  // Fury at 100 → trigger ultimate
  eirik.fury = 100;
  expect(fury.isAtThreshold(eirik)).toBe(true);
  expect(fury.triggerUltimate(eirik)).toBe(true);
  expect(eirik.fury).toBe(0);
});

test("gloria o muerte only works at 100% fury", () => {
  const fury = new FurySystem();
  const eirik = { fury: 99 };
  expect(fury.applyGloryOrDeath(eirik)).toBeNull();
  eirik.fury = 100;
  const result = fury.applyGloryOrDeath(eirik);
  expect(result.damageMultiplier).toBe(3);
  expect(result.damageTakenMultiplier).toBe(1.5);
});

test("economy oro and skat are independent", () => {
  const economy = new Economy();
  economy.addOro(500);
  economy.addSkat(10);
  expect(economy.canAffordOroItem(400)).toBe(true);
  expect(economy.canAffordSkatItem(20)).toBe(false);
});
