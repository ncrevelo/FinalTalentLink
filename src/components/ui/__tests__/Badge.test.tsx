import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { type BadgeProps, Badge, JobTypeBadge, StatusBadge } from '../Badge';

describe('Badge', () => {
  it('renders span by default with variant classes', () => {
    render(<Badge>Activo</Badge>);
    const badge = screen.getByText('Activo');
    expect(badge.tagName).toBe('SPAN');
    expect(badge.className).toContain('bg-purple-50');
  });

  it('acts as button when onClick is provided', () => {
    const handleClick = vi.fn();
    render(<Badge onClick={handleClick}>Eliminar</Badge>);
    const badgeButton = screen.getByRole('button', { name: 'Eliminar' });
    fireEvent.click(badgeButton);
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(badgeButton.className).toContain('cursor-pointer');
  });

  it.each([
    ['success', 'bg-green-100'],
    ['warning', 'bg-yellow-100'],
    ['error', 'bg-red-100'],
    ['info', 'bg-fuchsia-100'],
    ['primary', 'bg-purple-100'],
    ['secondary', 'bg-slate-100']
  ] satisfies Array<[NonNullable<BadgeProps['variant']>, string]>)(
    'applies %s variant classes',
    (variant, expectedClass) => {
      render(<Badge variant={variant}>{variant}</Badge>);
      expect(screen.getByText(variant)).toHaveClass(expectedClass);
    }
  );

  it.each([
    ['sm', 'text-xs'],
    ['md', 'text-sm'],
    ['lg', 'text-base']
  ] satisfies Array<[NonNullable<BadgeProps['size']>, string]>)(
    'applies %s sizing classes',
    (size, expectedClass) => {
      render(<Badge size={size}>{size}</Badge>);
      expect(screen.getByText(size)).toHaveClass(expectedClass);
    }
  );

  it('can render without rounded corners', () => {
    render(<Badge rounded={false}>Square</Badge>);
    expect(screen.getByText('Square')).toHaveClass('rounded');
  });
});

describe('StatusBadge and JobTypeBadge', () => {
  it('maps known statuses and job types', () => {
    render(
      <>
        <StatusBadge status="activo" />
        <JobTypeBadge type="part-time" />
      </>
    );

    expect(screen.getByText('Activo')).toHaveClass('bg-green-100');
    expect(screen.getByText('Medio Tiempo')).toBeInTheDocument();
  });

  it('handles localized and default status fallbacks', () => {
    render(
      <>
        <StatusBadge status="finalizado" />
        <StatusBadge status="eliminado" />
        <StatusBadge status="Desconocido" />
      </>
    );

    expect(screen.getByText('Finalizado')).toHaveClass('bg-slate-100');
    expect(screen.getByText('Eliminado')).toHaveClass('bg-red-100');
    expect(screen.getByText('Desconocido')).toHaveClass('bg-purple-50');
  });

  it('maps additional job types and default fallback', () => {
    render(
      <>
        <JobTypeBadge type="freelance" />
        <JobTypeBadge type="practicas" />
        <JobTypeBadge type="unknown" />
      </>
    );

    expect(screen.getByText('Freelance')).toHaveClass('bg-slate-100');
    expect(screen.getByText('Prácticas')).toHaveClass('bg-fuchsia-100');
    expect(screen.getByText('unknown')).toHaveClass('bg-purple-50');
  });
});
