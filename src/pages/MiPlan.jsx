import { Link } from 'react-router-dom';
import InsigniaCategoria from '../components/InsigniaCategoria.jsx';
import { usePlan } from '../context/PlanContext.jsx';
import { formatearDuracion, formatearNumero } from '../utils/formato.js';
import { agruparPorDia, resumirPlan } from '../utils/plan.js';
import { NOMBRE_DIA } from '../utils/validacion.js';

export default function MiPlan() {
  const { sesiones, alternarCompletada, quitarSesion } = usePlan();

  if (sesiones.length === 0) {
    return (
      <div className="tarjeta mx-auto max-w-lg p-8 text-center">
        <h1 className="text-2xl font-extrabold text-pulso-900">Tu plan está vacío</h1>
        <p className="mt-2 text-slate-600">Agrega entrenamientos a los días de la semana para empezar a registrar tu avance.</p>
        <Link to="/entrenamientos" className="boton-primario mt-5">
          Elegir entrenamientos
        </Link>
      </div>
    );
  }

  const resumen = resumirPlan(sesiones);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold text-pulso-900">Mi plan semanal</h1>

      <section aria-labelledby="titulo-resumen" className="tarjeta p-6">
        <h2 id="titulo-resumen" className="sr-only">
          Resumen de la semana
        </h2>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Dato etiqueta="Sesiones completadas" valor={`${resumen.completadas} de ${resumen.sesiones}`} />
          <Dato etiqueta="Minutos completados" valor={`${resumen.minutosCompletados} de ${resumen.minutos}`} />
          <Dato etiqueta="Calorías quemadas" valor={`${formatearNumero(resumen.caloriasQuemadas)} kcal`} />
          <Dato etiqueta="Calorías planificadas" valor={`${formatearNumero(resumen.calorias)} kcal`} />
        </dl>
        <div className="mt-5">
          <div className="flex justify-between text-sm">
            <span id="etiqueta-progreso">Progreso de la semana</span>
            <span>{resumen.progreso} %</span>
          </div>
          <div role="progressbar" aria-labelledby="etiqueta-progreso" aria-valuemin={0} aria-valuemax={100} aria-valuenow={resumen.progreso} className="mt-1 h-3 overflow-hidden rounded-full bg-pulso-100">
            <div className="h-full rounded-full bg-pulso-500 transition-all" style={{ width: `${resumen.progreso}%` }} />
          </div>
        </div>
      </section>

      {agruparPorDia(sesiones).map(({ dia, sesiones: delDia }) => (
        <section key={dia} aria-labelledby={`dia-${dia}`}>
          <h2 id={`dia-${dia}`} className="text-lg font-bold text-pulso-800">
            {NOMBRE_DIA[dia]}
          </h2>
          <ul className="mt-2 space-y-2">
            {delDia.map((s) => (
              <li key={s.clave} className={`tarjeta flex flex-wrap items-center gap-3 p-4 ${s.completada ? 'bg-pulso-50' : ''}`}>
                <input
                  id={`completar-${s.clave}`}
                  type="checkbox"
                  className="h-5 w-5 accent-pulso-600"
                  checked={s.completada}
                  onChange={() => alternarCompletada(s.clave)}
                />
                <label htmlFor={`completar-${s.clave}`} className="flex-1 cursor-pointer">
                  <span className={`font-semibold ${s.completada ? 'text-slate-500 line-through' : ''}`}>{s.titulo}</span>
                  <span className="sr-only"> ({NOMBRE_DIA[dia]}): marcar como completado</span>
                  <span className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                    <InsigniaCategoria categoria={s.categoria} />
                    {formatearDuracion(s.duracionMin)} · {formatearNumero(s.calorias)} kcal
                  </span>
                </label>
                <button type="button" className="text-sm font-medium text-red-700 hover:underline" onClick={() => quitarSesion(s.clave)} aria-label={`Quitar ${s.titulo} del ${NOMBRE_DIA[dia].toLowerCase()}`}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Dato({ etiqueta, valor }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500">{etiqueta}</dt>
      <dd className="text-xl font-extrabold text-pulso-800">{valor}</dd>
    </div>
  );
}
