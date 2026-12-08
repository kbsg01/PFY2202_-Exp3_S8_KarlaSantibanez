// Funciones puras: validación de ids y días, formato de duraciones y cargas, y resumen del plan.
import { formatearCarga, formatearDuracion, formatearNumero, formatearSegundos, nombreCategoria } from '../../utils/formato.js';
import { agruparPorDia, claveSesion, resumirPlan } from '../../utils/plan.js';
import { esDiaValido, esIdValido } from '../../utils/validacion.js';

describe('validación', () => {
  it.each(['trote-continuo', 'hiit-tabata', 'a1'])('acepta el id «%s»', (id) => {
    expect(esIdValido(id)).toBe(true);
  });

  it.each(['', 'Trote', '../api', 'id con espacios', '-inicio', 'fin-', 'a'.repeat(61), 42, undefined])('rechaza el id %p', (id) => {
    expect(esIdValido(id)).toBe(false);
  });

  it('solo acepta los siete días de la semana', () => {
    expect(esDiaValido('miercoles')).toBe(true);
    expect(esDiaValido('feriado')).toBe(false);
  });
});

describe('formato', () => {
  it.each([
    [15, '15 min'],
    [60, '1 h'],
    [75, '1 h 15 min'],
  ])('%i minutos se muestran como «%s»', (minutos, texto) => {
    expect(formatearDuracion(minutos)).toBe(texto);
  });

  it.each([
    [45, '45 s'],
    [300, '5 min'],
    [90, '1 min 30 s'],
  ])('%i segundos se muestran como «%s»', (segundos, texto) => {
    expect(formatearSegundos(segundos)).toBe(texto);
  });

  it('describe la carga por repeticiones o por tiempo', () => {
    expect(formatearCarga({ series: 4, repeticiones: 10, duracionSegundos: null })).toBe('4 × 10 repeticiones');
    expect(formatearCarga({ series: 8, repeticiones: null, duracionSegundos: 20 })).toBe('8 × 20 s');
    expect(formatearCarga({ series: 1, repeticiones: null, duracionSegundos: 1800 })).toBe('30 min');
  });

  it('traduce la categoría y deja tal cual una desconocida', () => {
    expect(nombreCategoria('hiit')).toBe('HIIT');
    expect(nombreCategoria('pilates')).toBe('pilates');
  });

  it('usa separador de miles chileno', () => {
    expect(formatearNumero(1250)).toBe('1.250');
  });
});

describe('plan', () => {
  const sesion = (id, dia, duracionMin, calorias, completada) => ({ clave: claveSesion(id, dia), entrenamientoId: id, dia, duracionMin, calorias, completada });

  it('la clave combina entrenamiento y día', () => {
    expect(claveSesion('trote-continuo', 'lunes')).toBe('trote-continuo@lunes');
  });

  it('un plan vacío tiene progreso 0', () => {
    expect(resumirPlan([])).toEqual({ sesiones: 0, completadas: 0, minutos: 0, calorias: 0, minutosCompletados: 0, caloriasQuemadas: 0, progreso: 0 });
  });

  it('suma minutos y calorías planificados y completados', () => {
    const plan = [sesion('a', 'lunes', 30, 300, true), sesion('b', 'martes', 45, 250, false), sesion('c', 'jueves', 20, 140, true)];
    expect(resumirPlan(plan)).toEqual({ sesiones: 3, completadas: 2, minutos: 95, calorias: 690, minutosCompletados: 50, caloriasQuemadas: 440, progreso: 67 });
  });

  it('agrupa por día en el orden de la semana y omite los días vacíos', () => {
    const plan = [sesion('a', 'viernes', 30, 1, false), sesion('b', 'lunes', 30, 1, false), sesion('c', 'viernes', 30, 1, false)];
    const grupos = agruparPorDia(plan);
    expect(grupos.map((g) => g.dia)).toEqual(['lunes', 'viernes']);
    expect(grupos[1].sesiones.map((s) => s.entrenamientoId)).toEqual(['a', 'c']);
  });
});
