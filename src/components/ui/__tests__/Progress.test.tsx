import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CircularProgress, Progress, StepProgress } from '../Progress';

describe('Progress', () => {
  it('renders label and percentage when showLabel enabled', () => {
    render(<Progress value={50} showLabel label="Avance" />);
    expect(screen.getByText('Avance')).toBeInTheDocument();
    expect(screen.getByText('50%')).toBeInTheDocument();
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveStyle({ width: '50%' });
  });

  it('clamps values and toggles animation classes', () => {
    render(<Progress value={150} size="lg" variant="success" animated />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveStyle({ width: '100%' });
    expect(bar).toHaveClass('bg-green-600');
    expect(bar.className).toContain('transition-all');
  });

  it('supports negative values and small size class', () => {
    render(<Progress value={-20} size="sm" variant="error" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveStyle({ width: '0%' });
    expect(bar).toHaveClass('bg-red-600');
  });

  it('renders default label when only showLabel is provided', () => {
    render(<Progress value={30} showLabel />);
    expect(screen.getByText('Progreso')).toBeInTheDocument();
    expect(screen.getByText('30%')).toBeInTheDocument();
  });

  it('renders custom label without percentage when showLabel is false', () => {
    render(<Progress value={40} label="Carga" />);
    expect(screen.getByText('Carga')).toBeInTheDocument();
    expect(screen.queryByText('40%')).not.toBeInTheDocument();
  });

  it.each([
    ['warning', 'bg-yellow-500'],
    ['info', 'bg-purple-500']
  ] as const)('applies %s variant class', (variant, expectedClass) => {
    render(<Progress value={60} variant={variant} />);
    expect(screen.getByRole('progressbar')).toHaveClass(expectedClass);
  });
});

describe('CircularProgress', () => {
  it('computes stroke offset based on value', () => {
    render(<CircularProgress value={25} max={100} showLabel={false} />);
    const circle = document.querySelector('svg circle:nth-of-type(2)');
    expect(circle).not.toBeNull();
    const strokeDashoffset = circle?.getAttribute('stroke-dashoffset');
    expect(Number(strokeDashoffset)).toBeGreaterThan(0);
  });

  it('renders center label and respects variant colors', () => {
    render(<CircularProgress value={80} variant="warning" label="Tiempo" />);
    const circle = document.querySelector('svg circle:nth-of-type(2)');
    expect(circle?.getAttribute('stroke')).toBe('#f59e0b');
    expect(screen.getByText('80%')).toBeInTheDocument();
    expect(screen.getByText('Tiempo')).toBeInTheDocument();
  });
});

describe('StepProgress', () => {
  it('marks completed and active steps', () => {
    render(<StepProgress steps={['Datos', 'Revisión', 'Confirmar']} currentStep={1} />);
    expect(screen.getByText('Datos')).toBeInTheDocument();
    expect(screen.getByText('Revisión')).toBeInTheDocument();
    const activeStep = screen.getByTestId('step-node-1');
    expect(activeStep.className).toContain('bg-purple-600');
  });

  it('applies variant colors for success flow', () => {
    render(
      <StepProgress
        steps={['Inicio', 'Datos', 'Confirmar']}
        currentStep={2}
        variant="success"
      />
    );

    const completedNode = screen.getByTestId('step-node-0');
    const connectingLine = document.querySelector('[class*="flex-1 h-0.5"]');
    expect(completedNode.className).toContain('bg-green-600');
    expect(connectingLine?.className).toContain('bg-green-600');
  });
});
