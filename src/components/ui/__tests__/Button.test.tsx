import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from '../Button';

describe('Button', () => {
  it('renders children and default variant classes', () => {
    render(<Button>Enviar</Button>);
    const button = screen.getByRole('button', { name: 'Enviar' });
    expect(button).toBeInTheDocument();
    expect(button.className).toContain('bg-gradient-to-r');
  });

  it('respects variant prop', () => {
    render(<Button variant="danger">Eliminar</Button>);
    const button = screen.getByRole('button', { name: 'Eliminar' });
    expect(button.className).toContain('bg-red-600');
  });

  it('shows spinner and disables when loading', () => {
    render(<Button isLoading>Cargando</Button>);
    const button = screen.getByRole('button', { name: /Cargando/i });
    expect(button).toBeDisabled();
    expect(button.querySelector('svg')).not.toBeNull();
  });
});
