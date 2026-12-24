class FuriaHUD {
  constructor() {
    this.maxFury = 100;
  }

  furyPct(actor) {
    return Math.max(0, Math.min(100, actor.fury || 0));
  }

  furyColor(actor) {
    const pct = this.furyPct(actor);
    if (pct >= 100) return "#d4a017"; // critical - gold
    if (pct >= 50) return "#e3b341"; // warning - amber
    return "#3fb950"; // normal - green
  }

  barText(actor) {
    return `${this.furyPct(actor)}/100`;
  }

  isVisible(actor) {
    return (actor.fury || 0) > 0;
  }
}

module.exports = FuriaHUD;

// --- Plugin RPG Maker MZ (solo se ejecuta en el motor) -----------------------
if (typeof Window_Base !== "undefined") {
  /*:
   * @target MZ
   * @plugindesc [VH_FuriaHUD v0.1] HUD de Furia Nórdica: muestra barra de furia del actor activo en combate.
   * @author Angel / Sora
   * @orderAfter VH_Furia
   *
   * @help
   * Requiere VH_Furia y VH_Core.
   *
   * Muestra una ventana en combate con la barra de Furia Nórdica del actor
   * cuyo turno está activo. La ventana solo se muestra cuando el actor tiene
   * furia > 0.
   *
   * Colores:
   *  - Verde: furia < 50%
   *  - Ámbar: furia 50-99%
   *  - Dorado: furia 100% (definitiva lista)
   *
   * Para agregar al proyecto:
   * 1. Copiar este archivo a js/plugins/
   * 2. En Plugin Manager: añadir VH_FuriaHUD después de VH_Furia
   * 3. Activar el plugin
   */

  (function () {
    "use strict";

    const VH = (window.VH = window.VH || {});
    VH.FuriaHUD = VH.FuriaHUD || new FuriaHUD();

    // --- Window_VH_Furia: ventana de furia en combate --------------------------
    function Window_VH_Furia() {
      this.initialize.apply(this, arguments);
    }

    Window_VH_Furia.prototype = Object.create(Window_Base.prototype);
    Window_VH_Furia.prototype.constructor = Window_VH_Furia;

    Window_VH_Furia.prototype.initialize = function () {
      const width = 240;
      const height = 96;
      const x = Graphics.boxWidth - width - 20;
      const y = 20;
      Window_Base.prototype.initialize.call(this, x, y, width, height);
      this._actor = null;
      this.refresh();
    };

    Window_VH_Furia.prototype.setActor = function (actor) {
      if (this._actor !== actor) {
        this._actor = actor;
        this.refresh();
      }
    };

    Window_VH_Furia.prototype.refresh = function () {
      this.contents.clear();
      if (!this._actor || !VH.FuriaHUD.isVisible(this._actor)) {
        this.opacity = 0;
        return;
      }
      this.opacity = 255;
      this.drawActorName(this._actor, 10, 10);
      this.drawFuryBar(this._actor);
    };

    Window_VH_Furia.prototype.drawFuryBar = function (actor) {
      const pct = VH.FuriaHUD.furyPct(actor);
      const color = VH.FuriaHUD.furyColor(actor);
      const text = VH.FuriaHUD.barText(actor);

      const x = 10;
      const y = 40;
      const width = 200;
      const height = 24;

      // Fondo de la barra
      this.drawRect(x, y, width, height, "rgba(0, 0, 0, 0.5)");
      // Barra de furia
      const fillWidth = Math.floor((width - 4) * (pct / 100));
      this.drawRect(x + 2, y + 2, fillWidth, height - 4, color);
      // Texto
      this.drawText(text, x, y - 24, width, "center");
    };

    Window_VH_Furia.prototype.update = function () {
      Window_Base.prototype.update.call(this);
      if (SceneManager._scene instanceof Scene_Battle) {
        const active = SceneManager._scene._activeBattler;
        if (active && active.isActor()) {
          this.setActor(active);
          this.visible = true;
        } else {
          this.visible = false;
        }
      } else {
        this.visible = false;
      }
    };

    // --- Integración en Scene_Battle ------------------------------------------
    const _Scene_Battle_createAllWindows =
      Scene_Battle.prototype.createAllWindows;
    Scene_Battle.prototype.createAllWindows = function () {
      _Scene_Battle_createAllWindows.call(this);
      this._vhFuriaWindow = new Window_VH_Furia();
      this.addWindow(this._vhFuriaWindow);
    };

    const _Scene_Battle_update = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function () {
      _Scene_Battle_update.call(this);
      if (this._vhFuriaWindow) {
        this._vhFuriaWindow.update();
      }
    };

    VH.Core && VH.Core.log("VH_FuriaHUD v0.1 activo");
  })();
}
