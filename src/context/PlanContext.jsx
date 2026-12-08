import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { claveSesion } from '../utils/plan.js';
import { esDiaValido } from '../utils/validacion.js';

// Plan semanal del usuario: qué entrenamientos hará cada día y cuáles ya completó.
// Se guarda en localStorage para que no se pierda al recargar la página.
export const CLAVE_ALMACEN = 'pulso:plan';

const PlanContext = createContext(null);

function esSesionValida(s) {
  return (
    s !== null &&
    typeof s === 'object' &&
    typeof s.entrenamientoId === 'string' &&
    typeof s.titulo === 'string' &&
    esDiaValido(s.dia) &&
    Number.isFinite(s.duracionMin) &&
    Number.isFinite(s.calorias)
  );
}

// Lee el plan guardado. Si el contenido está dañado o fue modificado a mano, se descarta.
function leerPlan() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_ALMACEN));
    if (!Array.isArray(guardado)) return [];
    return guardado.filter(esSesionValida).map((s) => ({ ...s, clave: claveSesion(s.entrenamientoId, s.dia), completada: s.completada === true }));
  } catch {
    return [];
  }
}

export function PlanProvider({ children }) {
  const [sesiones, setSesiones] = useState(leerPlan);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(sesiones));
    } catch {
      // Sin espacio o sin permiso: el plan sigue funcionando en memoria.
    }
  }, [sesiones]);

  // Devuelve false si el entrenamiento ya estaba ese día (no se duplica).
  const agregarSesion = useCallback(
    (entrenamiento, dia) => {
      const clave = claveSesion(entrenamiento.id, dia);
      if (!esDiaValido(dia) || sesiones.some((s) => s.clave === clave)) return false;
      setSesiones((actuales) => [
        ...actuales,
        {
          clave,
          entrenamientoId: entrenamiento.id,
          titulo: entrenamiento.titulo,
          categoria: entrenamiento.categoria,
          duracionMin: entrenamiento.duracionMin,
          calorias: entrenamiento.calorias,
          dia,
          completada: false,
        },
      ]);
      return true;
    },
    [sesiones],
  );

  const alternarCompletada = useCallback((clave) => {
    setSesiones((actuales) => actuales.map((s) => (s.clave === clave ? { ...s, completada: !s.completada } : s)));
  }, []);

  const quitarSesion = useCallback((clave) => {
    setSesiones((actuales) => actuales.filter((s) => s.clave !== clave));
  }, []);

  const valor = useMemo(() => ({ sesiones, agregarSesion, alternarCompletada, quitarSesion }), [sesiones, agregarSesion, alternarCompletada, quitarSesion]);
  return <PlanContext.Provider value={valor}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const contexto = useContext(PlanContext);
  if (!contexto) throw new Error('usePlan debe usarse dentro de <PlanProvider>');
  return contexto;
}
