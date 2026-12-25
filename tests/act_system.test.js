const ActSystem = require("../js/plugins/Valholl_ActSystem");

test("ActSystem inicia con Acto I desbloqueado y Actos II y III bloqueados", () => {
  const system = new ActSystem();
  expect(system.isActoDesbloqueado("acto1")).toBe(true);
  expect(system.isActoDesbloqueado("acto2")).toBe(false);
  expect(system.isActoDesbloqueado("acto3")).toBe(false);
});

test("ActSystem permite completar Acto I y desbloquea Acto II", () => {
  const system = new ActSystem();
  system.completarActo("acto1");
  expect(system.isActoCompletado("acto1")).toBe(true);
  expect(system.isActoDesbloqueado("acto2")).toBe(true);
  expect(system.isActoDesbloqueado("acto3")).toBe(false);
});

test("ActSystem permite completar Acto II y desbloquea Acto III", () => {
  const system = new ActSystem();
  system.completarActo("acto1");
  system.completarActo("acto2");
  expect(system.isActoCompletado("acto2")).toBe(true);
  expect(system.isActoDesbloqueado("acto3")).toBe(true);
});

test("ActSystem permite acceder al jefe final solo tras completar Acto I y II", () => {
  const system = new ActSystem();
  expect(system.puedeAccederAJefeFinal("acto3")).toBe(false);
  system.completarActo("acto1");
  expect(system.puedeAccederAJefeFinal("acto3")).toBe(false);
  system.completarActo("acto2");
  expect(system.puedeAccederAJefeFinal("acto3")).toBe(true);
});
