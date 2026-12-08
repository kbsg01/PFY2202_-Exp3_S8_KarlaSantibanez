// Página de entrenamientos (integración con la API REST simulada): carga, filtros, búsqueda y errores.
import { screen } from '@testing-library/react';
import { setEscenario } from '../../mocks/escenario.js';
import { renderizarApp } from '../apoyo/renderizar.jsx';

const tarjetas = () => screen.queryAllByRole('link', { name: /^Ver detalle de/ });

describe('Página Entrenamientos', () => {
  it('muestra la carga y después los 8 entrenamientos de la API REST', async () => {
    renderizarApp('/entrenamientos');
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…');
    expect(await screen.findByText('8 entrenamientos')).toBeInTheDocument();
    expect(tarjetas()).toHaveLength(8);
  });

  it('filtra por categoría', async () => {
    const { usuario } = renderizarApp('/entrenamientos');
    await screen.findByText('8 entrenamientos');
    await usuario.selectOptions(screen.getByRole('combobox', { name: 'Categoría' }), 'flexibilidad');
    expect(screen.getByText('2 entrenamientos')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Yoga de movilidad' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'HIIT Tabata' })).not.toBeInTheDocument();
  });

  it('busca sin importar mayúsculas ni tildes, y combina con la categoría', async () => {
    const { usuario } = renderizarApp('/entrenamientos');
    await screen.findByText('8 entrenamientos');
    await usuario.type(screen.getByRole('searchbox', { name: 'Buscar entrenamiento' }), 'GLUTEOS');
    expect(screen.getByText('1 entrenamiento')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Piernas y glúteos' })).toBeInTheDocument();
    await usuario.selectOptions(screen.getByRole('combobox', { name: 'Categoría' }), 'cardio');
    expect(screen.getByText('No hay entrenamientos que coincidan con tu búsqueda.')).toBeInTheDocument();
  });

  it('enviar el formulario de búsqueda no recarga la página', async () => {
    const { usuario } = renderizarApp('/entrenamientos');
    await screen.findByText('8 entrenamientos');
    await usuario.type(screen.getByRole('searchbox', { name: 'Buscar entrenamiento' }), 'core{Enter}');
    expect(screen.getByRole('heading', { name: 'Core y estabilidad' })).toBeInTheDocument();
  });

  it('si la API falla muestra el error y «Reintentar» recupera la lista', async () => {
    setEscenario('error-rest');
    const { usuario } = renderizarApp('/entrenamientos');
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar los entrenamientos');
    expect(tarjetas()).toHaveLength(0);
    setEscenario('normal');
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByText('8 entrenamientos')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
