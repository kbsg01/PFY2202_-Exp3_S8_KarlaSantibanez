// Backend simulado: escenarios guardados en sessionStorage y respuestas GraphQL (detalle, error y id inexistente).
import { gql } from '@apollo/client';
import { clienteApollo } from '../../apollo/cliente.js';
import { DETALLE_ENTRENAMIENTO } from '../../apollo/operaciones.js';
import { DETALLES, ENTRENAMIENTOS } from '../../mocks/datos.js';
import { ESCENARIOS, getEscenario, setEscenario } from '../../mocks/escenario.js';

describe('escenarios del simulador', () => {
  it('parte en «normal» y guarda el escenario elegido', () => {
    expect(getEscenario()).toBe('normal');
    expect(setEscenario('lento')).toBe('lento');
    expect(getEscenario()).toBe('lento');
  });

  it('un escenario desconocido vuelve a «normal»', () => {
    expect(setEscenario('caos')).toBe('normal');
    sessionStorage.setItem('pulso:escenario', 'inventado');
    expect(getEscenario()).toBe('normal');
  });

  it('sin sessionStorage disponible no rompe la app', () => {
    const getItem = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado');
    });
    const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado');
    });
    expect(getEscenario()).toBe('normal');
    expect(setEscenario('lento')).toBe('lento');
    getItem.mockRestore();
    setItem.mockRestore();
  });

  it('ofrece los cuatro escenarios', () => {
    expect(ESCENARIOS.map((e) => e.id)).toEqual(['normal', 'lento', 'error-rest', 'error-graphql']);
  });
});

describe('API GraphQL simulada', () => {
  it('todos los entrenamientos del listado tienen detalle', () => {
    for (const e of ENTRENAMIENTOS) expect(DETALLES[e.id]).toBeDefined();
  });

  it('entrega ejercicios con series, repeticiones o duración, y calorías', async () => {
    const { data } = await clienteApollo.query({ query: DETALLE_ENTRENAMIENTO, variables: { id: 'fuerza-tren-superior' } });
    expect(data.entrenamiento.caloriasEstimadas).toBe(260);
    expect(data.entrenamiento.ejercicios).toHaveLength(4);
    expect(data.entrenamiento.ejercicios[0]).toMatchObject({ id: 'fuerza-tren-superior-1', nombre: 'Press de banca con mancuernas', series: 4, repeticiones: 10, duracionSegundos: null });
  });

  it('un id sin detalle devuelve entrenamiento null', async () => {
    const { data } = await clienteApollo.query({ query: DETALLE_ENTRENAMIENTO, variables: { id: 'no-existe' } });
    expect(data.entrenamiento).toBeNull();
  });

  it('con el escenario «error-graphql» responde con errors', async () => {
    setEscenario('error-graphql');
    await expect(clienteApollo.query({ query: DETALLE_ENTRENAMIENTO, variables: { id: 'hiit-tabata' } })).rejects.toThrow('El servicio de rutinas no respondió.');
  });

  it('una operación sin handler no se escapa a la red', async () => {
    const OTRA = gql`
      query Otra {
        x
      }
    `;
    await expect(clienteApollo.query({ query: OTRA })).rejects.toThrow();
  });
});
