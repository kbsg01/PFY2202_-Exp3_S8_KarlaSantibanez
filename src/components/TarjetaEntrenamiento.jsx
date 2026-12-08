import { Link } from 'react-router-dom';
import InsigniaCategoria from './InsigniaCategoria.jsx';
import { formatearDuracion } from '../utils/formato.js';

export default function TarjetaEntrenamiento({ entrenamiento }) {
  const { id, titulo, duracionMin, categoria, nivel } = entrenamiento;
  return (
    <li className="tarjeta flex flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <InsigniaCategoria categoria={categoria} />
        <span className="text-xs font-medium text-slate-500">{nivel}</span>
      </div>
      <h2 className="mt-3 text-lg font-bold text-pulso-900">{titulo}</h2>
      <p className="mt-1 text-sm text-slate-600">
        Duración: <strong>{formatearDuracion(duracionMin)}</strong>
      </p>
      <Link to={`/entrenamientos/${id}`} className="boton-primario mt-4" aria-label={`Ver detalle de ${titulo}`}>
        Ver detalle
      </Link>
    </li>
  );
}
