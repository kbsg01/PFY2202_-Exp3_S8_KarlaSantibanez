// Componentes de presentación: carga, error con o sin reintento, insignia de categoría, tarjeta y simulador.
import { screen } from '@testing-library/react';
import { ErrorApi } from '../../api/errores.js';
import Cargando from '../../components/Cargando.jsx';
import InsigniaCategoria from '../../components/InsigniaCategoria.jsx';
import MensajeError from '../../components/MensajeError.jsx';
import SimuladorServidor from '../../components/SimuladorServidor.jsx';
import TarjetaEntrenamiento from '../../components/TarjetaEntrenamiento.jsx';
import { getEscenario } from '../../mocks/escenario.js';
import { renderizarCon } from '../apoyo/renderizar.jsx';

describe('Cargando', () => {
  it('se anuncia como estado con texto por defecto o propio', () => {
    renderizarCon(<Cargando />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
    renderizarCon(<Cargando texto="Cargando ejercicios…" />);
    expect(screen.getByText('Cargando ejercicios…')).toBeInTheDocument();
  });
});

describe('MensajeError', () => {
  it('con un error reintentable muestra «Reintentar» y lo ejecuta', async () => {
    const onReintentar = jest.fn();
    const { usuario } = renderizarCon(<MensajeError error={new ErrorApi('servidor', 'x', 500)} onReintentar={onReintentar} />);
    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos cargar la información');
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('link', { name: 'Ver todos los entrenamientos' })).toHaveAttribute('href', '/entrenamientos');
  });

  it('un 404 o la falta de función no ofrecen reintentar', () => {
    renderizarCon(<MensajeError error={new ErrorApi('no-encontrado', 'x', 404)} onReintentar={() => {}} titulo="No está" />);
    renderizarCon(<MensajeError error={new ErrorApi('red', 'x')} />);
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
    expect(screen.getByText('No está')).toBeInTheDocument();
  });
});

describe('InsigniaCategoria', () => {
  it('muestra el nombre de la categoría y un estilo neutro para una desconocida', () => {
    renderizarCon(<InsigniaCategoria categoria="flexibilidad" />);
    renderizarCon(<InsigniaCategoria categoria="pilates" />);
    expect(screen.getByText('Flexibilidad')).toHaveClass('bg-violet-100');
    expect(screen.getByText('pilates')).toHaveClass('bg-slate-100');
  });
});

describe('TarjetaEntrenamiento', () => {
  it('muestra título, duración, categoría y nivel, y enlaza al detalle', () => {
    renderizarCon(
      <ul>
        <TarjetaEntrenamiento entrenamiento={{ id: 'hiit-tabata', titulo: 'HIIT Tabata', duracionMin: 20, categoria: 'hiit', nivel: 'Avanzado' }} />
      </ul>,
    );
    expect(screen.getByRole('heading', { name: 'HIIT Tabata' })).toBeInTheDocument();
    expect(screen.getByText('20 min')).toBeInTheDocument();
    expect(screen.getByText('HIIT')).toBeInTheDocument();
    expect(screen.getByText('Avanzado')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver detalle de HIIT Tabata' })).toHaveAttribute('href', '/entrenamientos/hiit-tabata');
  });
});

describe('SimuladorServidor', () => {
  it('cambia el escenario del mock', async () => {
    const { usuario } = renderizarCon(<SimuladorServidor />);
    const selector = screen.getByRole('combobox', { name: 'Simulador del servidor (mock)' });
    expect(selector).toHaveValue('normal');
    await usuario.selectOptions(selector, 'error-graphql');
    expect(selector).toHaveValue('error-graphql');
    expect(getEscenario()).toBe('error-graphql');
  });
});
