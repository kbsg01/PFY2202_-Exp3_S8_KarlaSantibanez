// Configuración común de todas las pruebas: jest-dom, servidor MSW y limpieza del estado global.
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { clienteApollo } from '../../apollo/cliente.js';
import { setEscenario } from '../../mocks/escenario.js';
import { servidor } from '../../mocks/servidor.js';

// Con 'error', una prueba falla si la app llama a una URL sin handler: ninguna petición sale a la red real.
beforeAll(() => servidor.listen({ onUnhandledRequest: 'error' }));

afterEach(async () => {
  cleanup(); // Primero se desmonta, para que Apollo no actualice componentes que siguen montados
  servidor.resetHandlers(); // Quita los handlers agregados con servidor.use() en una prueba
  setEscenario('normal');
  await clienteApollo.clearStore();
  localStorage.clear();
  sessionStorage.clear();
  window.location.hash = ''; // HashRouter: cada prueba parte desde la raíz
});

afterAll(() => servidor.close());
