import { CATEGORIAS } from '../mocks/datos.js';

export function formatearDuracion(minutos) {
  if (minutos < 60) return `${minutos} min`;
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto === 0 ? `${horas} h` : `${horas} h ${resto} min`;
}

export function formatearSegundos(segundos) {
  if (segundos < 60) return `${segundos} s`;
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return resto === 0 ? `${minutos} min` : `${minutos} min ${resto} s`;
}

// «4 × 10 repeticiones» o «8 × 20 s», según cómo se mida el ejercicio.
export function formatearCarga({ series, repeticiones, duracionSegundos }) {
  const medida = repeticiones ? `${repeticiones} repeticiones` : formatearSegundos(duracionSegundos);
  return series > 1 ? `${series} × ${medida}` : medida;
}

export function nombreCategoria(id) {
  return CATEGORIAS.find((c) => c.id === id)?.nombre ?? id;
}

export function formatearNumero(n) {
  return new Intl.NumberFormat('es-CL').format(n);
}
