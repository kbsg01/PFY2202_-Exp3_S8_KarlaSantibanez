// Hook de consultas REST: carga, éxito, error, reintento, cambio de clave y respuestas que llegan tarde.
import { act, renderHook, waitFor } from '@testing-library/react';
import { useConsulta } from '../../hooks/useConsulta.js';

describe('useConsulta', () => {
  it('empieza cargando y luego entrega los datos', async () => {
    const { result } = renderHook(() => useConsulta('a', () => Promise.resolve([1, 2])));
    expect(result.current).toMatchObject({ datos: null, cargando: true, error: null });
    await waitFor(() => expect(result.current.datos).toEqual([1, 2]));
    expect(result.current.cargando).toBe(false);
  });

  it('entrega el error y se recupera al reintentar', async () => {
    const consultar = jest.fn().mockRejectedValueOnce(new Error('caído')).mockResolvedValueOnce('ok');
    const { result } = renderHook(() => useConsulta('a', consultar));
    await waitFor(() => expect(result.current.error?.message).toBe('caído'));
    act(() => result.current.reintentar());
    expect(result.current.cargando).toBe(true);
    await waitFor(() => expect(result.current.datos).toBe('ok'));
    expect(consultar).toHaveBeenCalledTimes(2);
  });

  it('al cambiar la clave vuelve a cargar y descarta la respuesta anterior si llega tarde', async () => {
    let resolverA;
    const consultas = { a: () => new Promise((r) => (resolverA = r)), b: () => Promise.resolve('datos de b') };
    const { result, rerender } = renderHook(({ clave }) => useConsulta(clave, consultas[clave]), { initialProps: { clave: 'a' } });
    rerender({ clave: 'b' });
    expect(result.current.cargando).toBe(true);
    await waitFor(() => expect(result.current.datos).toBe('datos de b'));
    await act(async () => resolverA('datos de a')); // Llega después: se ignora
    expect(result.current.datos).toBe('datos de b');
  });

  it('ignora un error que llega después de desmontar', async () => {
    let rechazar;
    const { result, unmount } = renderHook(() => useConsulta('a', () => new Promise((_, r) => (rechazar = r))));
    unmount();
    await act(async () => rechazar(new Error('tarde')));
    expect(result.current.error).toBeNull(); // El error tardío no se guarda en el estado
  });
});
