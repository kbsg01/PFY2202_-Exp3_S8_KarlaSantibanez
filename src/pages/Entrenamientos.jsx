import { useMemo, useState } from 'react';
import { listarEntrenamientos } from '../api/entrenamientos.js';
import Cargando from '../components/Cargando.jsx';
import MensajeError from '../components/MensajeError.jsx';
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento.jsx';
import { useConsulta } from '../hooks/useConsulta.js';
import { CATEGORIAS } from '../mocks/datos.js';

// Ignora mayúsculas y tildes al buscar («fuerza» encuentra «Fuerza», «gluteos» encuentra «glúteos»).
const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export default function Entrenamientos() {
  const { datos, cargando, error, reintentar } = useConsulta('entrenamientos', listarEntrenamientos);
  const [categoria, setCategoria] = useState('todas');
  const [busqueda, setBusqueda] = useState('');

  const visibles = useMemo(() => {
    const texto = normalizar(busqueda);
    return (datos ?? []).filter((e) => (categoria === 'todas' || e.categoria === categoria) && normalizar(e.titulo).includes(texto));
  }, [datos, categoria, busqueda]);

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-pulso-900">Entrenamientos</h1>
      <p className="mt-1 text-slate-600">Elige uno para ver sus ejercicios y agregarlo a tu plan.</p>

      <form className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <span className="sr-only">Buscar entrenamiento</span>
          <input type="search" className="campo" placeholder="Buscar por nombre…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <span>Categoría</span>
          <select className="campo w-auto" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="todas">Todas</option>
            {CATEGORIAS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </label>
      </form>

      <div className="mt-6">
        {cargando && <Cargando texto="Cargando entrenamientos…" />}
        {error && <MensajeError error={error} titulo="No pudimos cargar los entrenamientos" onReintentar={reintentar} />}
        {datos && (
          <>
            <p className="mb-3 text-sm text-slate-600" aria-live="polite">
              {visibles.length === 1 ? '1 entrenamiento' : `${visibles.length} entrenamientos`}
            </p>
            {visibles.length === 0 ? (
              <p className="tarjeta p-6 text-center text-slate-600">No hay entrenamientos que coincidan con tu búsqueda.</p>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibles.map((e) => (
                  <TarjetaEntrenamiento key={e.id} entrenamiento={e} />
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
