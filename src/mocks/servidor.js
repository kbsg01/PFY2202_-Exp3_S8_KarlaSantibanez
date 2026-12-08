import { setupServer } from 'msw/node';
import { handlers } from './handlers.js';

// Servidor MSW para Node (Jest): usa los mismos handlers que el Service Worker del navegador.
export const servidor = setupServer(...handlers);
