class DialogueSystem {
  constructor() {
    this.trees = {
      prologo: {
        id: "prologo",
        startNode: "n1",
        nodes: {
          n1: {
            id: "n1",
            speaker: "Einar",
            text: "Bienvenido a Valhöll, guerrero. La Furia Nórdica crece al recibir y causar daño.",
            options: [
              { text: "Entendido", target: "n2" },
              { text: "¿Cómo funciona?", target: "n3" }
            ]
          },
          n2: {
            id: "n2",
            speaker: "Einar",
            text: "Al llegar al 100%, podrás usar tu definitiva. Cuidado bajo el 50% de HP.",
            options: [
              { text: "Listo para combatir", target: null }
            ]
          },
          n3: {
            id: "n3",
            speaker: "Einar",
            text: "Recibe daño para cargar furia. Ataque +10%, daño recibido +15%. Doble carga si HP < 50%.",
            options: [
              { text: "Ahora lo entiendo", target: "n2" }
            ]
          }
        }
      }
    };
  }

  loadTree(id) {
    return this.trees[id] || null;
  }

  getNode(tree, nodeId) {
    if (!tree || !tree.nodes) return null;
    return tree.nodes[nodeId] || null;
  }
}

module.exports = DialogueSystem;
