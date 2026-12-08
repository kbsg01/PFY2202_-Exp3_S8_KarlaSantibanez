// Indicador de carga accesible: role="status" hace que el lector de pantalla anuncie el texto.
export default function Cargando({ texto = 'Cargando…' }) {
  return (
    <div role="status" className="flex items-center gap-3 py-8 text-slate-600">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-pulso-500 border-t-transparent" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}
