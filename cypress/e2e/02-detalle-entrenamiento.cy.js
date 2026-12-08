// Flujo 2 · Ver el detalle de un entrenamiento: ficha por REST y rutina (ejercicios, repeticiones, calorías) por GraphQL.
describe('Detalle de un entrenamiento', () => {
  it('abre el detalle desde el catálogo y muestra ejercicios, repeticiones y calorías', () => {
    cy.abrir('/entrenamientos');
    cy.findByRole('link', { name: 'Ver detalle de Fuerza tren superior' }).click();

    cy.location('hash').should('eq', '#/entrenamientos/fuerza-tren-superior');
    cy.findByRole('heading', { level: 1, name: 'Fuerza tren superior' }).should('be.visible');
    cy.findByText('Duración: 45 min').should('be.visible');

    cy.findByRole('region', { name: 'Ejercicios' }).within(() => {
      cy.findAllByRole('listitem').should('have.length', 4);
      cy.findByText('Press de banca con mancuernas').should('be.visible');
      cy.findByText('4 × 10 repeticiones · descanso 1 min 30 s').should('be.visible');
    });
    cy.findByTestId('calorias').should('have.text', '260 kcal');
    cy.findByText('Mancuernas, Banco').should('be.visible');
    cy.screenshot('02-detalle-fuerza');
  });

  it('muestra los ejercicios medidos en segundos y vuelve al catálogo', () => {
    cy.abrir('/entrenamientos/hiit-tabata');
    cy.findByRole('region', { name: 'Ejercicios' }).within(() => {
      cy.findByText('Burpees').should('be.visible');
      cy.findAllByText('8 × 20 s · descanso 10 s').should('have.length', 3);
    });
    cy.findByRole('link', { name: '← Volver a entrenamientos' }).click();
    cy.findByRole('heading', { level: 1, name: 'Entrenamientos' }).should('be.visible');
  });
});
