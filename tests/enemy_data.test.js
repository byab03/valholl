const fs = require("fs");
const path = require("path");

const enemiesDir = path.join(__dirname, "../data/enemies");

test("Draugr Rey enemy data has required fields", () => {
  const draugr = JSON.parse(
    fs.readFileSync(path.join(enemiesDir, "draugr_rey.json"), "utf8")
  );
  expect(draugr.id).toBe("draugr_rey");
  expect(draugr.name).toBe("Draugr Rey");
  expect(draugr.level).toBe(12);
  expect(draugr.stats).toBeDefined();
  expect(draugr.stats.hp).toBeGreaterThan(0);
  expect(draugr.abilities).toBeDefined();
  expect(draugr.abilities.length).toBeGreaterThanOrEqual(2);
});

test("Draugr Rey has fury-based behavior", () => {
  const draugr = JSON.parse(
    fs.readFileSync(path.join(enemiesDir, "draugr_rey.json"), "utf8")
  );
  expect(draugr.furyBehavior).toBeDefined();
  expect(draugr.furyBehavior.threshold).toBe(100);
  expect(draugr.furyBehavior.ultimate).toBeDefined();
});
