import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Input } from '../Input';

describe('Input', () => {
  it('links label and input via generated id', () => {
    render(<Input label="Nombre" placeholder="Ingresa tu nombre" helperText="Campo requerido" />);
    const input = screen.getByPlaceholderText('Ingresa tu nombre');
    const label = screen.getByText('Nombre');
    expect(label).toHaveAttribute('for', input.getAttribute('id'));
    expect(screen.getByText('Campo requerido')).toBeInTheDocument();
  });

  it('renders error state', () => {
    render(<Input label="Email" error="Formato inválido" />);
    expect(screen.getByText('Formato inválido')).toBeInTheDocument();
    const input = screen.getByLabelText('Email');
    expect(input.className).toContain('border-red-300');
  });
});
