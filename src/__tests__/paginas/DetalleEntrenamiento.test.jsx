// Detalle (integración REST + GraphQL): ficha, ejercicios, calorías, agregar al plan y errores de cada API.
import { screen, within } from '@testing-library/react';
import { graphql, HttpResponse } from 'msw';
import { setEscenario } from '../../mocks/escenario.js';
import { servidor } from '../../mocks/servidor.js';
import { renderizarApp } from '../apoyo/renderizar.jsx';

describe('Página DetalleEntrenamiento', () => {
  it('combina la ficha REST con la rutina GraphQL', async () => {
    renderizarApp('/entrenamientos/fuerza-tren-superior');
    expect(await screen.findByRole('heading', { level: 1, name: 'Fuerza tren superior' })).toBeInTheDocument();
    expect(screen.getByText('Duración: 45 min')).toBeInTheDocument();
    expect(screen.getByText('Nivel intermedio')).toBeInTheDocument();

    const ejercicios = await screen.findByRole('region', { name: 'Ejercicios' });
    expect(within(ejercicios).getAllByRole('listitem')).toHaveLength(4);
    expect(within(ejercicios).getByText('Press de banca con mancuernas')).toBeInTheDocument();
    expect(within(ejercicios).getByText('4 × 10 repeticiones · descanso 1 min 30 s')).toBeInTheDocument();
    expect(screen.getByTestId('calorias')).toHaveTextContent('260 kcal');
    expect(screen.getByText('Mancuernas, Banco')).toBeInTheDocument();
  });

  it('muestra ejercicios por tiempo y «Sin equipamiento»', async () => {
    renderizarApp('/entrenamientos/estiramientos-post');
    const ejercicios = await screen.findByRole('region', { name: 'Ejercicios' });
    expect(within(ejercicios).getAllByText('2 × 30 s · descanso 10 s')).toHaveLength(3);
    expect(screen.getByText('Sin equipamiento')).toBeInTheDocument();
  });

  it('un ejercicio sin descanso no muestra «descanso»', async () => {
    renderizarApp('/entrenamientos/trote-continuo');
    const ejercicios = await screen.findByRole('region', { name: 'Ejercicios' });
    expect(within(ejercicios).getByText('30 min')).toBeInTheDocument();
  });

  it('agrega el entrenamiento al plan del día elegido y avisa si ya estaba', async () => {
    const { usuario } = renderizarApp('/entrenamientos/hiit-tabata');
    await screen.findByRole('region', { name: 'Ejercicios' });
    await usuario.selectOptions(screen.getByRole('combobox', { name: 'Día de la semana' }), 'miercoles');
    await usuario.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    const aviso = screen.getByText(/Agregado a tu plan del miércoles/);
    expect(aviso.closest('[role="status"]')).toBeInTheDocument();
    expect(screen.getByLabelText('1 sesiones pendientes')).toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    expect(screen.getByText('Ya está en tu plan del miércoles.')).toBeInTheDocument();

    // Tras un aviso de duplicado no se ofrece el enlace; se vuelve a agregar otro día para usarlo.
    expect(screen.queryByRole('link', { name: 'Ver mi plan' })).not.toBeInTheDocument();
    await usuario.selectOptions(screen.getByRole('combobox', { name: 'Día de la semana' }), 'sabado');
    await usuario.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    await usuario.click(screen.getByRole('link', { name: 'Ver mi plan' }));
    expect(await screen.findByRole('heading', { name: 'Mi plan semanal' })).toBeInTheDocument();
  });

  it('un id inexistente muestra «Entrenamiento no encontrado» sin reintentar', async () => {
    renderizarApp('/entrenamientos/maraton');
    expect(await screen.findByRole('alert')).toHaveTextContent('Entrenamiento no encontrado');
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
  });

  it('si falla la API REST permite reintentar', async () => {
    setEscenario('error-rest');
    const { usuario } = renderizarApp('/entrenamientos/yoga-movilidad');
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar el entrenamiento');
    setEscenario('normal');
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Yoga de movilidad' })).toBeInTheDocument();
  });

  it('si falla la API GraphQL mantiene la ficha y permite reintentar la rutina', async () => {
    setEscenario('error-graphql');
    const { usuario } = renderizarApp('/entrenamientos/core-estabilidad');
    expect(await screen.findByRole('heading', { level: 1, name: 'Core y estabilidad' })).toBeInTheDocument();
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar la rutina');
    setEscenario('normal');
    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('region', { name: 'Ejercicios' })).toBeInTheDocument();
  });

  it('si GraphQL no tiene rutina para el entrenamiento lo indica', async () => {
    servidor.use(graphql.query('DetalleEntrenamiento', () => HttpResponse.json({ data: { entrenamiento: null } })));
    renderizarApp('/entrenamientos/trote-continuo');
    expect(await screen.findByText('Este entrenamiento todavía no tiene una rutina publicada.')).toBeInTheDocument();
  });
});
