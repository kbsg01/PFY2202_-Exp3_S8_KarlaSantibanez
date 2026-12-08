import { ErrorApi } from './errores.js';

export const TIEMPO_MAXIMO_MS = 8000;

// GET que devuelve JSON. Convierte cualquier falla (red, tiempo, HTTP, JSON inválido) en un ErrorApi.
export async function obtenerJson(url, { tiempoMaximo = TIEMPO_MAXIMO_MS } = {}) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), tiempoMaximo);
  let respuesta;
  try {
    respuesta = await fetch(url, { headers: { Accept: 'application/json' }, signal: controlador.signal });
  } catch (error) {
    if (error.name === 'AbortError') throw new ErrorApi('tiempo', 'Tiempo de espera agotado');
    throw new ErrorApi('red', error.message);
  } finally {
    clearTimeout(temporizador);
  }

  if (!respuesta.ok) {
    const tipo = respuesta.status === 404 ? 'no-encontrado' : respuesta.status < 500 ? 'solicitud' : 'servidor';
    throw new ErrorApi(tipo, `HTTP ${respuesta.status}`, respuesta.status);
  }
  try {
    return await respuesta.json();
  } catch {
    throw new ErrorApi('datos', 'JSON inválido');
  }
}
