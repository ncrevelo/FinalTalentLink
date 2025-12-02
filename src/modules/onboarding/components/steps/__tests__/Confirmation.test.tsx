import React from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import Confirmation from '../Confirmation';
import { UserRole } from '../../../types';

const mockPush = vi.fn();
const mockRefresh = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush })
}));

vi.mock('@/modules/auth/hooks/useAuth', () => ({
  useAuth: () => ({ refreshOnboardingStatus: mockRefresh })
}));

describe('Confirmation', () => {
  beforeEach(() => {
    mockPush.mockReset();
    mockRefresh.mockReset();
  });

  it('renders role-specific benefits and next steps', () => {
    render(<Confirmation role={UserRole.ACTOR} onComplete={vi.fn()} />);

    expect(screen.getByText('Actor/Talento')).toBeInTheDocument();
    expect(screen.getByText('Recibe ofertas de trabajo directamente')).toBeInTheDocument();
    expect(screen.getByText('Próximos pasos recomendados')).toBeInTheDocument();
  });

  it('refreshes onboarding status and navigates to dashboard when clicking the action button', async () => {
    mockRefresh.mockResolvedValueOnce(undefined);
    vi.useFakeTimers();

    render(<Confirmation role={UserRole.HIRER} onComplete={vi.fn()} />);

    const actionButton = screen.getByRole('button', { name: 'Ir a TalentLink' });
    fireEvent.click(actionButton);
    expect(actionButton).toBeDisabled();

    await act(async () => {
      await vi.runOnlyPendingTimersAsync();
    });
    await Promise.resolve();

    expect(mockRefresh).toHaveBeenCalledTimes(1);
    expect(mockPush).toHaveBeenCalledWith('/dashboard');

    vi.useRealTimers();
  });

  it('still navigates when refreshing onboarding status fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockRefresh.mockRejectedValueOnce(new Error('boom'));
    vi.useFakeTimers();

    render(<Confirmation role={UserRole.ACTOR} onComplete={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ir a TalentLink' }));

    await act(async () => {
      await vi.runOnlyPendingTimersAsync();
    });
    await Promise.resolve();

    expect(mockPush).toHaveBeenCalledWith('/dashboard');
    expect(mockRefresh).toHaveBeenCalled();

    vi.useRealTimers();
    consoleSpy.mockRestore();
  });
});
