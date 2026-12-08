// Escenario del backend simulado. Permite revisar los estados de carga y error desde la propia app
// (panel «Simulador del servidor») y desde las pruebas. Se guarda en sessionStorage para que dure
// mientras la pestaña esté abierta.
export const ESCENARIOS = [
  { id: 'normal', nombre: 'Normal' },
  { id: 'lento', nombre: 'Servidor lento (2 s)' },
  { id: 'error-rest', nombre: 'Error en la API REST (HTTP 500)' },
  { id: 'error-graphql', nombre: 'Error en la API GraphQL' },
];

const CLAVE = 'pulso:escenario';
const VALIDOS = new Set(ESCENARIOS.map((e) => e.id));

export function getEscenario() {
  try {
    const guardado = sessionStorage.getItem(CLAVE);
    return VALIDOS.has(guardado) ? guardado : 'normal';
  } catch {
    return 'normal';
  }
}

export function setEscenario(id) {
  const valor = VALIDOS.has(id) ? id : 'normal';
  try {
    sessionStorage.setItem(CLAVE, valor);
  } catch {
    // Sin sessionStorage (modo privado estricto) el escenario vuelve a «normal» al recargar.
  }
  return valor;
}
