import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import HirerForm from '../HirerForm';
import { ColombiaDepartment } from '../../../types';

const fillDepartment = (value: string) => {
  const label = screen.getByText('Departamento *');
  const wrapper = label.parentElement;
  if (!wrapper) {
    throw new Error('Department wrapper missing');
  }
  const select = within(wrapper).getByRole('combobox');
  fireEvent.change(select, { target: { value } });
};

describe('HirerForm', () => {
  it('blocks submission when required fields are empty', () => {
    const onSubmit = vi.fn();
    render(<HirerForm onSubmit={onSubmit} onBack={vi.fn()} loading={false} />);

    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('El nombre es requerido')).toBeInTheDocument();
    expect(screen.getByText('El apellido es requerido')).toBeInTheDocument();
    expect(screen.getByText('El teléfono es requerido')).toBeInTheDocument();
    expect(screen.getByText('La ciudad es requerida')).toBeInTheDocument();
    expect(screen.getByText('El departamento es requerido')).toBeInTheDocument();
    expect(screen.getByText('La industria es requerida')).toBeInTheDocument();
    expect(screen.getByText('La descripción es requerida')).toBeInTheDocument();
    expect(screen.getByText('Selecciona al menos un tipo de proyecto')).toBeInTheDocument();
  });

  it('submits company data when all validations pass', async () => {
    const onSubmit = vi.fn();
    render(<HirerForm onSubmit={onSubmit} onBack={vi.fn()} loading={false} />);

    const radios = screen.getAllByRole('radio');
    fireEvent.click(radios[1]);
    await waitFor(() => expect(screen.getByLabelText('Nombre de la Empresa *')).toBeInTheDocument());
    fireEvent.change(screen.getByLabelText('Nombre de la Empresa *'), { target: { value: 'Talent Producer SAS' } });
    fireEvent.change(screen.getByLabelText('Nombre *'), { target: { value: 'Laura' } });
    fireEvent.change(screen.getByLabelText('Apellido *'), { target: { value: 'Castro' } });
    fireEvent.change(screen.getByLabelText('Teléfono *'), { target: { value: '3010002222' } });
    fireEvent.change(screen.getByLabelText('Ciudad *'), { target: { value: 'Bogotá' } });
    fillDepartment(ColombiaDepartment.CUNDINAMARCA);
    fireEvent.change(screen.getByLabelText('Industria *'), { target: { value: 'Producción' } });
    fireEvent.change(screen.getByPlaceholderText(/Describe tu empresa/i), { target: { value: 'Productora enfocada en series' } });

    const projectTypeCheckbox = screen.getAllByRole('checkbox')[0];
    fireEvent.click(projectTypeCheckbox);

    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    const payload = onSubmit.mock.calls[0][0];
    expect(payload.companyName).toBe('Talent Producer SAS');
    expect(payload.location.department).toBe(ColombiaDepartment.CUNDINAMARCA);
    expect(payload.projectTypes.length).toBeGreaterThan(0);
  });
});
