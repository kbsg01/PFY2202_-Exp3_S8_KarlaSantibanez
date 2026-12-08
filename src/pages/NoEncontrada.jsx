import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <div className="tarjeta mx-auto max-w-lg p-8 text-center">
      <h1 className="text-2xl font-extrabold text-pulso-900">Página no encontrada</h1>
      <p className="mt-2 text-slate-600">La dirección que abriste no existe en Pulso.</p>
      <Link to="/entrenamientos" className="boton-primario mt-5">
        Ver entrenamientos
      </Link>
    </div>
  );
}
