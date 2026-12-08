// Linting de Pulso (ESLint 9, configuración "flat").
// Parte de las reglas recomendadas de JavaScript, React, hooks y accesibilidad (jsx-a11y), agrega
// reglas propias del proyecto y tiene un bloque para cada tipo de prueba (Jest y Cypress).
import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import jest from 'eslint-plugin-jest';
import pluginCypress from 'eslint-plugin-cypress';

// Reglas propias del equipo: se aplican a todo el código JavaScript del repositorio.
const reglasDelProyecto = {
  // Comentarios con mayúscula inicial (la regla de ejemplo de la guía de la semana 8).
  'capitalized-comments': ['error', 'always', { ignoreConsecutiveComments: true, ignorePattern: 'eslint|istanbul|global' }],
  eqeqeq: ['error', 'always'],
  'no-var': 'error',
  'prefer-const': 'error',
  'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
  // Un console.log olvidado no debe llegar a producción; warn y error sí se permiten.
  'no-console': ['error', { allow: ['warn', 'error'] }],
  curly: ['error', 'multi-line'],
};

export default [
  // Carpetas generadas: no se revisan.
  { ignores: ['dist/', 'coverage/', 'public/mockServiceWorker.js', 'cypress/videos/', 'cypress/screenshots/', 'cypress/downloads/'] },

  js.configs.recommended,
  { rules: reglasDelProyecto },

  // Código de la aplicación (navegador)
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: 'detect' } },
    plugins: { react, 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      // El proyecto no usa PropTypes: las props se verifican con las pruebas.
      'react/prop-types': 'off',
      'react/self-closing-comp': 'error',
      'react/jsx-no-useless-fragment': 'error',
    },
  },

  // Pruebas unitarias e integradas (Jest + React Testing Library + MSW en Node)
  {
    files: ['src/__tests__/**/*.{js,jsx}'],
    languageOptions: { globals: { ...globals.jest, ...globals.node } },
    plugins: { jest },
    rules: { ...jest.configs['flat/recommended'].rules, 'jest/no-identical-title': 'error', 'jest/prefer-to-have-length': 'error' },
  },

  // Pruebas E2E con Cypress
  {
    files: ['cypress/**/*.js'],
    ...pluginCypress.configs.recommended,
    languageOptions: { ...pluginCypress.configs.recommended.languageOptions, sourceType: 'module' },
  },

  // Archivos de configuración en Node
  { files: ['*.config.{js,cjs}', '**/*.cjs'], languageOptions: { globals: { ...globals.node } } },
  { files: ['**/*.cjs'], languageOptions: { sourceType: 'commonjs' } },
];
