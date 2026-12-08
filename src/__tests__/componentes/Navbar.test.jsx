// Barra de navegación: enlaces, página activa, insignia de sesiones pendientes y menú móvil con teclado.
import { screen, within } from '@testing-library/react';
import Navbar from '../../components/Navbar.jsx';
import { guardarPlan, renderizarCon } from '../apoyo/renderizar.jsx';

const sesion = (id, dia, completada) => ({ entrenamientoId: id, titulo: id, categoria: 'cardio', duracionMin: 30, calorias: 100, dia, completada });

describe('Navbar', () => {
  it('muestra los tres enlaces y marca la página activa', () => {
    renderizarCon(<Navbar />, { ruta: '/entrenamientos' });
    const menu = within(document.getElementById('menu-escritorio'));
    expect(menu.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(menu.getByRole('link', { name: 'Entrenamientos' })).toHaveAttribute('aria-current', 'page');
    expect(menu.getByRole('link', { name: 'Mi plan' })).toBeInTheDocument();
  });

  it('la insignia cuenta solo las sesiones pendientes', () => {
    guardarPlan([sesion('a', 'lunes', false), sesion('b', 'martes', true), sesion('c', 'martes', false)]);
    renderizarCon(<Navbar />);
    expect(screen.getByLabelText('2 sesiones pendientes')).toHaveTextContent('2');
  });

  it('sin sesiones pendientes no hay insignia', () => {
    guardarPlan([sesion('a', 'lunes', true)]);
    renderizarCon(<Navbar />);
    expect(screen.queryByLabelText(/sesiones pendientes/)).not.toBeInTheDocument();
  });

  it('el menú móvil se abre, se cierra al elegir un enlace y se cierra con Escape devolviendo el foco', async () => {
    const { usuario } = renderizarCon(<Navbar />);
    const boton = screen.getByRole('button', { name: 'Abrir menú' });
    expect(boton).toHaveAttribute('aria-controls', 'menu-movil');

    await usuario.keyboard('{Escape}'); // Cerrado: no pasa nada
    await usuario.click(boton);
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute('aria-expanded', 'true');
    await usuario.click(within(document.getElementById('menu-movil')).getByRole('link', { name: 'Mi plan' }));
    expect(document.getElementById('menu-movil')).not.toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Abrir menú' }));
    await usuario.keyboard('a'); // Otra tecla no lo cierra
    expect(document.getElementById('menu-movil')).toBeInTheDocument();
    await usuario.keyboard('{Escape}');
    expect(document.getElementById('menu-movil')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveFocus();
  });

  it('el logo lleva al inicio y cierra el menú', async () => {
    const { usuario } = renderizarCon(<Navbar />, { ruta: '/mi-plan' });
    await usuario.click(screen.getByRole('button', { name: 'Abrir menú' }));
    await usuario.click(screen.getByRole('link', { name: 'Pulso' }));
    expect(document.getElementById('menu-movil')).not.toBeInTheDocument();
  });
});
