// Configuración de Jest (pruebas unitarias e integradas). El paquete es ESM ("type": "module"), por eso este archivo es .cjs.
// Si el equipo tiene NODE_ENV=production definido (pasa en algunos Windows), React se cargaría en modo
// producción y act() no funcionaría. Jest solo lo fija en 'test' cuando no existe, así que se fuerza aquí.
process.env.NODE_ENV = 'test';

module.exports = {
  // Jsdom con los globales de Node que necesita MSW 2 (fetch, Response, TextEncoder, etc.).
  testEnvironment: 'jest-fixed-jsdom',

  // Solo se ejecutan las pruebas de src/__tests__; Cypress (cypress/) queda fuera.
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.test.{js,jsx}'],

  transform: { '^.+\\.(m?[jt]s|[jt]sx)$': 'babel-jest' },
  // MSW 2 y algunas de sus dependencias solo publican ESM: Babel las transforma en lugar de ignorarlas.
  transformIgnorePatterns: ['/node_modules/(?!(rettime|until-async|@open-draft|@mswjs|strict-event-emitter|outvariant|headers-polyfill|is-node-process)/)'],
  moduleNameMapper: { '\\.(css)$': '<rootDir>/src/__tests__/apoyo/estiloStub.cjs' },

  // Inicia el servidor MSW, carga jest-dom y limpia el estado global entre pruebas.
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/apoyo/configurarPruebas.js'],
  testTimeout: 15000,

  // Se mide todo el código de la app. Solo quedan fuera main.jsx (usa import.meta.env) y browser.js
  // (registra el Service Worker), que no pueden ejecutarse en Jest.
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/__tests__/**', '!src/main.jsx', '!src/mocks/browser.js'],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'text-summary', 'html', 'lcov'],
  // La entrega exige al menos 70 % en sentencias, funciones y líneas: si baja, `npm run test:coverage` falla.
  coverageThreshold: { global: { statements: 70, functions: 70, lines: 70 } },
};
