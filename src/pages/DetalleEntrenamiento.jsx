import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { obtenerEntrenamiento } from '../api/entrenamientos.js';
import Cargando from '../components/Cargando.jsx';
import InsigniaCategoria from '../components/InsigniaCategoria.jsx';
import MensajeError from '../components/MensajeError.jsx';
import DetalleRutina from '../components/DetalleRutina.jsx';
import { useConsulta } from '../hooks/useConsulta.js';
import { formatearDuracion } from '../utils/formato.js';

// Detalle de un entrenamiento: la ficha básica llega por REST y la rutina (ejercicios) por GraphQL.
export default function DetalleEntrenamiento() {
  const { id } = useParams();
  const consultar = useCallback(() => obtenerEntrenamiento(id), [id]);
  const { datos: entrenamiento, cargando, error, reintentar } = useConsulta(id, consultar);

  return (
    <div>
      <Link to="/entrenamientos" className="text-sm font-medium text-pulso-600 hover:underline">
        ← Volver a entrenamientos
      </Link>
      <div className="mt-4">
        {cargando && <Cargando texto="Cargando entrenamiento…" />}
        {error && <MensajeError error={error} titulo={error.tipo === 'no-encontrado' ? 'Entrenamiento no encontrado' : 'No pudimos cargar el entrenamiento'} onReintentar={reintentar} />}
        {entrenamiento && (
          <article>
            <header className="tarjeta p-6">
              <div className="flex flex-wrap items-center gap-2">
                <InsigniaCategoria categoria={entrenamiento.categoria} />
                <span className="text-sm text-slate-500">Nivel {entrenamiento.nivel.toLowerCase()}</span>
              </div>
              <h1 className="mt-2 text-3xl font-extrabold text-pulso-900">{entrenamiento.titulo}</h1>
              <p className="mt-1 text-slate-600">Duración: {formatearDuracion(entrenamiento.duracionMin)}</p>
            </header>
            <DetalleRutina entrenamiento={entrenamiento} />
          </article>
        )}
      </div>
    </div>
  );
}
