// Error de la API con un tipo que la interfaz sabe explicar.
export class ErrorApi extends Error {
  constructor(tipo, mensaje, estado = null) {
    super(mensaje);
    this.name = 'ErrorApi';
    this.tipo = tipo; // 'red' | 'tiempo' | 'servidor' | 'no-encontrado' | 'solicitud' | 'datos' | 'graphql'
    this.estado = estado;
  }
}

const MENSAJES = {
  red: 'No pudimos conectarnos. Revisa tu conexión e inténtalo de nuevo.',
  tiempo: 'El servidor tardó demasiado en responder.',
  servidor: 'El servidor tuvo un problema. Inténtalo en unos segundos.',
  'no-encontrado': 'No encontramos lo que buscas.',
  solicitud: 'La solicitud no es válida.',
  datos: 'La respuesta del servidor no tiene el formato esperado.',
  graphql: 'No pudimos cargar el detalle del entrenamiento.',
};

export function mensajeDeError(error) {
  return MENSAJES[error?.tipo] ?? 'Ocurrió un error inesperado.';
}

// Un 404 o una solicitud inválida no se arreglan reintentando; el resto sí.
export function esReintentable(error) {
  return !['no-encontrado', 'solicitud'].includes(error?.tipo);
}
