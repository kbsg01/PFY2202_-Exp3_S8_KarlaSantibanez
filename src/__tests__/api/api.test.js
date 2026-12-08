// Capa REST contra MSW: listado, detalle, validación del id y traducción de cada falla a ErrorApi.
import { http, HttpResponse } from 'msw';
import { obtenerJson } from '../../api/clienteRest.js';
import { listarEntrenamientos, obtenerEntrenamiento } from '../../api/entrenamientos.js';
import { ErrorApi, esReintentable, mensajeDeError } from '../../api/errores.js';
import { setEscenario } from '../../mocks/escenario.js';
import { servidor } from '../../mocks/servidor.js';

describe('API REST de entrenamientos', () => {
  it('lista los 8 entrenamientos con título, duración y categoría', async () => {
    const lista = await listarEntrenamientos();
    expect(lista).toHaveLength(8);
    expect(lista[0]).toEqual({ id: 'intervalos-bicicleta', titulo: 'Intervalos en bicicleta', duracionMin: 30, categoria: 'cardio', nivel: 'Intermedio' });
  });

  it('obtiene un entrenamiento por id', async () => {
    await expect(obtenerEntrenamiento('hiit-tabata')).resolves.toMatchObject({ titulo: 'HIIT Tabata', categoria: 'hiit' });
  });

  it('un id inexistente es un error «no-encontrado» que no se reintenta', async () => {
    const error = await obtenerEntrenamiento('maraton-olimpica').catch((e) => e);
    expect(error).toBeInstanceOf(ErrorApi);
    expect(error.tipo).toBe('no-encontrado');
    expect(error.estado).toBe(404);
    expect(esReintentable(error)).toBe(false);
  });

  it('un id con caracteres no permitidos se rechaza sin llamar a la API', async () => {
    const espia = jest.spyOn(global, 'fetch');
    await expect(obtenerEntrenamiento('../admin')).rejects.toMatchObject({ tipo: 'no-encontrado' });
    expect(espia).not.toHaveBeenCalled();
    espia.mockRestore();
  });

  it('con el escenario «error-rest» responde un error de servidor reintentable', async () => {
    setEscenario('error-rest');
    const error = await listarEntrenamientos().catch((e) => e);
    expect(error).toMatchObject({ tipo: 'servidor', estado: 500 });
    expect(esReintentable(error)).toBe(true);
    await expect(obtenerEntrenamiento('trote-continuo')).rejects.toMatchObject({ tipo: 'servidor' });
  });

  it('con el escenario «lento» la respuesta demora unos 2 segundos', async () => {
    setEscenario('lento');
    const inicio = Date.now();
    await listarEntrenamientos();
    expect(Date.now() - inicio).toBeGreaterThanOrEqual(1900);
  });

  it('una respuesta sin la lista es un error de datos', async () => {
    servidor.use(http.get('*/api/entrenamientos', () => HttpResponse.json({ otro: [] })));
    await expect(listarEntrenamientos()).rejects.toMatchObject({ tipo: 'datos' });
  });

  it('el mock filtra por categoría y rechaza una categoría inexistente', async () => {
    await expect(obtenerJson('http://localhost/api/entrenamientos?categoria=fuerza')).resolves.toMatchObject({ total: 3 });
    await expect(obtenerJson('http://localhost/api/entrenamientos?categoria=pilates')).rejects.toMatchObject({ tipo: 'solicitud', estado: 400 });
  });
});

describe('cliente REST', () => {
  it('JSON inválido', async () => {
    servidor.use(http.get('*/prueba', () => new HttpResponse('no es json', { headers: { 'Content-Type': 'application/json' } })));
    await expect(obtenerJson('http://localhost/prueba')).rejects.toMatchObject({ tipo: 'datos' });
  });

  it('falla de red', async () => {
    servidor.use(http.get('*/prueba', () => HttpResponse.error()));
    await expect(obtenerJson('http://localhost/prueba')).rejects.toMatchObject({ tipo: 'red' });
  });

  it('tiempo de espera agotado', async () => {
    servidor.use(http.get('*/prueba', () => new Promise(() => {}))); // Nunca responde
    await expect(obtenerJson('http://localhost/prueba', { tiempoMaximo: 50 })).rejects.toMatchObject({ tipo: 'tiempo' });
  });
});

describe('mensajes de error', () => {
  it.each([
    ['red', /conexión/],
    ['tiempo', /tardó/],
    ['servidor', /problema/],
    ['no-encontrado', /No encontramos/],
    ['solicitud', /no es válida/],
    ['datos', /formato/],
    ['graphql', /detalle/],
  ])('tipo «%s»', (tipo, texto) => {
    expect(mensajeDeError(new ErrorApi(tipo, 'x'))).toMatch(texto);
  });

  it('un error sin tipo conocido tiene un mensaje genérico', () => {
    expect(mensajeDeError(new Error('raro'))).toBe('Ocurrió un error inesperado.');
    expect(mensajeDeError(undefined)).toBe('Ocurrió un error inesperado.');
  });
});
