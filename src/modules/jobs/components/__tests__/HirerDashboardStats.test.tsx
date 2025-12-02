import React from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
vi.mock('../../hooks/useJobs', () => ({
  useJobStats: vi.fn()
}));

import { HirerDashboardStats } from '../HirerDashboardStats';
import { useJobStats } from '../../hooks/useJobs';

const mockedUseJobStats = vi.mocked(useJobStats);

const baseStats = {
  totalJobs: 10,
  activeJobs: 6,
  totalApplications: 123,
  jobsFilledThisMonth: 3,
  averageApplicationsPerJob: 25,
  pausedJobs: 2,
  filledJobs: 4,
  expiredJobs: 1,
  topPerformingDepartments: [
    { department: 'Cine', jobCount: 3, applicationCount: 90 },
    { department: 'Televisión', jobCount: 2, applicationCount: 40 }
  ]
} as any;

describe('HirerDashboardStats', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading skeletons', () => {
    mockedUseJobStats.mockReturnValue({
      loading: true, error: null, stats: null,
      refetch: function (): Promise<void> {
        throw new Error('Function not implemented.');
      }
    });
    const { container } = render(<HirerDashboardStats />);
    expect(container.querySelectorAll('.animate-pulse').length).toBeGreaterThan(0);
  });

  it('shows error message from hook', () => {
    mockedUseJobStats.mockReturnValue({
      loading: false, error: 'boom', stats: null,
      refetch: function (): Promise<void> {
        throw new Error('Function not implemented.');
      }
    });
    render(<HirerDashboardStats />);
    expect(screen.getByText(/Error al cargar las estadísticas/i)).toBeInTheDocument();
  });



  it('renders stats cards and department list', () => {
    mockedUseJobStats.mockReturnValue({
      loading: false, error: null, stats: baseStats,
      refetch: function (): Promise<void> {
        throw new Error('Function not implemented.');
      }
    });
    render(<HirerDashboardStats />);

      expect(screen.getByText('Total Postulaciones')).toBeInTheDocument();
      const totalJobsLabel = screen.getByText('Total Postulaciones');
      expect(within(totalJobsLabel.parentElement as HTMLElement).getByText(String(baseStats.totalJobs))).toBeInTheDocument();
      expect(screen.getByText('Total Aplicaciones')).toBeInTheDocument();
      const totalApplicationsLabel = screen.getByText('Total Aplicaciones');
      expect(within(totalApplicationsLabel.parentElement as HTMLElement).getByText(String(baseStats.totalApplications))).toBeInTheDocument();
    expect(screen.getByText('Departamentos con Mejor Rendimiento')).toBeInTheDocument();
    expect(screen.getByText('Cine')).toBeInTheDocument();
  });
});
