// Se carga antes de cada archivo de pruebas E2E.
// Testing Library agrega cy.findByRole, cy.findByLabelText, etc.: se buscan los elementos
// como los percibe el usuario (rol y nombre accesible) y no por clases CSS que pueden cambiar.
import '@testing-library/cypress/add-commands';
import './commands.js';
