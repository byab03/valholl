const TutorialSystem = require("../js/plugins/Valholl_Tutorial");

test("tutorial system has steps for Acto I", () => {
  const tutorial = new TutorialSystem();
  const steps = tutorial.getSteps("acto_i");
  expect(steps).toBeDefined();
  expect(steps.length).toBeGreaterThanOrEqual(3);
});

test("tutorial step has id, text, and trigger condition", () => {
  const tutorial = new TutorialSystem();
  const steps = tutorial.getSteps("acto_i");
  for (const step of steps) {
    expect(step.id).toBeDefined();
    expect(step.text).toBeDefined();
    expect(step.trigger).toBeDefined();
  }
});

test("first tutorial step explains furia nórdica", () => {
  const tutorial = new TutorialSystem();
  const steps = tutorial.getSteps("acto_i");
  const first = steps[0];
  expect(first.text.toLowerCase()).toContain("furia");
});

test("tutorial tracks completed steps", () => {
  const tutorial = new TutorialSystem();
  tutorial.completeStep("acto_i", "step_1");
  expect(tutorial.isCompleted("acto_i", "step_1")).toBe(true);
  expect(tutorial.isCompleted("acto_i", "step_2")).toBe(false);
});

test("tutorial returns next pending step", () => {
  const tutorial = new TutorialSystem();
  const steps = tutorial.getSteps("acto_i");
  const first = tutorial.getNextStep("acto_i");
  expect(first.id).toBe(steps[0].id);
  tutorial.completeStep("acto_i", steps[0].id);
  const second = tutorial.getNextStep("acto_i");
  expect(second.id).toBe(steps[1].id);
});
