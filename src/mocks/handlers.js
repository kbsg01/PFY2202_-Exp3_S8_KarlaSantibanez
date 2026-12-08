import { delay, graphql, http, HttpResponse } from 'msw';
import { CATEGORIAS, DETALLES, ENTRENAMIENTOS } from './datos.js';
import { getEscenario } from './escenario.js';

// Demora de red simulada: corta en condiciones normales y de 2 s en el escenario «lento».
export const DEMORA_NORMAL_MS = 300;
export const DEMORA_LENTA_MS = 2000;

const esperar = () => delay(getEscenario() === 'lento' ? DEMORA_LENTA_MS : DEMORA_NORMAL_MS);
const CATEGORIAS_VALIDAS = new Set(CATEGORIAS.map((c) => c.id));

function errorServidor() {
  return HttpResponse.json({ mensaje: 'El servidor de entrenamientos no está disponible.' }, { status: 500 });
}

export const handlers = [
  // REST · listado de entrenamientos (título, duración y categoría). Acepta ?categoria= para filtrar.
  http.get('*/api/entrenamientos', async ({ request }) => {
    await esperar();
    if (getEscenario() === 'error-rest') return errorServidor();
    const categoria = new URL(request.url).searchParams.get('categoria');
    if (categoria && !CATEGORIAS_VALIDAS.has(categoria)) {
      return HttpResponse.json({ mensaje: `La categoría «${categoria}» no existe.` }, { status: 400 });
    }
    const entrenamientos = categoria ? ENTRENAMIENTOS.filter((e) => e.categoria === categoria) : ENTRENAMIENTOS;
    return HttpResponse.json({ entrenamientos, total: entrenamientos.length });
  }),

  // REST · un entrenamiento por id.
  http.get('*/api/entrenamientos/:id', async ({ params }) => {
    await esperar();
    if (getEscenario() === 'error-rest') return errorServidor();
    const entrenamiento = ENTRENAMIENTOS.find((e) => e.id === params.id);
    if (!entrenamiento) return HttpResponse.json({ mensaje: 'Entrenamiento no encontrado.' }, { status: 404 });
    return HttpResponse.json(entrenamiento);
  }),

  // GraphQL · detalle del entrenamiento: objetivo, equipamiento, calorías y ejercicios con series y repeticiones.
  graphql.query('DetalleEntrenamiento', async ({ variables }) => {
    await esperar();
    if (getEscenario() === 'error-graphql') {
      return HttpResponse.json({ errors: [{ message: 'El servicio de rutinas no respondió.' }] });
    }
    const detalle = DETALLES[variables.id];
    if (!detalle) return HttpResponse.json({ data: { entrenamiento: null } });
    return HttpResponse.json({
      data: {
        entrenamiento: {
          __typename: 'Entrenamiento',
          id: variables.id,
          objetivo: detalle.objetivo,
          equipamiento: detalle.equipamiento,
          caloriasEstimadas: detalle.caloriasEstimadas,
          ejercicios: detalle.ejercicios.map((ejercicio, indice) => ({ __typename: 'Ejercicio', id: `${variables.id}-${indice + 1}`, ...ejercicio })),
        },
      },
    });
  }),
];
