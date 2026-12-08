// Mi plan: estado vacío, resumen de la semana, completar sesiones (progreso) y quitar sesiones.
import { screen, within } from '@testing-library/react';
import { guardarPlan, renderizarApp } from '../apoyo/renderizar.jsx';

const PLAN = [
  { entrenamientoId: 'trote-continuo', titulo: 'Trote continuo', categoria: 'cardio', duracionMin: 40, calorias: 380, dia: 'miercoles', completada: false },
  { entrenamientoId: 'yoga-movilidad', titulo: 'Yoga de movilidad', categoria: 'flexibilidad', duracionMin: 25, calorias: 110, dia: 'lunes', completada: true },
  { entrenamientoId: 'hiit-tabata', titulo: 'HIIT Tabata', categoria: 'hiit', duracionMin: 20, calorias: 290, dia: 'miercoles', completada: false },
];

describe('Página MiPlan', () => {
  it('sin sesiones invita a elegir entrenamientos', async () => {
    const { usuario } = renderizarApp('/mi-plan');
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument();
    await usuario.click(screen.getByRole('link', { name: 'Elegir entrenamientos' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument();
  });

  it('agrupa por día en orden y resume la semana', () => {
    guardarPlan(PLAN);
    renderizarApp('/mi-plan');
    const dias = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(dias).toEqual(['Resumen de la semana', 'Lunes', 'Miércoles']);
    expect(screen.getByText('1 de 3')).toBeInTheDocument(); // Sesiones completadas
    expect(screen.getByText('25 de 85')).toBeInTheDocument(); // Minutos
    expect(screen.getByText('110 kcal')).toBeInTheDocument(); // Quemadas
    expect(screen.getByText('780 kcal')).toBeInTheDocument(); // Planificadas
    expect(screen.getByRole('progressbar', { name: 'Progreso de la semana' })).toHaveAttribute('aria-valuenow', '33');
  });

  it('marcar una sesión como completada actualiza el progreso y la insignia', async () => {
    guardarPlan(PLAN);
    const { usuario } = renderizarApp('/mi-plan');
    expect(screen.getByLabelText('2 sesiones pendientes')).toBeInTheDocument();
    await usuario.click(screen.getByRole('checkbox', { name: /Trote continuo \(Miércoles\)/ }));
    expect(screen.getByRole('checkbox', { name: /Trote continuo/ })).toBeChecked();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '67');
    expect(screen.getByLabelText('1 sesiones pendientes')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('pulso:plan')).find((s) => s.entrenamientoId === 'trote-continuo').completada).toBe(true);
  });

  it('quitar sesiones las saca del plan hasta dejarlo vacío', async () => {
    guardarPlan(PLAN.slice(0, 2));
    const { usuario } = renderizarApp('/mi-plan');
    const miercoles = screen.getByRole('region', { name: 'Miércoles' });
    await usuario.click(within(miercoles).getByRole('button', { name: 'Quitar Trote continuo del miércoles' }));
    expect(screen.queryByRole('region', { name: 'Miércoles' })).not.toBeInTheDocument();
    await usuario.click(screen.getByRole('button', { name: 'Quitar Yoga de movilidad del lunes' }));
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument();
  });
});
