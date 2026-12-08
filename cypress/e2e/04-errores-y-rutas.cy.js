// Flujo 4 · Manejo de errores: fallas de la API REST y GraphQL (panel «Simulador del servidor»), reintento y 404.
describe('Errores del servidor y rutas inexistentes', () => {
  it('si falla la API REST muestra el error y «Reintentar» recupera el catálogo', () => {
    cy.abrir('/');
    cy.elegirEscenario('error-rest');
    cy.findByRole('link', { name: 'Ver entrenamientos' }).click();

    cy.findByRole('alert').should('contain', 'No pudimos cargar los entrenamientos');
    cy.tarjetas().should('not.exist');
    cy.screenshot('04-error-rest');

    cy.elegirEscenario('normal');
    cy.findByRole('button', { name: 'Reintentar' }).click();
    cy.tarjetas().should('have.length', 8);
    cy.findByRole('alert').should('not.exist');
  });

  it('si falla la API GraphQL mantiene la ficha y permite reintentar la rutina', () => {
    cy.abrir('/');
    cy.elegirEscenario('error-graphql');
    cy.abrir('/entrenamientos/piernas-gluteos');

    cy.findByRole('heading', { level: 1, name: 'Piernas y glúteos' }).should('be.visible'); // REST responde bien
    cy.findByRole('alert').should('contain', 'No pudimos cargar la rutina');
    cy.screenshot('04-error-graphql');

    cy.elegirEscenario('normal');
    cy.findByRole('button', { name: 'Reintentar' }).click();
    cy.findByRole('region', { name: 'Ejercicios' }).should('contain', 'Sentadilla con barra');
    cy.findByRole('alert').should('not.exist');
  });

  it('una dirección inexistente muestra la página 404', () => {
    cy.abrir('/esta-ruta-no-existe');
    cy.findByRole('heading', { name: 'Página no encontrada' }).should('be.visible');
    cy.findByRole('link', { name: 'Ver entrenamientos' }).click();
    cy.findByRole('heading', { level: 1, name: 'Entrenamientos' }).should('be.visible');
  });
});
