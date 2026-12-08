// Plan semanal: agregar sin duplicar, completar, quitar y persistir en localStorage (descartando datos dañados).
import { act, renderHook } from '@testing-library/react';
import { CLAVE_ALMACEN, PlanProvider, usePlan } from '../../context/PlanContext.jsx';

const TROTE = { id: 'trote-continuo', titulo: 'Trote continuo', categoria: 'cardio', duracionMin: 40, calorias: 380 };
const usar = () => renderHook(() => usePlan(), { wrapper: PlanProvider });
const guardado = () => JSON.parse(localStorage.getItem(CLAVE_ALMACEN));

describe('PlanContext', () => {
  it('parte vacío', () => {
    expect(usar().result.current.sesiones).toEqual([]);
  });

  it('agrega una sesión y la guarda en localStorage', () => {
    const { result } = usar();
    let agregado;
    act(() => {
      agregado = result.current.agregarSesion(TROTE, 'lunes');
    });
    expect(agregado).toBe(true);
    expect(result.current.sesiones).toEqual([
      { clave: 'trote-continuo@lunes', entrenamientoId: 'trote-continuo', titulo: 'Trote continuo', categoria: 'cardio', duracionMin: 40, calorias: 380, dia: 'lunes', completada: false },
    ]);
    expect(guardado()).toHaveLength(1);
  });

  it('no duplica el mismo entrenamiento el mismo día, pero sí permite otro día', () => {
    const { result } = usar();
    act(() => result.current.agregarSesion(TROTE, 'lunes'));
    let repetido;
    act(() => {
      repetido = result.current.agregarSesion(TROTE, 'lunes');
    });
    expect(repetido).toBe(false);
    act(() => result.current.agregarSesion(TROTE, 'jueves'));
    expect(result.current.sesiones.map((s) => s.dia)).toEqual(['lunes', 'jueves']);
  });

  it('rechaza un día inválido', () => {
    const { result } = usar();
    let agregado;
    act(() => {
      agregado = result.current.agregarSesion(TROTE, 'feriado');
    });
    expect(agregado).toBe(false);
    expect(result.current.sesiones).toHaveLength(0);
  });

  it('marca y desmarca una sesión como completada, y la quita', () => {
    const { result } = usar();
    act(() => result.current.agregarSesion(TROTE, 'martes'));
    act(() => result.current.alternarCompletada('trote-continuo@martes'));
    expect(result.current.sesiones[0].completada).toBe(true);
    act(() => result.current.alternarCompletada('trote-continuo@martes'));
    expect(result.current.sesiones[0].completada).toBe(false);
    act(() => result.current.alternarCompletada('otra@martes')); // Una clave inexistente no cambia nada
    act(() => result.current.quitarSesion('trote-continuo@martes'));
    expect(result.current.sesiones).toEqual([]);
  });

  it('recupera el plan guardado y descarta entradas dañadas', () => {
    localStorage.setItem(
      CLAVE_ALMACEN,
      JSON.stringify([
        { entrenamientoId: 'trote-continuo', titulo: 'Trote continuo', categoria: 'cardio', duracionMin: 40, calorias: 380, dia: 'viernes', completada: true },
        { entrenamientoId: 'x', titulo: 'Sin día', duracionMin: 10, calorias: 10 },
        { entrenamientoId: 'y', titulo: 'Calorías raras', duracionMin: 10, calorias: 'muchas', dia: 'lunes' },
        null,
        'texto',
      ]),
    );
    const { result } = usar();
    expect(result.current.sesiones).toHaveLength(1);
    expect(result.current.sesiones[0]).toMatchObject({ clave: 'trote-continuo@viernes', completada: true });
  });

  it.each([['{no es json'], [JSON.stringify({ no: 'es una lista' })]])('ignora un contenido inválido en localStorage: %s', (contenido) => {
    localStorage.setItem(CLAVE_ALMACEN, contenido);
    expect(usar().result.current.sesiones).toEqual([]);
  });

  it('si localStorage no deja guardar, el plan sigue funcionando en memoria', () => {
    const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('lleno');
    });
    const { result } = usar();
    act(() => result.current.agregarSesion(TROTE, 'sabado'));
    expect(result.current.sesiones).toHaveLength(1);
    setItem.mockRestore();
  });

  it('usePlan fuera del proveedor lanza un error claro', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => usePlan())).toThrow('usePlan debe usarse dentro de <PlanProvider>');
    console.error.mockRestore();
  });
});
