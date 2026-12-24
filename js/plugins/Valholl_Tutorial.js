class TutorialSystem {
  constructor() {
    this.tutorials = {
      acto_i: [
        {
          id: "step_1",
          text: "La Furia Nórdica se carga al recibir y causar daño. Al 100% desbloqueas tu definitiva.",
          trigger: "primer_combate"
        },
        {
          id: "step_2",
          text: "Bajo el 50% de HP, la furia se carga al doble. Usa Gloria o Muerte con cuidado.",
          trigger: "hp_bajo_50"
        },
        {
          id: "step_3",
          text: "Las runas otorgan bonificaciones. Equipa hasta 4 en el menú de equipamiento.",
          trigger: "primera_runa"
        }
      ]
    };
    this.completed = {};
  }

  getSteps(tutorialId) {
    return this.tutorials[tutorialId] || [];
  }

  completeStep(tutorialId, stepId) {
    if (!this.completed[tutorialId]) this.completed[tutorialId] = new Set();
    this.completed[tutorialId].add(stepId);
  }

  isCompleted(tutorialId, stepId) {
    return this.completed[tutorialId] && this.completed[tutorialId].has(stepId);
  }

  getNextStep(tutorialId) {
    const steps = this.getSteps(tutorialId);
    for (const step of steps) {
      if (!this.isCompleted(tutorialId, step.id)) return step;
    }
    return null;
  }
}

module.exports = TutorialSystem;
