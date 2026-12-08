// Monta la app completa (o un componente) con los mismos proveedores que main.jsx.
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApolloProvider } from '@apollo/client/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../../App.jsx';
import { clienteApollo } from '../../apollo/cliente.js';
import { PlanProvider } from '../../context/PlanContext.jsx';

// App con HashRouter: la ruta inicial se define con el hash de la URL.
export function renderizarApp(ruta = '/') {
  window.location.hash = `#${ruta}`;
  const usuario = userEvent.setup();
  return {
    usuario,
    ...render(
      <ApolloProvider client={clienteApollo}>
        <PlanProvider>
          <App />
        </PlanProvider>
      </ApolloProvider>,
    ),
  };
}

// Un componente suelto, con router en memoria, Apollo y el plan.
export function renderizarCon(ui, { ruta = '/' } = {}) {
  const usuario = userEvent.setup();
  return {
    usuario,
    ...render(
      <ApolloProvider client={clienteApollo}>
        <PlanProvider>
          <MemoryRouter initialEntries={[ruta]}>{ui}</MemoryRouter>
        </PlanProvider>
      </ApolloProvider>,
    ),
  };
}

// Plan guardado en localStorage antes de montar (simula un usuario que ya tenía sesiones).
export function guardarPlan(sesiones) {
  localStorage.setItem('pulso:plan', JSON.stringify(sesiones));
}
