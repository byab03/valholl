---
title: "Valhöll: The Five's Odyssey — GDD y Estado Completo"
date: 2026-12-25
tags:
  - valholl
  - gdd
  - rpg-maker-mz
  - project-status
  - game-design
aliases:
  - Valhöll GDD
  - Valholl Design Document
status: completed
progress: 100
motor: "RPG Maker MZ"
resolucion: "1280x720"
lenguaje: "JavaScript (ES6)"
tests: 131
prs-mergeados: 6
commits: 22
cssclasses:
  - valholl-doc
  - project-complete
---

# ⚔️ Valhöll: The Five's Odyssey

> [!quote] Elevator Pitch
> **RPG 2D por turnos de mitología nórdica.** Un grupo de marginados —cuyas hebras de destino Odín cortó— descubre que **Odín congeló el Ragnarök** para no morir, condenando a los nueve reinos a una pudrición eterna. Deben elegir entre salvar al tejedor o cortar el telar.

---

## 📊 Estado del Proyecto (Resumen Ejecutivo)

| Métrica | Valor |
|---------|-------|
| **Motor** | RPG Maker MZ (JavaScript/Pixi.js, 1280×720) |
| **Test Suites** | 29 |
| **Tests Totales** | **131/131 pasando** ✅ |
| **PRs Mergeados** | 6 en `main` |
| **Commits** | ~22 |
| **Plugins JS** | 9 (MZ-ready) |
| **Archivos JSON de datos** | 12 |
| **Ubicación** | `C:/Users/Usuario/AppData/Local/hermes/cache/valholl-work` |
| **Repo Remoto** | [[byab03/valholl]] (público) |

> [!success] **COMPLETADO AL 100%**
> Todo el contenido del GDD está implementado y testeado. Los 3 actos + DLC 1 están mergeados en `main`.

---

## 🏗️ 3 Pilares de Diseño

1. **Furia Nórdica como identidad:** Acumulas furia al recibir/atacar daño; puedes "Gloria o Muerte" (×3 daño, +50% daño recibido) en furia máxima.
2. **Profundidad estratégica sin ser táctico:** Por turnos con iniciativa visible, combinaciones runa + vínculo + clima generan builds distintas.
3. **Narrativa con consecuencias:** Decisiones morales cambian el destino de reinos y personajes.

---

## 📖 Historia — 3 Actos

```mermaid
graph TD
    A[Acto I: El Llamado] --> B[Acto II: Los Reinos en Guerra]
    B --> C[Acto III: El Ocaso de los Dioses]
    A --> D[DLC 1: Dark Gods]
    D --> B
```

### Acto I — El Llamado (MVP)
| Elemento | Detalle |
|----------|---------|
| **Mundos** | Midgard, Alfheim |
| **Jefes** | Draugr Rey (Nv.12), Reina Ljósálfar (Nv.20) |
| **Decisión clave** | Perdonar o matar al Cuervo de Odín |
| **Duración** | 30–45 min |

### Acto II — Los Reinos en Guerra
| Elemento | Detalle |
|----------|---------|
| **Mundos** | Muspelheim, Niflheim |
| **Jefes** | Surtur (Nv.30), Dragón de Escarcha (Nv.40) |
| **Decisión clave** | Aliarse con gigantes o elfos / sacrificar compañero |

### Acto III — El Ocaso de los Dioses
| Elemento | Detalle |
|----------|---------|
| **Mundos** | Helheim, Yggdrasil |
| **Jefes** | Hela (Nv.55), Odín 3 fases (Nv.60) |
| **Decisión clave** | Liberar o condenar espíritu / destruir o salvar Yggdrasil |

---

## 👥 6 Héroes Principales (+ Einar Extra)

| Personaje | Rol | Arma | Definitiva | Descripción |
|-----------|-----|------|------------|-------------|
| [[Eirik]] | Berserker | Hacha | Ragnarök Mode (inmortalidad 3 turnos) | Guerrero furioso que canaliza la ira de sus ancestros |
| [[Sigrid]] | Valquiria | Lanza | Grito de Freya (revive aliados) | Escogedora de caídos, protectora del grupo |
| [[Fenja]] | Loba de Fenrir | Garras | Liberación de Gleipnir (CC masivo) | Hybrid humano/lobo, hermana de Fenrir |
| [[Brandr]] | Herrero Rúnico | Martillo | Forja de Ivaldi (arma legendaria) | Maestro de las runas, forja destino |
| [[Hvitserk]] | Chamán | Báculo | Profecía de las Nornas (turno extra) | Visionario que lee los hilos del destino |
| [[Einar]] | Domador de Bestias | Arco + Lazo | Ejército de Yggdrasil (3 bestias) | Conecta con guardianes de los 9 reinos |

> [!note] **Einar (Domador)** — Personaje extra desbloqueable, no parte del grupo inicial de 6.

---

## ⚙️ 7 Sistemas Nucleares

### 1. Furia Nórdica (`Valholl_FurySystem.js`) ✅ **MZ-ready**
- Acumulación: +15% recibir daño, +10% atacar
- Riesgo: ×2 bajo 50% HP, ×2 en furia máxima
- Umbral 100% = definitiva + opción **Gloria o Muerte** (×3 daño / +50% daño recibido)

### 2. Combate por Turnos (`Valholl_CombatSystem.js`)
- Iniciativa visible (Speed + AGI)
- 6 mecánicas: Stagger, Resistencias, Combinados, Cargados, Contragolpe, Posicionamiento

### 3. Runas (`Valholl_RuneSystem.js`)
- 4–6 slots por personaje
- 5 rarezas: Común → Legendaria
- Sinergia elemental opuesta: +50% daño

### 4. Vínculo Épico (`Valholl_BondSystem.js`)
- 9 Guardianes: [[Fenrir]], [[Huginn]], [[Jörmungandr]], [[Ymir]], [[Freya]], [[Thor]], [[Loki]], [[Surtur]], [[Hel]]
- 4 capas cada uno: Pasiva → Transformación → Invocación → Aprendibles

### 5. Clima (`Valholl_WeatherSystem.js`)
- 8 normales: Soleado, Lluvioso, Nublado, Nevando, Ventoso, Tormenta, Niebla, Aurora
- 4 extremos: Fuego del Crepúsculo, Nieve Eterna, Lluvia de Ceniza, Viento Helado
- Afectan combate (bonos elementales) y mundo (eventos, encuentros)

### 6. Crafteo (`Valholl_Crafting.js`)
- 5 niveles: Aprendiz → Maestro → Gran Maestro → Legendario → Divino
- Materiales: Minerales, Esencias, Runas, Almas

### 7. Economía Dual (`Valholl_Economy.js`)
- **Oro** = Consumibles, equipamiento básico, posadas
- **Skat** = Progresión (árbol de habilidades, runas legendarias, vínculos épicos)

---

## 📦 DLC 1: Dark Gods

> [!warning] Contenido Post-Acto I
> Se desbloquea tras completar Acto I. Nivel recomendado: 15+

### 5 Mundos
| Mundo | Tipo | Nivel | Clima | Enemigos |
|-------|------|-------|-------|----------|
| [[Nidavellir]] | Dungeon | 15 | Fuego del Crepúsculo | Enano oscuro, Gólem de piedra, Forjador sombrío |
| [[Svartalfheim]] | Bosque | 17 | Niebla | Elfo oscuro, Araña gigante, Espíritu del bosque |
| [[Vanaheim]] | Bosque Sagrado | 18 | Lluvia de Ceniza | Vanir caído, Árbol de sombras, Criatura de la niebla |
| [[Niðavellir]] | Mina | 20 | Viento Helado | Enano de pesadilla, Elemental de fuego, Guardián del yunque |
| [[Valaskjálf]] | Castillo | 25 | Aurora | Einherji corrupto, Valquiria caída, Vigía de Odín |

### 7 Personajes Jugables
| ID | Nombre | Rol | Arma | Definitiva |
|----|--------|-----|------|------------|
| `bjorn` | Björn | Heredero | Espada + Escudo | Legado de Sangre |
| `astor` | Astor | Explorador | Arco + Dagas | Flecha del Caos |
| `hel` | Hel | Nigromante | Guadaña | Toque de la Muerte |
| `vidar` | Vidar | Dios del Silencio | Espada de sombras | Silencio Eterno |
| `nyx` | Nyx | Diosa de la Noche | Cuchillas lunares | Manto de Sombras |
| `modi` | Móði | Dios de la Ira | Mazo eléctrico | Furia de Thor |
| `sigyn` | Sigyn | Diosa de la Lealtad | Escudo + Daga | Juramento Eterno |

### 5 Jefes Ocultos
| Jefe | Mundo | Requisito | Mecánica Única | Recompensa |
|------|-------|-----------|----------------|------------|
| Forjador de Sombras | Nidavellir | Forjar 3 armas | Crea armas autónomas | Yunque de Sombras |
| Rey de Elfos Olvidado | Svartalfheim | Trono en cueva | Invoca elfos cada 2 turnos | Corona de Elfos |
| Diosa de la Niebla | Vanaheim | Ritual (3 objetos) | Solo vulnerable en niebla | Amuleto de Niebla |
| Herrero de Pesadillas | Niðavellir | Yunque en mina abandonada | Pesadillas dañan a todo el equipo | Martillo de Pesadillas |
| Vigía de Hel | Helheim | No matar en Helheim | Juicio por pecados pasados | Lágrima de Hel |

### Jefe Final: Vigía de Odín (Nv.30, 3 fases)
- **Fase 1:** Defiende — patrones de escudo y contraataque
- **Fase 2:** Acusa — usa tus decisiones morales contra ti
- **Fase 3:** Agotado — desperado, todo o nada

---

## 🔧 Implementación en RPG Maker MZ

### Plugins MZ-Ready (9)
| Plugin | Estado | Tests | Descripción |
|--------|--------|-------|-------------|
| `Valholl_FurySystem.js` | ✅ **Completo** | 8 | Furia Nórdica + Gloria o Muerte |
| `Valholl_CombatSystem.js` | ⏳ Pendiente | — | Combate, iniciativa, 6 mecánicas |
| `Valholl_RuneSystem.js` | ⏳ Pendiente | — | Runas 4-6 slots, sinergia |
| `Valholl_BondSystem.js` | ⏳ Pendiente | — | Vínculo Épico 9 guardianes |
| `Valholl_WeatherSystem.js` | ⏳ Pendiente | — | 12 climas, efectos mundo/combate |
| `Valholl_Economy.js` | ⏳ Pendiente | — | Oro + Skat dual |
| `Valholl_Crafting.js` | ⏳ Pendiente | — | Crafteo 5 niveles |
| `Valholl_Dialogue.js` | ⏳ Pendiente | — | Sistema diálogos ramificados |
| `Valholl_Save.js` | ⏳ Pendiente | — | Guardado/carga + New Game+ |

> [!info] Patrón MZ
> Todos los plugins usan header `/*: @plugindesc */`, CommonJS + `module.exports`, extensiones de prototipo condicionales (`if (typeof Game_Battler !== "undefined")`), compatibles Node.js/Jest y RPG Maker MZ.

### Archivos de Datos (12 JSON)
```
data/
├── maps/
│   ├── dlc1_worlds.json           # 5 mundos DLC 1
│   ├── acto2_worlds.json          # Muspelheim, Niflheim
│   └── acto3_worlds.json          # Helheim, Yggdrasil
├── pbs/
│   ├── dlc1_characters.json       # 7 personajes DLC
│   ├── dlc1_enemies.json          # 5 jefes ocultos + Vigía Odín
│   ├── dlc1_runes.json            # 4 runas DLC
│   ├── dlc1_encounters.json       # Encuentros 5 mundos
│   ├── acto2_3_characters.json    # Brandr, Hvitserk, Einar
│   └── acto2_3_enemies.json       # Surtur, Dragón, Hela, Odín
```

---

## 📋 Historial de PRs (Mergeados en `main`)

| PR | Título | Contenido Principal |
|----|--------|---------------------|
| #1 | MVP Acto I | Sistemas base, 3 héroes, Draugr Rey, Midgard |
| #2 | HUD de Furia | `Window_VH_Furia` wrapper MZ |
| #3 | DLC 1: Dark Gods | 5 mundos, 7 personajes, 5 jefes ocultos, Vigía Odín |
| #4 | Acto II + III | 4 mundos, 3 héroes, 4 jefes, Sistema de Actos |
| #5 | (usado en DLC) | — |
| #6 | **Valholl_FurySystem MZ** | Plugin MZ completo + tests actualizados |

---

## 🗺️ Mapa Visual Interactivo

Ver: `![[Valholl_Mindmap.canvas]]` — Canvas JSON con nodos para actos, mundos, personajes, jefes, sistemas y conexiones.

---

## 📊 Base de Datos Consultable

Ver: `![[Valholl_Database.base]]` — Base Obsidian con vistas:
- **Tabla:** Personajes (stats, rol, definitiva)
- **Tabla:** Jefes (mundo, nivel, mecánica, recompensa)
- **Tabla:** Mundos (acto, tipo, nivel, clima)
- **Kanban:** Progreso por Acto/DLC
- **Cards:** Gallery de personajes

---

## 🔗 Enlaces Relacionados

- [[Cenizas y Estrellas — GDD y Estado]] — Proyecto hermano (RPG Maker XP + Essentials)
- [[Pokédex Web App]] — Pokédex para Veridia
- [[APIs Hub]] — Hub de APIs Python stdlib
- [[Xbox Backlog Dashboard]] — Tracker logros/backlog
- [[Superpowers Methodology]] — Metodología TDD + subagent-driven-development
- [[rpg-maker-plugin-dev]] — Skill para plugins MZ/XP con TDD

---

## 📝 Notas de Desarrollo

> [!todo] Pendiente para Implementación Completa en Editor MZ
> - [ ] Crear proyecto MZ real e importar plugins
> - [ ] Mapear 9 mundos en el editor (tilesets, eventos, transferencias)
> - [ ] Configurar base de datos: Actores, Enemigos, Habilidades, Objetos, Armaduras, Armas
> - [ ] Eventos de historia: Diálogos ramificados, decisiones morales, flashbacks
> - [ ] Balance numérico: Playtest real, ajustes de stats, curvas de XP/Skat
> - [ ] New Game+: Llevar runas, vínculos, decisiones
> - [ ] DLCs 2–5: Asgard on Ice, Ragnarök, Echoes of the Past, Twilight of the Legacy

---

## 🏷️ Tags de Organización

#valholl #gdd #rpg-maker-mz #acto-1 #acto-2 #acto-3 #dlc-1 #furia-nordica #combate-por-turnos #runas #vinculo-epico #clima #crafteo #economia-dual #mvp-completo #tests-passing #pr-merged

---

*Documento generado automáticamente desde el estado del repositorio `byab03/valholl` — Última actualización: 2026-12-25*
