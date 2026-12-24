const fs = require("fs");
const path = require("path");

const heroesDir = path.join(__dirname, "../data/heroes");

test("Eirik hero data has required fields", () => {
  const eirik = JSON.parse(fs.readFileSync(path.join(heroesDir, "eirik.json"), "utf8"));
  expect(eirik.id).toBe("eirik");
  expect(eirik.name).toBe("Eirik");
  expect(eirik.class).toBe("Berserker");
  expect(eirik.weapon).toBe("Hacha");
  expect(eirik.ultimate).toBe("Ragnarök Mode");
  expect(eirik.stats).toBeDefined();
  expect(eirik.stats.hp).toBeGreaterThan(0);
  expect(eirik.skills).toBeDefined();
});

test("Sigrid hero data has required fields", () => {
  const sigrid = JSON.parse(fs.readFileSync(path.join(heroesDir, "sigrid.json"), "utf8"));
  expect(sigrid.id).toBe("sigrid");
  expect(sigrid.name).toBe("Sigrid");
  expect(sigrid.class).toBe("Valquiria");
  expect(sigrid.weapon).toBe("Lanza");
  expect(sigrid.ultimate).toBe("Grito de Freya");
  expect(sigrid.stats).toBeDefined();
  expect(sigrid.skills).toBeDefined();
});

test("Fenja hero data has required fields", () => {
  const fenja = JSON.parse(fs.readFileSync(path.join(heroesDir, "fenja.json"), "utf8"));
  expect(fenja.id).toBe("fenja");
  expect(fenja.name).toBe("Fenja");
  expect(fenja.class).toBe("Loba de Fenrir");
  expect(fenja.weapon).toBe("Garras");
  expect(fenja.ultimate).toBe("Liberación de Gleipnir");
  expect(fenja.stats).toBeDefined();
  expect(fenja.skills).toBeDefined();
});

test("All heroes have stats with hp, mp, atk, def, agi", () => {
  const files = ["eirik.json", "sigrid.json", "fenja.json"];
  for (const file of files) {
    const hero = JSON.parse(fs.readFileSync(path.join(heroesDir, file), "utf8"));
    expect(hero.stats.hp).toBeGreaterThan(0);
    expect(hero.stats.mp).toBeGreaterThanOrEqual(0);
    expect(hero.stats.atk).toBeGreaterThan(0);
    expect(hero.stats.def).toBeGreaterThanOrEqual(0);
    expect(hero.stats.agi).toBeGreaterThan(0);
  }
});

test("All heroes have at least 2 skills", () => {
  const files = ["eirik.json", "sigrid.json", "fenja.json"];
  for (const file of files) {
    const hero = JSON.parse(fs.readFileSync(path.join(heroesDir, file), "utf8"));
    expect(hero.skills.length).toBeGreaterThanOrEqual(2);
  }
});
