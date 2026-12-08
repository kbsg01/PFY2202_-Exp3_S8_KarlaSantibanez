import { Link } from 'react-router-dom';

const PASOS = [
  { titulo: 'Explora', texto: 'Revisa los entrenamientos por categoría: cardio, fuerza, flexibilidad o HIIT.' },
  { titulo: 'Planifica', texto: 'Abre el detalle con sus ejercicios y agrégalo al día de la semana que prefieras.' },
  { titulo: 'Sigue tu avance', texto: 'Marca cada sesión como completada y mira los minutos y calorías de la semana.' },
];

export default function Inicio() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-gradient-to-br from-pulso-700 to-pulso-900 p-8 text-white shadow-lg sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-energia-300">Tu semana de entrenamiento</p>
        <h1 className="mt-2 max-w-xl text-3xl font-extrabold sm:text-4xl">Arma tu plan y sigue tu progreso</h1>
        <p className="mt-3 max-w-xl text-pulso-100">
          Elige entrenamientos, revisa sus ejercicios y repeticiones, y registra lo que completas cada día.
        </p>
        <Link to="/entrenamientos" className="mt-6 inline-flex rounded-lg bg-energia-400 px-5 py-2.5 font-semibold text-pulso-900 hover:bg-energia-300">
          Ver entrenamientos
        </Link>
      </section>
      <section aria-labelledby="como-funciona">
        <h2 id="como-funciona" className="text-xl font-bold text-pulso-900">
          ¿Cómo funciona?
        </h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {PASOS.map((paso, i) => (
            <li key={paso.titulo} className="tarjeta p-5">
              <span className="text-sm font-bold text-pulso-500">Paso {i + 1}</span>
              <h3 className="mt-1 font-semibold">{paso.titulo}</h3>
              <p className="mt-1 text-sm text-slate-600">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
