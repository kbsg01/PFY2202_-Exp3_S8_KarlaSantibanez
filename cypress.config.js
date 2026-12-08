import { defineConfig } from 'cypress';

// Pruebas E2E de Pulso con Cypress.
// Corren contra el servidor de desarrollo de Vite, donde MSW (Service Worker) simula el backend REST y GraphQL.
// `npm run e2e` levanta el servidor, ejecuta las pruebas sin interfaz y lo detiene al terminar.
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    // El mock responde en 0,3 s (2 s en el escenario lento); se deja margen para las consultas encadenadas REST + GraphQL.
    defaultCommandTimeout: 8000,
    video: true,
    screenshotOnRunFailure: true,
  },
});
