const DialogueSystem = require("../js/plugins/Valholl_Dialogue");

test("dialogue system loads a dialogue tree with nodes", () => {
  const dialogue = new DialogueSystem();
  const tree = dialogue.loadTree("prologo");
  expect(tree).toBeDefined();
  expect(tree.nodes).toBeDefined();
  expect(Object.keys(tree.nodes).length).toBeGreaterThan(0);
  expect(tree.startNode).toBeDefined();
});

test("dialogue node has text, speaker, and options", () => {
  const dialogue = new DialogueSystem();
  const tree = dialogue.loadTree("prologo");
  const node = dialogue.getNode(tree, tree.startNode);
  expect(node.text).toBeDefined();
  expect(node.speaker).toBeDefined();
  expect(node.options).toBeDefined();
  expect(Array.isArray(node.options)).toBe(true);
});

test("dialogue options have text and target node", () => {
  const dialogue = new DialogueSystem();
  const tree = dialogue.loadTree("prologo");
  const node = dialogue.getNode(tree, tree.startNode);
  for (const opt of node.options) {
    expect(opt.text).toBeDefined();
    expect(opt.target).toBeDefined();
  }
});

test("dialogue can advance to next node via option", () => {
  const dialogue = new DialogueSystem();
  const tree = dialogue.loadTree("prologo");
  const startNode = dialogue.getNode(tree, tree.startNode);
  expect(startNode.options.length).toBeGreaterThan(0);
  const targetId = startNode.options[0].target;
  const nextNode = dialogue.getNode(tree, targetId);
  expect(nextNode).toBeDefined();
  expect(nextNode.text).toBeDefined();
});

test("dialogue tree has no circular references that break traversal", () => {
  const dialogue = new DialogueSystem();
  const tree = dialogue.loadTree("prologo");
  const visited = new Set();
  let current = tree.startNode;
  let steps = 0;
  while (current && steps < 100) {
    if (visited.has(current)) break;
    visited.add(current);
    const node = dialogue.getNode(tree, current);
    if (!node || node.options.length === 0) break;
    current = node.options[0].target;
    steps++;
  }
  expect(steps).toBeLessThan(100);
});
