import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { usePlan } from '../context/PlanContext.jsx';

const ENLACES = [
  { to: '/', etiqueta: 'Inicio', end: true },
  { to: '/entrenamientos', etiqueta: 'Entrenamientos' },
  { to: '/mi-plan', etiqueta: 'Mi plan' },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const botonMenu = useRef(null);
  const { sesiones } = usePlan();
  const pendientes = sesiones.filter((s) => !s.completada).length;

  // Con el menú móvil abierto, Escape lo cierra y devuelve el foco al botón.
  useEffect(() => {
    if (!abierto) return undefined;
    const alPresionar = (evento) => {
      if (evento.key !== 'Escape') return;
      setAbierto(false);
      botonMenu.current?.focus();
    };
    document.addEventListener('keydown', alPresionar);
    return () => document.removeEventListener('keydown', alPresionar);
  }, [abierto]);

  const clase = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-white text-pulso-800' : 'text-pulso-50 hover:bg-pulso-600'
    }`;

  const enlaces = (alElegir) =>
    ENLACES.map((e) => (
      <li key={e.to}>
        <NavLink to={e.to} end={e.end} className={clase} onClick={alElegir}>
          {e.etiqueta}
          {e.to === '/mi-plan' && pendientes > 0 && (
            <span className="rounded-full bg-energia-400 px-2 text-xs font-bold text-pulso-900" aria-label={`${pendientes} sesiones pendientes`}>
              {pendientes}
            </span>
          )}
        </NavLink>
      </li>
    ));

  return (
    <header className="bg-pulso-700 shadow">
      <nav aria-label="Menú principal" className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white" onClick={() => setAbierto(false)}>
            <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="15" fill="#0c4a3e" />
              <path d="M5 17h6l3-7 4 13 3-6h6" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Pulso
          </Link>
          <button
            ref={botonMenu}
            type="button"
            className="rounded-lg p-2 text-white hover:bg-pulso-600 md:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto((a) => !a)}
          >
            <span className="sr-only">{abierto ? 'Cerrar menú' : 'Abrir menú'}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <ul id="menu-escritorio" className="hidden gap-1 md:flex">
            {enlaces()}
          </ul>
        </div>
        {abierto && (
          <ul id="menu-movil" className="flex flex-col gap-1 pb-3 md:hidden">
            {enlaces(() => setAbierto(false))}
          </ul>
        )}
      </nav>
    </header>
  );
}
