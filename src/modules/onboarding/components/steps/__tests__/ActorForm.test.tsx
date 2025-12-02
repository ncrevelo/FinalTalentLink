import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import ActorForm from '../ActorForm';
import { ActorCategory, ColombiaDepartment } from '../../../types';

const selectDepartment = (value: string) => {
  const label = screen.getByText('Departamento *');
  const wrapper = label.parentElement;
  if (!wrapper) {
    throw new Error('Department wrapper not found');
  }
  const select = within(wrapper).getByRole('combobox');
  fireEvent.change(select, { target: { value } });
};

const pickFirstCategory = () => {
  const checkbox = screen.getAllByRole('checkbox')[0];
  fireEvent.click(checkbox);
};

describe('ActorForm', () => {
  it('shows validation errors when submitting without required data', () => {
    const onSubmit = vi.fn();
    render(<ActorForm onSubmit={onSubmit} onBack={vi.fn()} loading={false} />);

    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('El nombre es requerido')).toBeInTheDocument();
    expect(screen.getByText('El apellido es requerido')).toBeInTheDocument();
    expect(screen.getByText('El teléfono es requerido')).toBeInTheDocument();
    expect(screen.getByText('El departamento es requerido')).toBeInTheDocument();
    expect(screen.getByText('La ciudad es requerida')).toBeInTheDocument();
    expect(screen.getByText('Selecciona al menos una categoría')).toBeInTheDocument();
  });

  it('submits the form when mandatory fields are provided', async () => {
    const onSubmit = vi.fn();
    render(<ActorForm onSubmit={onSubmit} onBack={vi.fn()} loading={false} />);

    fireEvent.change(screen.getByLabelText('Nombre *'), { target: { value: 'Ana' } });
    fireEvent.change(screen.getByLabelText('Apellido *'), { target: { value: 'Ramírez' } });
    fireEvent.change(screen.getByLabelText('Teléfono *'), { target: { value: '3001234567' } });
    fireEvent.change(screen.getByLabelText('Ciudad *'), { target: { value: 'Medellín' } });
    selectDepartment(ColombiaDepartment.ANTIOQUIA);
    pickFirstCategory();

    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    const payload = onSubmit.mock.calls[0][0];
    expect(payload.firstName).toBe('Ana');
    expect(payload.location.department).toBe(ColombiaDepartment.ANTIOQUIA);
    expect(payload.experience.categories).toContain(ActorCategory.FILM);
  });

  it('fires the back callback when clicking Atrás', () => {
    const onBack = vi.fn();
    render(<ActorForm onSubmit={vi.fn()} onBack={onBack} loading={false} />);

    fireEvent.click(screen.getByRole('button', { name: 'Atrás' }));
    expect(onBack).toHaveBeenCalled();
  });
});
