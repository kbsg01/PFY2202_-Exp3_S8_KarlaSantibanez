// Ids de la URL: solo minúsculas, números y guiones (evita inyectar rutas o caracteres raros en la API).
const PATRON_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function esIdValido(id) {
  return typeof id === 'string' && id.length <= 60 && PATRON_ID.test(id);
}

export const DIAS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];

export const NOMBRE_DIA = {
  lunes: 'Lunes',
  martes: 'Martes',
  miercoles: 'Miércoles',
  jueves: 'Jueves',
  viernes: 'Viernes',
  sabado: 'Sábado',
  domingo: 'Domingo',
};

export function esDiaValido(dia) {
  return DIAS.includes(dia);
}
