import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePlan } from '../context/PlanContext.jsx';
import { DIAS, NOMBRE_DIA } from '../utils/validacion.js';

// Formulario para registrar el entrenamiento en un día de la semana.
export default function AgregarAlPlan({ entrenamiento }) {
  const { agregarSesion } = usePlan();
  const [dia, setDia] = useState('lunes');
  const [aviso, setAviso] = useState(null);

  const enviar = (evento) => {
    evento.preventDefault();
    const agregado = agregarSesion(entrenamiento, dia);
    setAviso(
      agregado
        ? { ok: true, texto: `Agregado a tu plan del ${NOMBRE_DIA[dia].toLowerCase()}.` }
        : { ok: false, texto: `Ya está en tu plan del ${NOMBRE_DIA[dia].toLowerCase()}.` },
    );
  };

  return (
    <form className="tarjeta space-y-3 p-6" onSubmit={enviar} aria-labelledby="titulo-agregar">
      <h2 id="titulo-agregar" className="font-bold text-pulso-900">
        Agregar a mi plan
      </h2>
      <label className="block text-sm">
        <span>Día de la semana</span>
        <select className="campo mt-1" value={dia} onChange={(e) => setDia(e.target.value)}>
          {DIAS.map((d) => (
            <option key={d} value={d}>
              {NOMBRE_DIA[d]}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="boton-primario w-full">
        Agregar a mi plan
      </button>
      <p role="status" className={`text-sm ${aviso?.ok === false ? 'text-amber-700' : 'text-pulso-700'}`}>
        {aviso?.texto}{' '}
        {aviso?.ok && (
          <Link to="/mi-plan" className="font-semibold underline">
            Ver mi plan
          </Link>
        )}
      </p>
    </form>
  );
}
