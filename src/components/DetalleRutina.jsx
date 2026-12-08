import { useQuery } from '@apollo/client/react';
import { DETALLE_ENTRENAMIENTO } from '../apollo/operaciones.js';
import { ErrorApi } from '../api/errores.js';
import AgregarAlPlan from './AgregarAlPlan.jsx';
import Cargando from './Cargando.jsx';
import MensajeError from './MensajeError.jsx';
import { formatearCarga, formatearNumero, formatearSegundos } from '../utils/formato.js';

// Parte del detalle que viene de la API GraphQL: objetivo, equipamiento, calorías y ejercicios.
export default function DetalleRutina({ entrenamiento }) {
  const { data, loading, error, refetch } = useQuery(DETALLE_ENTRENAMIENTO, { variables: { id: entrenamiento.id }, notifyOnNetworkStatusChange: true });

  if (loading) return <Cargando texto="Cargando ejercicios…" />;
  if (error) return <div className="mt-6"><MensajeError error={new ErrorApi('graphql', error.message)} titulo="No pudimos cargar la rutina" onReintentar={() => refetch()} /></div>;

  const rutina = data.entrenamiento;
  if (!rutina) return <p className="tarjeta mt-6 p-6 text-slate-600">Este entrenamiento todavía no tiene una rutina publicada.</p>;

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
      <section aria-labelledby="titulo-ejercicios" className="tarjeta p-6">
        <h2 id="titulo-ejercicios" className="text-xl font-bold text-pulso-900">
          Ejercicios
        </h2>
        <p className="mt-1 text-sm text-slate-600">{rutina.objetivo}</p>
        <ol className="mt-4 divide-y divide-slate-100">
          {rutina.ejercicios.map((ejercicio) => (
            <li key={ejercicio.id} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
              <span className="font-medium">{ejercicio.nombre}</span>
              <span className="text-sm text-slate-600">
                {formatearCarga(ejercicio)}
                {ejercicio.descansoSegundos > 0 && ` · descanso ${formatearSegundos(ejercicio.descansoSegundos)}`}
              </span>
            </li>
          ))}
        </ol>
      </section>
      <aside className="space-y-4">
        <dl className="tarjeta grid grid-cols-2 gap-4 p-6">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-500">Calorías estimadas</dt>
            <dd className="text-2xl font-extrabold text-pulso-800" data-testid="calorias">
              {formatearNumero(rutina.caloriasEstimadas)} kcal
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-500">Ejercicios</dt>
            <dd className="text-2xl font-extrabold text-pulso-800">{rutina.ejercicios.length}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-xs uppercase tracking-wide text-slate-500">Equipamiento</dt>
            <dd className="text-sm">{rutina.equipamiento.length > 0 ? rutina.equipamiento.join(', ') : 'Sin equipamiento'}</dd>
          </div>
        </dl>
        <AgregarAlPlan entrenamiento={{ ...entrenamiento, calorias: rutina.caloriasEstimadas }} />
      </aside>
    </div>
  );
}
