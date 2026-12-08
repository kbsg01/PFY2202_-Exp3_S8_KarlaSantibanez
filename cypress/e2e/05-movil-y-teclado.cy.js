// Flujo 5 · Pantalla pequeña y teclado: menú hamburguesa en móvil y recorrido solo con el teclado.
describe('Navegación en móvil', () => {
  it('abre el menú, elige «Mi plan» y el menú se cierra; Escape también lo cierra', () => {
    cy.viewport('iphone-x');
    cy.abrir('/');
    cy.findByRole('link', { name: 'Mi plan' }).should('not.exist'); // Los enlaces de escritorio están ocultos
    cy.findByRole('button', { name: 'Abrir menú' }).should('have.attr', 'aria-expanded', 'false').click();
    cy.get('#menu-movil').should('be.visible');
    cy.screenshot('05-movil-menu');

    cy.get('#menu-movil').findByRole('link', { name: 'Mi plan' }).click();
    cy.location('hash').should('eq', '#/mi-plan');
    cy.findByRole('heading', { name: 'Tu plan está vacío' }).should('be.visible');
    cy.get('#menu-movil').should('not.exist');

    cy.findByRole('button', { name: 'Abrir menú' }).click();
    cy.press(Cypress.Keyboard.Keys.ESC);
    cy.get('#menu-movil').should('not.exist');
    cy.focused().should('have.attr', 'aria-controls', 'menu-movil');
  });
});

describe('Navegación con teclado', () => {
  it('llega al catálogo con Tab y Enter y abre un entrenamiento', () => {
    cy.abrir('/');
    cy.tabularHasta('Entrenamientos');
    cy.focused().should('have.attr', 'href', '#/entrenamientos');
    cy.press(Cypress.Keyboard.Keys.ENTER);
    cy.findByRole('heading', { level: 1, name: 'Entrenamientos' }).should('be.visible');
    cy.tarjetas().should('have.length', 8);

    cy.tabularHasta('Ver detalle de Intervalos en bicicleta', 25);
    cy.press(Cypress.Keyboard.Keys.ENTER);
    cy.findByRole('heading', { level: 1, name: 'Intervalos en bicicleta' }).should('be.visible');
    cy.findByRole('region', { name: 'Ejercicios' }).should('be.visible');
    cy.screenshot('05-teclado-detalle');
  });
});
