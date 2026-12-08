import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

// Consulta REST con estados de carga y error, y un «reintentar».
// `clave` identifica la consulta: si cambia (por ejemplo, otro id en la URL) se vuelve a consultar.
export function useConsulta(clave, consultar) {
  const [estado, setEstado] = useState({ datos: null, cargando: true, error: null });
  const [claveActual, setClaveActual] = useState(clave);
  const [intento, setIntento] = useState(0);
  const consultarRef = useRef(consultar);

  // Guarda la última función de consulta después de cada render (no se escribe un ref durante el render).
  useLayoutEffect(() => {
    consultarRef.current = consultar;
  });

  // Si cambia la clave, el estado vuelve a «cargando» durante el render, sin un setState extra en el efecto.
  if (clave !== claveActual) {
    setClaveActual(clave);
    setEstado({ datos: null, cargando: true, error: null });
  }

  useEffect(() => {
    let vigente = true; // Ignora respuestas que llegan después de cambiar de clave o desmontar
    consultarRef.current()
      .then((datos) => vigente && setEstado({ datos, cargando: false, error: null }))
      .catch((error) => vigente && setEstado({ datos: null, cargando: false, error }));
    return () => {
      vigente = false;
    };
  }, [clave, intento]);

  const reintentar = useCallback(() => {
    setEstado({ datos: null, cargando: true, error: null });
    setIntento((n) => n + 1);
  }, []);

  return { ...estado, reintentar };
}
