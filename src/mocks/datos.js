// Datos del backend simulado. La API REST entrega el resumen de cada entrenamiento y la API GraphQL
// entrega el detalle (ejercicios, repeticiones y calorías). Las cifras son referenciales.

export const CATEGORIAS = [
  { id: 'cardio', nombre: 'Cardio' },
  { id: 'fuerza', nombre: 'Fuerza' },
  { id: 'flexibilidad', nombre: 'Flexibilidad' },
  { id: 'hiit', nombre: 'HIIT' },
];

// Resumen (REST): título, duración y categoría, más el nivel para orientar al usuario.
export const ENTRENAMIENTOS = [
  { id: 'intervalos-bicicleta', titulo: 'Intervalos en bicicleta', duracionMin: 30, categoria: 'cardio', nivel: 'Intermedio' },
  { id: 'trote-continuo', titulo: 'Trote continuo', duracionMin: 40, categoria: 'cardio', nivel: 'Principiante' },
  { id: 'fuerza-tren-superior', titulo: 'Fuerza tren superior', duracionMin: 45, categoria: 'fuerza', nivel: 'Intermedio' },
  { id: 'piernas-gluteos', titulo: 'Piernas y glúteos', duracionMin: 50, categoria: 'fuerza', nivel: 'Avanzado' },
  { id: 'core-estabilidad', titulo: 'Core y estabilidad', duracionMin: 20, categoria: 'fuerza', nivel: 'Principiante' },
  { id: 'yoga-movilidad', titulo: 'Yoga de movilidad', duracionMin: 25, categoria: 'flexibilidad', nivel: 'Principiante' },
  { id: 'estiramientos-post', titulo: 'Estiramientos post entreno', duracionMin: 15, categoria: 'flexibilidad', nivel: 'Principiante' },
  { id: 'hiit-tabata', titulo: 'HIIT Tabata', duracionMin: 20, categoria: 'hiit', nivel: 'Avanzado' },
];

// Detalle (GraphQL). Un ejercicio se mide en repeticiones o en segundos, nunca ambas.
export const DETALLES = {
  'intervalos-bicicleta': {
    objetivo: 'Mejorar la resistencia aeróbica alternando ritmos altos y suaves.',
    equipamiento: ['Bicicleta estática'],
    caloriasEstimadas: 320,
    ejercicios: [
      { nombre: 'Calentamiento a ritmo suave', series: 1, repeticiones: null, duracionSegundos: 300, descansoSegundos: 0 },
      { nombre: 'Sprint a alta cadencia', series: 8, repeticiones: null, duracionSegundos: 60, descansoSegundos: 90 },
      { nombre: 'Vuelta a la calma', series: 1, repeticiones: null, duracionSegundos: 300, descansoSegundos: 0 },
    ],
  },
  'trote-continuo': {
    objetivo: 'Construir una base aeróbica con un ritmo cómodo y constante.',
    equipamiento: ['Zapatillas de running'],
    caloriasEstimadas: 380,
    ejercicios: [
      { nombre: 'Caminata rápida', series: 1, repeticiones: null, duracionSegundos: 300, descansoSegundos: 0 },
      { nombre: 'Trote a ritmo conversacional', series: 1, repeticiones: null, duracionSegundos: 1800, descansoSegundos: 0 },
      { nombre: 'Caminata de recuperación', series: 1, repeticiones: null, duracionSegundos: 300, descansoSegundos: 0 },
    ],
  },
  'fuerza-tren-superior': {
    objetivo: 'Ganar fuerza en pecho, espalda y hombros.',
    equipamiento: ['Mancuernas', 'Banco'],
    caloriasEstimadas: 260,
    ejercicios: [
      { nombre: 'Press de banca con mancuernas', series: 4, repeticiones: 10, duracionSegundos: null, descansoSegundos: 90 },
      { nombre: 'Remo con mancuerna', series: 4, repeticiones: 12, duracionSegundos: null, descansoSegundos: 60 },
      { nombre: 'Press militar', series: 3, repeticiones: 10, duracionSegundos: null, descansoSegundos: 60 },
      { nombre: 'Flexiones de brazos', series: 3, repeticiones: 15, duracionSegundos: null, descansoSegundos: 45 },
    ],
  },
  'piernas-gluteos': {
    objetivo: 'Desarrollar fuerza y potencia en el tren inferior.',
    equipamiento: ['Barra', 'Discos', 'Banco'],
    caloriasEstimadas: 410,
    ejercicios: [
      { nombre: 'Sentadilla con barra', series: 5, repeticiones: 8, duracionSegundos: null, descansoSegundos: 120 },
      { nombre: 'Peso muerto rumano', series: 4, repeticiones: 10, duracionSegundos: null, descansoSegundos: 90 },
      { nombre: 'Hip thrust', series: 4, repeticiones: 12, duracionSegundos: null, descansoSegundos: 60 },
      { nombre: 'Zancadas alternadas', series: 3, repeticiones: 20, duracionSegundos: null, descansoSegundos: 60 },
    ],
  },
  'core-estabilidad': {
    objetivo: 'Fortalecer la zona media y mejorar la postura.',
    equipamiento: ['Colchoneta'],
    caloriasEstimadas: 140,
    ejercicios: [
      { nombre: 'Plancha frontal', series: 3, repeticiones: null, duracionSegundos: 45, descansoSegundos: 30 },
      { nombre: 'Bicho muerto', series: 3, repeticiones: 12, duracionSegundos: null, descansoSegundos: 30 },
      { nombre: 'Plancha lateral', series: 3, repeticiones: null, duracionSegundos: 30, descansoSegundos: 30 },
    ],
  },
  'yoga-movilidad': {
    objetivo: 'Ganar movilidad en caderas, columna y hombros.',
    equipamiento: ['Colchoneta'],
    caloriasEstimadas: 110,
    ejercicios: [
      { nombre: 'Saludo al sol', series: 3, repeticiones: 5, duracionSegundos: null, descansoSegundos: 30 },
      { nombre: 'Postura del guerrero II', series: 2, repeticiones: null, duracionSegundos: 60, descansoSegundos: 15 },
      { nombre: 'Postura del niño', series: 1, repeticiones: null, duracionSegundos: 90, descansoSegundos: 0 },
    ],
  },
  'estiramientos-post': {
    objetivo: 'Recuperar después del entrenamiento y reducir la rigidez.',
    equipamiento: [],
    caloriasEstimadas: 60,
    ejercicios: [
      { nombre: 'Estiramiento de isquiotibiales', series: 2, repeticiones: null, duracionSegundos: 30, descansoSegundos: 10 },
      { nombre: 'Estiramiento de cuádriceps', series: 2, repeticiones: null, duracionSegundos: 30, descansoSegundos: 10 },
      { nombre: 'Apertura de pecho en pared', series: 2, repeticiones: null, duracionSegundos: 30, descansoSegundos: 10 },
    ],
  },
  'hiit-tabata': {
    objetivo: 'Elevar la frecuencia cardiaca con bloques cortos de máxima intensidad.',
    equipamiento: ['Colchoneta', 'Cuerda para saltar'],
    caloriasEstimadas: 290,
    ejercicios: [
      { nombre: 'Burpees', series: 8, repeticiones: null, duracionSegundos: 20, descansoSegundos: 10 },
      { nombre: 'Saltos de cuerda', series: 8, repeticiones: null, duracionSegundos: 20, descansoSegundos: 10 },
      { nombre: 'Escaladores', series: 8, repeticiones: null, duracionSegundos: 20, descansoSegundos: 10 },
    ],
  },
};
