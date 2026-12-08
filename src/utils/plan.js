import { DIAS } from './validacion.js';

// Clave única de una sesión del plan: el mismo entrenamiento puede repetirse en días distintos.
export const claveSesion = (entrenamientoId, dia) => `${entrenamientoId}@${dia}`;

// Totales del plan semanal para el resumen de «Mi plan».
export function resumirPlan(sesiones) {
  const completadas = sesiones.filter((s) => s.completada);
  const minutos = sesiones.reduce((total, s) => total + s.duracionMin, 0);
  const calorias = sesiones.reduce((total, s) => total + s.calorias, 0);
  return {
    sesiones: sesiones.length,
    completadas: completadas.length,
    minutos,
    calorias,
    minutosCompletados: completadas.reduce((total, s) => total + s.duracionMin, 0),
    caloriasQuemadas: completadas.reduce((total, s) => total + s.calorias, 0),
    progreso: sesiones.length === 0 ? 0 : Math.round((completadas.length / sesiones.length) * 100),
  };
}

// Agrupa las sesiones por día, en el orden de la semana y omitiendo los días sin sesiones.
export function agruparPorDia(sesiones) {
  return DIAS.map((dia) => ({ dia, sesiones: sesiones.filter((s) => s.dia === dia) })).filter((g) => g.sesiones.length > 0);
}
