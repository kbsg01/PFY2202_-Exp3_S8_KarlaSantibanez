// Comandos propios para no repetir pasos en cada prueba.

// Abre una ruta de la app (HashRouter) y espera a que React monte la barra de navegación.
// La app se monta cuando el Service Worker de MSW está listo, así ninguna petición se escapa al mock.
Cypress.Commands.add('abrir', (ruta = '/') => {
  cy.visit(`/#${ruta}`);
  cy.findByRole('navigation', { name: 'Menú principal' }).should('be.visible');
});

// Cambia el escenario del backend simulado desde el panel «Simulador del servidor», como lo haría un usuario.
Cypress.Commands.add('elegirEscenario', (escenario) => {
  cy.findByRole('combobox', { name: 'Simulador del servidor (mock)' }).select(escenario);
});

// Tarjetas del catálogo (un enlace «Ver detalle de …» por entrenamiento).
Cypress.Commands.add('tarjetas', () => cy.findAllByRole('link', { name: /^Ver detalle de/ }));

// Navega con el teclado: presiona Tab hasta que el foco quede en el elemento con ese nombre accesible.
Cypress.Commands.add('tabularHasta', (nombre, maximo = 20) => {
  const intentar = (restantes) => {
    cy.press(Cypress.Keyboard.Keys.TAB);
    cy.focused().then(($el) => {
      const texto = ($el.attr('aria-label') || $el.text()).trim();
      if (texto === nombre) return;
      if (restantes <= 1) throw new Error(`No se llegó con Tab a «${nombre}»`);
      intentar(restantes - 1);
    });
  };
  intentar(maximo);
});
