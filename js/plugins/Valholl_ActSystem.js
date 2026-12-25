class ActSystem {
  constructor() {
    this.actos = {
      acto1: { nombre: "Acto I: El Llamado", mundos: ["midgard", "alfheim"], completado: false },
      acto2: { nombre: "Acto II: Los Reinos en Guerra", mundos: ["muspelheim", "niflheim"], completado: false },
      acto3: { nombre: "Acto III: El Ocaso de los Dioses", mundos: ["helheim", "yggdrasil"], completado: false }
    };
    this.actoActual = "acto1";
    this.actosDesbloqueados = new Set(["acto1"]);
  }

  getActos() {
    return this.actos;
  }

  getActo(id) {
    return this.actos[id] || null;
  }

  getActoActual() {
    return this.actos[this.actoActual] || null;
  }

  completarActo(id) {
    if (this.actos[id]) {
      this.actos[id].completado = true;
      // Desbloquear el siguiente acto
      const orden = ["acto1", "acto2", "acto3"];
      const idx = orden.indexOf(id);
      if (idx + 1 < orden.length) {
        this.actosDesbloqueados.add(orden[idx + 1]);
        this.actoActual = orden[idx + 1];
      }
      return true;
    }
    return false;
  }

  isActoCompletado(id) {
    return this.actos[id] && this.actos[id].completado;
  }

  isActoDesbloqueado(id) {
    return this.actosDesbloqueados.has(id);
  }

  puedeAccederAMundo(mundoId) {
    for (const [, acto] of Object.entries(this.actos)) {
      if (acto.mundos.includes(mundoId)) {
        return this.isActoDesbloqueado(acto.id === "acto1" ? "acto1" : this.actoActual) || this.isActoCompletado(acto.id);
      }
    }
    return false;
  }

  puedeAccederAJefeFinal(dlcId) {
    // Para acceder al jefe final (Odín), debe completarse Acto I y Acto II
    return this.isActoCompletado("acto1") && this.isActoCompletado("acto2");
  }
}

module.exports = ActSystem;
