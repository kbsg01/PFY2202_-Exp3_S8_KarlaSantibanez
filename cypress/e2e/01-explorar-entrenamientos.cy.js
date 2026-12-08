// Flujo 1 · Explorar entrenamientos: desde el inicio al catálogo (GET /api/entrenamientos) y filtros.
describe('Explorar entrenamientos', () => {
  it('llega al catálogo desde el inicio y ve los 8 entrenamientos', () => {
    cy.abrir('/');
    cy.findByRole('heading', { level: 1, name: 'Arma tu plan y sigue tu progreso' }).should('be.visible');
    cy.findByRole('link', { name: 'Ver entrenamientos' }).click();

    cy.location('hash').should('eq', '#/entrenamientos');
    cy.findByRole('heading', { level: 1, name: 'Entrenamientos' }).should('be.visible');
    cy.tarjetas().should('have.length', 8);
    cy.findByText('8 entrenamientos').should('be.visible');
    cy.screenshot('01-catalogo');
  });

  it('filtra por categoría, busca por nombre y avisa cuando no hay resultados', () => {
    cy.abrir('/entrenamientos');
    cy.tarjetas().should('have.length', 8);

    cy.findByRole('combobox', { name: 'Categoría' }).select('Fuerza');
    cy.tarjetas().should('have.length', 3);
    cy.findByRole('heading', { name: 'Core y estabilidad' }).should('be.visible');
    cy.findByRole('heading', { name: 'Trote continuo' }).should('not.exist');
    cy.screenshot('01-filtro-fuerza');

    // La búsqueda ignora mayúsculas y tildes
    cy.findByRole('combobox', { name: 'Categoría' }).select('Todas');
    cy.findByRole('searchbox', { name: 'Buscar entrenamiento' }).type('GLUTEOS');
    cy.tarjetas().should('have.length', 1);
    cy.findByRole('heading', { name: 'Piernas y glúteos' }).should('be.visible');

    cy.findByRole('combobox', { name: 'Categoría' }).select('Cardio');
    cy.findByText('No hay entrenamientos que coincidan con tu búsqueda.').should('be.visible');
    cy.tarjetas().should('not.exist');
  });
});
