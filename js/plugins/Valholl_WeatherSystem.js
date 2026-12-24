const WEATHER_CONFIG = {
  SOLEADO: { nombre: "Soleado", mods: {}, icono: 10 },
  LLUVIA: { nombre: "Lluvia", mods: { elemBonus: { agua: 0.2, fuego: -0.2 } }, icono: 11 },
  NIEVE: { nombre: "Nieve", mods: { agi: -0.2, elemBonus: { hielo: 0.2 } }, icono: 12 },
  TORMENTA: { nombre: "Tormenta", mods: { prec: -0.3, elemBonus: { rayo: 0.3 } }, icono: 13 },
  NIEBLA: { nombre: "Niebla", mods: { prec: -0.2, eva: 0.2 }, icono: 14 },
  CENIZAS: { nombre: "Cenizas", mods: { hpPerTurn: -0.02, elemBonus: { fuego: 0.3 } }, icono: 15 },
  AURORA: { nombre: "Aurora", mods: { agi: 0.2, mdf: 0.2 }, icono: 16 },
  TORMENTA_HIELO: { nombre: "Tormenta de Hielo", mods: { agi: -0.5, prec: -0.5 }, icono: 17 },
  FUEGO_CREPUSCULO: { nombre: "Fuego del Crepúsculo", mods: { hpPerTurn: -0.05, elemBonus: { fuego: 0.5 } }, icono: 18 }
};

class WeatherSystem {
  constructor() {
    this.activeWeather = null;
  }

  getWeatherTypes() {
    return Object.keys(WEATHER_CONFIG);
  }

  getWeatherName(weatherId) {
    return WEATHER_CONFIG[weatherId] ? WEATHER_CONFIG[weatherId].nombre : weatherId;
  }

  applyWeather(actor, weatherId) {
    const config = WEATHER_CONFIG[weatherId];
    if (!config) return;
    this.activeWeather = weatherId;
    actor.elemBonus = actor.elemBonus || {};
    actor.statMods = actor.statMods || {};
    const mods = config.mods || {};
    for (const [key, value] of Object.entries(mods)) {
      if (key === "elemBonus") {
        for (const [elem, bonus] of Object.entries(value)) {
          actor.elemBonus[elem] = bonus;
        }
      } else if (key === "hpPerTurn") {
        actor.hpPerTurn = value;
      } else {
        actor.statMods[key] = value;
      }
    }
  }

  getActiveWeather() {
    return this.activeWeather;
  }
}

module.exports = WeatherSystem;
