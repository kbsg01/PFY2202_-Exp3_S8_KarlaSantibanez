// Babel solo se usa en las pruebas (Vite compila la app por su cuenta con @vitejs/plugin-react).
// babel-jest transforma JSX y módulos ESM a CommonJS para que Jest pueda ejecutarlos.
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
};
