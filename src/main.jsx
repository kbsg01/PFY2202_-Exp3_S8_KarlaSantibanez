import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ApolloProvider } from '@apollo/client/react';
import { clienteApollo } from './apollo/cliente.js';
import { PlanProvider } from './context/PlanContext.jsx';
import App from './App.jsx';
import './index.css';

// El backend es un mock: MSW (Service Worker) responde /api/entrenamientos (REST) y /graphql (GraphQL).
// Queda activo también en el build para que el sitio publicado funcione sin servidor.
async function habilitarMock() {
  const { worker } = await import('./mocks/browser.js');
  await worker.start({
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
    onUnhandledRequest: 'bypass',
    quiet: true,
  });
}

function renderizar() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={clienteApollo}>
        <PlanProvider>
          <App />
        </PlanProvider>
      </ApolloProvider>
    </StrictMode>,
  );
}

// La app se monta cuando el Service Worker está listo, para que ninguna petición se escape al mock.
habilitarMock()
  .catch((error) => console.error('[mock] No se pudo iniciar el Service Worker:', error))
  .finally(renderizar);
