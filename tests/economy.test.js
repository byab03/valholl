const Economy = require("../js/plugins/Valholl_Economy");

test("economy starts with 0 oro and 0 skat", () => {
  const econ = new Economy();
  expect(econ.getOro()).toBe(0);
  expect(econ.getSkat()).toBe(0);
});

test("add oro increases oro only", () => {
  const econ = new Economy();
  econ.addOro(100);
  expect(econ.getOro()).toBe(100);
  expect(econ.getSkat()).toBe(0);
});

test("add skat increases skat only", () => {
  const econ = new Economy();
  econ.addSkat(50);
  expect(econ.getSkat()).toBe(50);
  expect(econ.getOro()).toBe(0);
});

test("oro and skat are not interchangeable", () => {
  const econ = new Economy();
  econ.addOro(1000);
  econ.addSkat(10);
  // Can't buy skat-priced item with oro
  expect(econ.canAffordSkatItem(100)).toBe(false);
  expect(econ.canAffordOroItem(100)).toBe(true);
  expect(econ.canAffordSkatItem(5)).toBe(true);
});

test("spend oro reduces oro only", () => {
  const econ = new Economy();
  econ.addOro(100);
  econ.addSkat(50);
  econ.spendOro(30);
  expect(econ.getOro()).toBe(70);
  expect(econ.getSkat()).toBe(50);
});

test("spend skat reduces skat only", () => {
  const econ = new Economy();
  econ.addOro(100);
  econ.addSkat(50);
  econ.spendSkat(20);
  expect(econ.getOro()).toBe(100);
  expect(econ.getSkat()).toBe(30);
});

test("cannot spend more than available", () => {
  const econ = new Economy();
  econ.addOro(10);
  expect(econ.spendOro(100)).toBe(false);
  expect(econ.getOro()).toBe(10);
});
