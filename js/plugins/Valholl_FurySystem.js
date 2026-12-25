/*:
 * @plugindesc [VH_FurySystem v1.0] Furia Nórdica: barra, carga por riesgo, umbral 100%.
 * @author Angel / Sora
 * @help
 * Requiere VH_Core (config en data/VH_FurySystem.json).
 *
 * MVP:
 *  - Cada battler guarda _vhFuria (0..100).
 *  - +15% al recibir daño, +10% al atacar.
 *  - Al 100%: skill definitiva habilitada.
 *  - API: VH.FurySystem.add(actor,n), .consume(actor), .get(actor), .ready(actor),
 *    .isAtThreshold(actor), .triggerUltimate(actor), .applyGloryOrDeath(actor).
 */

"use strict";

const VH = {};
VH.FurySystem = VH.FurySystem || {};

const MAX = 100;

VH.FurySystem.cfg = function () {
  return (VH.Core && VH.Core.cfg.VH_FurySystem) || {
    cargaDanioRecibido: 0.15,
    cargaAtaque: 0.10,
    umbralRiesgo: 0.50,
    multiplicadorRiesgo: 2.0,
  };
};

VH.FurySystem.get = function (battler) {
  return battler._vhFuria || 0;
};

VH.FurySystem.add = function (battler, n) {
  const before = VH.FurySystem.get(battler);
  battler._vhFuria = Math.max(0, Math.min(MAX, before + n));
  if (before < MAX && battler._vhFuria >= MAX) {
    VH.Core &&
      VH.Core.log("¡Furia máxima!", battler.name ? battler.name() : "?");
  }
};

VH.FurySystem.consume = function (battler) {
  battler._vhFuria = 0;
};

VH.FurySystem.ready = function (battler) {
  return VH.FurySystem.get(battler) >= MAX;
};

VH.FurySystem.isAtThreshold = function (battler) {
  return VH.FurySystem.get(battler) >= MAX;
};

VH.FurySystem.triggerUltimate = function (battler) {
  if (!VH.FurySystem.isAtThreshold(battler)) return false;
  battler._vhFuria = 0;
  return true;
};

VH.FurySystem.applyGloryOrDeath = function (battler) {
  if (!VH.FurySystem.isAtThreshold(battler)) return null;
  battler.gloryOrDeath = true;
  return {
    damageMultiplier: 3,
    damageTakenMultiplier: 1.5,
  };
};

// Extensiones de prototipo RPG Maker MZ — solo se ejecutan en el motor
if (typeof Game_Battler !== "undefined") {
  const _Game_Battler_gainHp = Game_Battler.prototype.gainHp;
  Game_Battler.prototype.gainHp = function (value) {
    _Game_Battler_gainHp.call(this, value);
    if (value < 0 && this.isAlive()) {
      const c = VH.FurySystem.cfg();
      const ratio = this.hp / this.mhp;
      const mult = ratio < c.umbralRiesgo ? c.multiplicadorRiesgo : 1;
      VH.FurySystem.add(this, c.cargaDanioRecibido * 100 * mult);
    }
  };

  const _Game_Action_execute = Game_Action.prototype.execute;
  Game_Action.prototype.execute = function (target, actionResult) {
    _Game_Action_execute.call(this, target, actionResult);
    const c = VH.FurySystem.cfg();
    if (this.isAttack() || this.isSkill()) {
      VH.FurySystem.add(this.subject(), c.cargaAtaque * 100);
    }
  };

  const _Game_Actor_onBattleStart =
    Game_Actor.prototype.onBattleStart || function () {};
  Game_Actor.prototype.onBattleStart = function () {
    _Game_Actor_onBattleStart.call(this);
    this._vhFuria = 0;
  };

  const _Game_Action_meetsSkillRequirements =
    Game_Action.prototype.meetsSkillRequirements;
  Game_Action.prototype.meetsSkillRequirements = function (subject) {
    if (!_Game_Action_meetsSkillRequirements.call(this, subject)) return false;
    const item = this.item();
    if (item && item.meta && item.meta.vhRequireFuria !== undefined) {
      return VH.FurySystem.get(subject) >= Number(item.meta.vhRequireFuria);
    }
    return true;
  };
}

VH.Core && VH.Core.log("VH_FurySystem v1.0 activo");

// Exponer en window para RPG Maker MZ
if (typeof window !== "undefined") {
  window.VH = VH;
}

// Export para Jest / Node.js (forzado)
module.exports = VH.FurySystem;
