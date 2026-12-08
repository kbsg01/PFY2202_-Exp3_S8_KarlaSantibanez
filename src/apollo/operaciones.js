import { gql } from '@apollo/client';

// Detalle de un entrenamiento: lo que la API REST no entrega (ejercicios, series, repeticiones y calorías).
export const DETALLE_ENTRENAMIENTO = gql`
  query DetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      objetivo
      equipamiento
      caloriasEstimadas
      ejercicios {
        id
        nombre
        series
        repeticiones
        duracionSegundos
        descansoSegundos
      }
    }
  }
`;
