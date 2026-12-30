---
title: "Valholl_FurySystem — Plugin MZ"
tags:
  - valholl
  - plugin-mz
  - sistema
  - furia-nordica
sistema_estado: "MZ-ready"
tipo: "Core System"
archivo: "Valholl_FurySystem.js"
tests: 8
---

# ⚡ Valholl_FurySystem.js — Plugin RPG Maker MZ

> [!success] **ESTADO: COMPLETO Y MZ-READY** ✅
> 8 tests pasando • Implementado en `main` (PR #6)

## Especificaciones Técnicas
| Propiedad | Valor |
|-----------|-------|
| **Archivo** | `js/plugins/Valholl_FurySystem.js` |
| **Formato** | RPG Maker MZ (header `/*: @plugindesc */` + CommonJS) |
| **Export** | `module.exports = VH.FurySystem` |
| **Tests** | 8 pasando |

## API Pública
```javascript
VH.FurySystem.get(battler)           // → number (0-100)
VH.FurySystem.add(battler, n)        // → void
VH.FurySystem.consume(battler)       // → void
VH.FurySystem.ready(battler)         // → boolean
VH.FurySystem.isAtThreshold(battler) // → boolean
VH.FurySystem.triggerUltimate(battler) // → boolean
VH.FurySystem.applyGloryOrDeath(battler) // → {damageMultiplier, damageTakenMultiplier} | null
```

## Lógica de Juego
- **Carga base:** +15% recibir daño, +10% atacar
- **Riesgo:** ×2 bajo 50% HP, ×2 en furia 100%
- **Umbral 100%:** Definitiva disponible + **Gloria o Muerte**
- **Gloria o Muerte:** ×3 daño, +50% daño recibido (1 turno)

## Integración Motor (Solo en MZ)
- `Game_Battler.gainHp` → Carga por daño recibido (con multiplicador riesgo)
- `Game_Action.execute` → Carga al atacar
- `Game_Actor.onBattleStart` → Reset furia = 0
- `Game_Action.meetsSkillRequirements` → Notetag `<vhRequireFuria:100>`

## Compatibilidad
- ✅ Node.js / Jest (tests)
- ✅ RPG Maker MZ (prototipos condicionales)
- ✅ `window.VH` global para otros plugins

## Archivos Relacionados
- Test: `tests/valholl_fury_system.test.js`
- Test MVP: `tests/fury_system.test.js`, `tests/fury_threshold.test.js`, `tests/fury_glory_or_death.test.js`
- Integración: `tests/mvp_integration.test.js`

---

*Ver también: [[Valholl_GDD_Estado_Completo]], [[Valholl_Database.base]], [[Valholl_Mindmap.canvas]]*
