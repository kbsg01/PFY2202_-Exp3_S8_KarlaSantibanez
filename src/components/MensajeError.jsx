import { Link } from 'react-router-dom';
import { esReintentable, mensajeDeError } from '../api/errores.js';

// Mensaje de error con «Reintentar» cuando tiene sentido (un 404 no se arregla reintentando).
export default function MensajeError({ error, titulo = 'No pudimos cargar la información', onReintentar }) {
  const reintentable = esReintentable(error) && Boolean(onReintentar);
  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800">
      <p className="font-semibold">{titulo}</p>
      <p className="mt-1 text-sm">{mensajeDeError(error)}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {reintentable && (
          <button type="button" className="boton-primario bg-red-700 hover:bg-red-800" onClick={onReintentar}>
            Reintentar
          </button>
        )}
        <Link to="/entrenamientos" className="boton-secundario border-red-700 text-red-700 hover:bg-red-100">
          Ver todos los entrenamientos
        </Link>
      </div>
    </div>
  );
}
