class CraftingSystem {
  constructor() {
    this.recipes = {
      pocion_curacion: {
        id: "pocion_curacion",
        nombre: "Poción de Curación",
        level: 1,
        tipo: "consumible",
        efecto: "cura 30 HP",
        cost: {
          skat: 25,
          materials: { hierba: 2, mineral: 1 }
        }
      },
      piedra_runa: {
        id: "piedra_runa",
        nombre: "Piedra de Runa",
        level: 1,
        tipo: "material",
        efecto: "componente para runas",
        cost: {
          skat: 15,
          materials: { mineral: 3 }
        }
      },
      amuleto_proteccion: {
        id: "amuleto_proteccion",
        nombre: "Amuleto de Protección",
        level: 1,
        tipo: "accesorio",
        efecto: "defensa +5",
        cost: {
          skat: 40,
          materials: { mineral: 2, hueso_draugr: 1 }
        }
      }
    };
    this.materials = ["hierba", "mineral", "hueso_draugr"];
  }

  getRecipes(level) {
    return Object.values(this.recipes).filter(r => r.level === level);
  }

  getRecipe(id) {
    return this.recipes[id] || null;
  }

  canCraft(player, recipe) {
    if (!player || !recipe) return false;
    if ((player.skat || 0) < recipe.cost.skat) return false;
    for (const [mat, qty] of Object.entries(recipe.cost.materials)) {
      if ((player.materials && player.materials[mat] || 0) < qty) return false;
    }
    return true;
  }

  craft(player, recipe) {
    if (!this.canCraft(player, recipe)) return { success: false };
    player.skat -= recipe.cost.skat;
    for (const [mat, qty] of Object.entries(recipe.cost.materials)) {
      player.materials[mat] -= qty;
    }
    player.inventory = player.inventory || [];
    player.inventory.push(recipe.id);
    return { success: true, item: recipe.id };
  }
}

module.exports = CraftingSystem;
