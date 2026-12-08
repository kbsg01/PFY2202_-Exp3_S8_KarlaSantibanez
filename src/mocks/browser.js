import { setupWorker } from 'msw/browser';
import { handlers } from './handlers.js';

// Service Worker que responde las peticiones REST y GraphQL en el navegador.
export const worker = setupWorker(...handlers);
