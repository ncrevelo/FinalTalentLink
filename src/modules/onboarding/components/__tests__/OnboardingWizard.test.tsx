import React from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OnboardingWizard from '../OnboardingWizard';
import { useAuth } from '@/modules/auth/hooks/useAuth';
import { AuthContextType } from '@/modules/auth/types';
import { useOnboarding } from '@/modules/onboarding/hooks/useOnboarding';
import { UserRole } from '@/modules/onboarding/types';

const mockPush = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush })
}));

vi.mock('@/modules/auth/hooks/useAuth', () => ({
  useAuth: vi.fn()
}));

vi.mock('@/modules/onboarding/hooks/useOnboarding', () => ({
  useOnboarding: vi.fn()
}));

vi.mock('@/modules/onboarding/components/steps/RoleSelection', () => ({
  __esModule: true,
  default: ({ onRoleSelect }: { onRoleSelect: (role: UserRole) => void }) => (
    <button onClick={() => onRoleSelect(UserRole.ACTOR)}>Elegir Actor</button>
  )
}));

vi.mock('@/modules/onboarding/components/steps/ActorForm', () => ({
  __esModule: true,
  default: ({ onSubmit, onBack, loading }: any) => (
    <div>
      <span>Actor Form {loading ? 'loading' : 'ready'}</span>
      <button onClick={() => onSubmit({ demo: true })}>Enviar Actor</button>
      <button onClick={onBack}>Volver</button>
    </div>
  )
}));

vi.mock('@/modules/onboarding/components/steps/HirerForm', () => ({
  __esModule: true,
  default: ({ onSubmit }: any) => (
    <button onClick={() => onSubmit({ company: 'Demo' })}>Enviar Hirer</button>
  )
}));

vi.mock('@/modules/onboarding/components/steps/Confirmation', () => ({
  __esModule: true,
  default: ({ onComplete }: any) => (
    <button onClick={onComplete}>Finalizar</button>
  )
}));

const mockedUseAuth = vi.mocked(useAuth);
const mockedUseOnboarding = vi.mocked(useOnboarding);

const createAuthContext = (overrides: Partial<AuthContextType>): AuthContextType => ({
  user: null,
  userProfile: null,
  loading: false,
  needsOnboarding: false,
  signIn: vi.fn(),
  signUp: vi.fn(),
  signInWithGoogle: vi.fn(),
  signOut: vi.fn(),
  resetPassword: vi.fn(),
  refreshOnboardingStatus: vi.fn(),
  ...overrides
});

type OnboardingHookState = {
  loading: boolean;
  error: string | null;
  currentStep: number;
  selectedRole: UserRole | null;
  setSelectedRole: (role: UserRole) => void;
  nextStep: () => void;
  previousStep: () => void;
  submitOnboarding: (data: any) => Promise<void>;
  clearError: () => void;
};

const createOnboardingState = (overrides: Partial<OnboardingHookState> = {}): OnboardingHookState => ({
  loading: false,
  error: null,
  currentStep: 1,
  selectedRole: null,
  setSelectedRole: vi.fn(),
  nextStep: vi.fn(),
  previousStep: vi.fn(),
  submitOnboarding: vi.fn().mockResolvedValue(undefined),
  clearError: vi.fn(),
  ...overrides
});

const demoUser = { uid: 'user-123', email: 'demo@talent.com' } as any;

describe('OnboardingWizard', () => {
  beforeEach(() => {
    mockPush.mockReset();
    mockedUseAuth.mockReset();
    mockedUseOnboarding.mockReset();
  });

  it('redirects to login when user is missing', () => {
    mockedUseAuth.mockReturnValue(createAuthContext({ user: null }));
    mockedUseOnboarding.mockReturnValue(createOnboardingState());

    render(<OnboardingWizard />);
    expect(mockPush).toHaveBeenCalledWith('/auth/login');
  });

  it('allows role selection on step 1', () => {
    const setSelectedRole = vi.fn();
    const nextStep = vi.fn();
    mockedUseAuth.mockReturnValue(createAuthContext({ user: demoUser }));
    mockedUseOnboarding.mockReturnValue(createOnboardingState({ setSelectedRole, nextStep }));

    render(<OnboardingWizard />);

    fireEvent.click(screen.getByText('Elegir Actor'));
    expect(setSelectedRole).toHaveBeenCalledWith(UserRole.ACTOR);
    expect(nextStep).toHaveBeenCalled();
  });

  it('submits actor form on step 2', async () => {
    const submitOnboarding = vi.fn().mockResolvedValue(undefined);
    const nextStep = vi.fn();
    mockedUseAuth.mockReturnValue(createAuthContext({ user: demoUser }));
    mockedUseOnboarding.mockReturnValue(
      createOnboardingState({
        currentStep: 2,
        selectedRole: UserRole.ACTOR,
        submitOnboarding,
        nextStep
      })
    );

    render(<OnboardingWizard />);
    fireEvent.click(screen.getByText('Enviar Actor'));

    await waitFor(() => {
      expect(submitOnboarding).toHaveBeenCalled();
      expect(nextStep).toHaveBeenCalled();
    });
  });

  it('renders confirmation step and navigates to dashboard', () => {
    mockedUseAuth.mockReturnValue(createAuthContext({ user: demoUser }));
    mockedUseOnboarding.mockReturnValue(
      createOnboardingState({ currentStep: 3, selectedRole: UserRole.ACTOR })
    );

    render(<OnboardingWizard />);
    fireEvent.click(screen.getByText('Finalizar'));
    expect(mockPush).toHaveBeenCalledWith('/dashboard');
  });

  it('displays error banner and clears it on close', () => {
    const clearError = vi.fn();
    mockedUseAuth.mockReturnValue(createAuthContext({ user: demoUser }));
    mockedUseOnboarding.mockReturnValue(
      createOnboardingState({ error: 'Algo salió mal', clearError })
    );

    render(<OnboardingWizard />);
    expect(screen.getByText('Algo salió mal')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(clearError).toHaveBeenCalled();
  });
});
