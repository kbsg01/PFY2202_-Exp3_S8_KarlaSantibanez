import { obtenerJson } from './clienteRest.js';
import { ErrorApi } from './errores.js';
import { esIdValido } from '../utils/validacion.js';

const BASE = './api/entrenamientos'; // Relativa: funciona igual en desarrollo y en GitHub Pages

// REST · lista de entrenamientos con título, duración y categoría.
export async function listarEntrenamientos() {
  const datos = await obtenerJson(BASE);
  if (!Array.isArray(datos?.entrenamientos)) throw new ErrorApi('datos', 'Falta la lista de entrenamientos');
  return datos.entrenamientos;
}

// REST · un entrenamiento. El id se valida antes de armar la URL (viene de la barra de direcciones).
export async function obtenerEntrenamiento(id) {
  if (!esIdValido(id)) throw new ErrorApi('no-encontrado', 'Id inválido');
  return obtenerJson(`${BASE}/${encodeURIComponent(id)}`);
}
