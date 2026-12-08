import { nombreCategoria } from '../utils/formato.js';

const COLORES = {
  cardio: 'bg-rose-100 text-rose-800',
  fuerza: 'bg-sky-100 text-sky-800',
  flexibilidad: 'bg-violet-100 text-violet-800',
  hiit: 'bg-amber-100 text-amber-900',
};

export default function InsigniaCategoria({ categoria }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${COLORES[categoria] ?? 'bg-slate-100 text-slate-700'}`}>{nombreCategoria(categoria)}</span>;
}
