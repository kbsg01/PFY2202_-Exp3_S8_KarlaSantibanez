// Flujo 3 · Registrar y seguir el plan: agregar entrenamientos a días de la semana, completar sesiones
// y ver el progreso. El plan se guarda en localStorage, así que sobrevive a una recarga.
describe('Plan semanal', () => {
  const insignia = () => cy.findByRole('navigation', { name: 'Menú principal' }).find('[aria-label$="sesiones pendientes"]');

  it('agrega entrenamientos a dos días, completa una sesión y ve el progreso', () => {
    cy.abrir('/entrenamientos/trote-continuo');
    cy.findByRole('region', { name: 'Ejercicios' }).should('be.visible');
    cy.findByRole('combobox', { name: 'Día de la semana' }).select('Martes');
    cy.findByRole('button', { name: 'Agregar a mi plan' }).click();
    cy.findByText(/Agregado a tu plan del martes/).should('be.visible');
    insignia().should('have.text', '1');

    // El mismo entrenamiento el mismo día no se duplica
    cy.findByRole('button', { name: 'Agregar a mi plan' }).click();
    cy.findByText('Ya está en tu plan del martes.').should('be.visible');
    insignia().should('have.text', '1');

    // Vuelve al catálogo y elige otro entrenamiento, como lo haría el usuario
    cy.findByRole('link', { name: '← Volver a entrenamientos' }).click();
    cy.findByRole('link', { name: 'Ver detalle de Yoga de movilidad' }).click();
    cy.findByRole('heading', { level: 1, name: 'Yoga de movilidad' }).should('be.visible');
    cy.findByRole('region', { name: 'Ejercicios' }).should('contain', 'Saludo al sol');
    cy.findByRole('combobox', { name: 'Día de la semana' }).select('Jueves');
    cy.findByRole('button', { name: 'Agregar a mi plan' }).click();
    cy.findByRole('link', { name: 'Ver mi plan' }).click();

    cy.findByRole('heading', { level: 1, name: 'Mi plan semanal' }).should('be.visible');
    cy.findByRole('region', { name: 'Martes' }).should('contain', 'Trote continuo');
    cy.findByRole('region', { name: 'Jueves' }).should('contain', 'Yoga de movilidad');
    cy.findByRole('progressbar', { name: 'Progreso de la semana' }).should('have.attr', 'aria-valuenow', '0');

    cy.findByRole('checkbox', { name: /Trote continuo \(Martes\)/ }).check();
    cy.findByRole('progressbar').should('have.attr', 'aria-valuenow', '50');
    cy.findByText('1 de 2').should('be.visible');
    cy.findByText('380 kcal').should('be.visible'); // Calorías quemadas
    insignia().should('have.text', '1');
    cy.screenshot('03-mi-plan-progreso');
  });

  it('el plan se conserva al recargar y se puede quitar una sesión', () => {
    cy.abrir('/entrenamientos/core-estabilidad');
    cy.findByRole('region', { name: 'Ejercicios' }).should('be.visible');
    cy.findByRole('button', { name: 'Agregar a mi plan' }).click();

    cy.reload();
    cy.findByRole('navigation', { name: 'Menú principal' }).findByRole('link', { name: /Mi plan/ }).click();
    cy.findByRole('region', { name: 'Lunes' }).should('contain', 'Core y estabilidad');

    cy.findByRole('button', { name: 'Quitar Core y estabilidad del lunes' }).click();
    cy.findByRole('heading', { name: 'Tu plan está vacío' }).should('be.visible');
    insignia().should('not.exist');
  });
});
