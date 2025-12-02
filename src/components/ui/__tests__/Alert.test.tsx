import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Alert } from '../Alert';

describe('Alert', () => {
  it('shows title and message', () => {
    render(<Alert type="success" title="Listo" message="Se guardó" />);
    expect(screen.getByText('Listo')).toBeInTheDocument();
    const alert = screen.getByRole('alert');
    expect(alert.className).toContain('bg-green-50');
  });

  it('calls onClose when dismiss button pressed', () => {
    const onClose = vi.fn();
    render(<Alert type="error" message="Oops" onClose={onClose} />);
    const button = screen.getByRole('button', { name: /dismiss/i });
    fireEvent.click(button);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
