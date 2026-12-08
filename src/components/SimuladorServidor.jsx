import { useState } from 'react';
import { useApolloClient } from '@apollo/client/react';
import { ESCENARIOS, getEscenario, setEscenario } from '../mocks/escenario.js';

// Panel para probar los estados de carga y error sin backend real. Al cambiar de escenario se vacía
// la caché de Apollo para que el detalle se vuelva a pedir al servidor simulado.
export default function SimuladorServidor() {
  const [escenario, setEstadoEscenario] = useState(getEscenario);
  const apollo = useApolloClient();

  const cambiar = async (evento) => {
    setEstadoEscenario(setEscenario(evento.target.value));
    await apollo.clearStore();
  };

  return (
    <label className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
      <span>Simulador del servidor (mock)</span>
      <select className="campo w-auto py-1 text-xs" value={escenario} onChange={cambiar}>
        {ESCENARIOS.map((e) => (
          <option key={e.id} value={e.id}>
            {e.nombre}
          </option>
        ))}
      </select>
    </label>
  );
}
