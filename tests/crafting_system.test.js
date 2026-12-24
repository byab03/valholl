const CraftingSystem = require("../js/plugins/Valholl_Crafting");

test("crafting system has level 1 recipes", () => {
  const crafting = new CraftingSystem();
  const recipes = crafting.getRecipes(1);
  expect(recipes.length).toBeGreaterThanOrEqual(3);
});

test("pocion de curacion recipe requires materials and skat", () => {
  const crafting = new CraftingSystem();
  const recipe = crafting.getRecipe("pocion_curacion");
  expect(recipe).toBeDefined();
  expect(recipe.level).toBe(1);
  expect(recipe.cost.skat).toBeGreaterThan(0);
  expect(recipe.cost.materials).toBeDefined();
  expect(Object.keys(recipe.cost.materials).length).toBeGreaterThan(0);
});

test("crafting checks if player can afford recipe", () => {
  const crafting = new CraftingSystem();
  const player = { skat: 50, materials: { hierba: 2, mineral: 1 } };
  const recipe = crafting.getRecipe("pocion_curacion");
  expect(crafting.canCraft(player, recipe)).toBe(true);
});

test("crafting returns false if insufficient skat", () => {
  const crafting = new CraftingSystem();
  const player = { skat: 5, materials: { hierba: 2, mineral: 1 } };
  const recipe = crafting.getRecipe("pocion_curacion");
  expect(crafting.canCraft(player, recipe)).toBe(false);
});

test("crafting returns false if insufficient materials", () => {
  const crafting = new CraftingSystem();
  const player = { skat: 100, materials: { hierba: 0, mineral: 1 } };
  const recipe = crafting.getRecipe("pocion_curacion");
  expect(crafting.canCraft(player, recipe)).toBe(false);
});

test("crafting consumes materials and skat on success", () => {
  const crafting = new CraftingSystem();
  const player = { skat: 100, materials: { hierba: 2, mineral: 1 }, inventory: [] };
  const recipe = crafting.getRecipe("pocion_curacion");
  const result = crafting.craft(player, recipe);
  expect(result.success).toBe(true);
  expect(player.skat).toBeLessThan(100);
  expect(player.materials.hierba).toBeLessThan(2);
  expect(player.inventory).toContain("pocion_curacion");
});
