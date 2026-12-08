// Navegación de la app completa: inicio, enlace al catálogo, flujo hasta el plan y página 404.
import { screen } from '@testing-library/react';
import { renderizarApp } from '../apoyo/renderizar.jsx';

describe('Navegación', () => {
  it('el inicio explica la app y lleva a los entrenamientos', async () => {
    const { usuario } = renderizarApp('/');
    expect(screen.getByRole('heading', { level: 1, name: 'Arma tu plan y sigue tu progreso' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').filter((li) => li.textContent.startsWith('Paso'))).toHaveLength(3);
    await usuario.click(screen.getByRole('link', { name: 'Ver entrenamientos' }));
    expect(await screen.findByText('8 entrenamientos')).toBeInTheDocument();
  });

  it('flujo completo: catálogo → detalle → agregar → Mi plan → completar', async () => {
    const { usuario } = renderizarApp('/entrenamientos');
    await usuario.click(await screen.findByRole('link', { name: 'Ver detalle de Intervalos en bicicleta' }));
    await screen.findByRole('region', { name: 'Ejercicios' });
    await usuario.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    await usuario.click(screen.getByRole('link', { name: 'Ver mi plan' }));
    await usuario.click(screen.getByRole('checkbox', { name: /Intervalos en bicicleta \(Lunes\)/ }));
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    // Con la única sesión completada, las calorías quemadas igualan a las planificadas.
    expect(screen.getAllByText('320 kcal', { selector: 'dd' })).toHaveLength(2);
  });

  it('una ruta desconocida muestra la página 404', async () => {
    const { usuario } = renderizarApp('/no-existe');
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    await usuario.click(screen.getByRole('link', { name: 'Ver entrenamientos' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument();
  });
});
