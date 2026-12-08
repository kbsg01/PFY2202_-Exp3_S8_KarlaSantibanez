import { HashRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SimuladorServidor from './components/SimuladorServidor.jsx';
import DetalleEntrenamiento from './pages/DetalleEntrenamiento.jsx';
import Entrenamientos from './pages/Entrenamientos.jsx';
import Inicio from './pages/Inicio.jsx';
import MiPlan from './pages/MiPlan.jsx';
import NoEncontrada from './pages/NoEncontrada.jsx';

// HashRouter: las rutas funcionan en GitHub Pages sin configurar el servidor.
export default function App() {
  return (
    <HashRouter>
      <div className="flex min-h-screen flex-col">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/entrenamientos" element={<Entrenamientos />} />
            <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
            <Route path="/mi-plan" element={<MiPlan />} />
            <Route path="*" element={<NoEncontrada />} />
          </Routes>
        </main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:px-6">
            <p>Pulso · Proyecto académico PFY2202. Datos simulados con MSW (REST y GraphQL).</p>
            <SimuladorServidor />
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}
