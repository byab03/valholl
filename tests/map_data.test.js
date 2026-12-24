const fs = require("fs");
const path = require("path");

const mapsDir = path.join(__dirname, "../data/maps");

test("Midgard map data has required fields", () => {
  const midgard = JSON.parse(fs.readFileSync(path.join(mapsDir, "midgard.json"), "utf8"));
  expect(midgard.id).toBe("midgard");
  expect(midgard.name).toBe("Midgard");
  expect(midgard.zones).toBeDefined();
  expect(midgard.zones.length).toBeGreaterThanOrEqual(2);
  expect(midgard.transitions).toBeDefined();
  expect(midgard.encounters).toBeDefined();
});

test("Midgard zones have id, name, and encounter rate", () => {
  const midgard = JSON.parse(fs.readFileSync(path.join(mapsDir, "midgard.json"), "utf8"));
  for (const zone of midgard.zones) {
    expect(zone.id).toBeDefined();
    expect(zone.name).toBeDefined();
    expect(zone.encounterRate).toBeGreaterThanOrEqual(0);
  }
});

test("Midgard transitions connect zones", () => {
  const midgard = JSON.parse(fs.readFileSync(path.join(mapsDir, "midgard.json"), "utf8"));
  expect(midgard.transitions.length).toBeGreaterThanOrEqual(1);
  for (const t of midgard.transitions) {
    expect(t.from).toBeDefined();
    expect(t.to).toBeDefined();
  }
});

test("Midgard has starting zone", () => {
  const midgard = JSON.parse(fs.readFileSync(path.join(mapsDir, "midgard.json"), "utf8"));
  expect(midgard.startZone).toBeDefined();
  const startZone = midgard.zones.find(z => z.id === midgard.startZone);
  expect(startZone).toBeDefined();
});
