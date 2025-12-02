import React from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HiringStageManager } from '../HiringStageManager';
import { useHiringStage } from '../../hooks/useJobs';
import { jobService } from '../../services';
import {
  Department,
  ExperienceLevel,
  HiringStage,
  Job,
  JobStatus,
  JobType,
  WorkModality
} from '../../types';

vi.mock('../../hooks/useJobs', () => ({
  useHiringStage: vi.fn()
}));

vi.mock('../../services', () => ({
  jobService: {
    getJobById: vi.fn()
  }
}));

const mockUseHiringStage = vi.mocked(useHiringStage);
const mockGetJobById = vi.mocked(jobService.getJobById);

const baseJob: Job = {
  id: 'job-1',
  title: 'Lead Actor',
  description: 'Casting principal para serie',
  department: Department.ANTIOQUIA,
  salaryRange: { min: 1000, max: 2000, currency: 'COP', negotiable: true },
  jobType: JobType.FULL_TIME,
  workModality: WorkModality.REMOTE,
  deadline: new Date(),
  positionsAvailable: 2,
  positionsFilled: 0,
  status: JobStatus.ACTIVE,
  progress: {
    applicationsReceived: 10,
    applicationsReviewed: 5,
    interviewsScheduled: 2,
    offersExtended: 0,
    hiredCandidates: 0,
    progressPercentage: 20,
    currentStage: HiringStage.RECEIVING_APPLICATIONS,
    stageHistory: []
  },
  requirements: [],
  benefits: [],
  experienceLevel: ExperienceLevel.MID,
  createdAt: new Date(),
  updatedAt: new Date(),
  createdBy: 'hirer-1',
  isActive: true,
  isDeleted: false,
  searchTerms: [],
  tags: []
};

const setupHook = (overrides = {}) => {
  const advanceStage = vi.fn().mockResolvedValue(true);
  const reset = vi.fn();
  mockUseHiringStage.mockReturnValue({
    advanceStage,
    advancing: false,
    error: null,
    success: false,
    reset,
    ...overrides
  });
  return { advanceStage, reset };
};

describe('HiringStageManager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows current stage information and action buttons', () => {
    setupHook();
    mockGetJobById.mockResolvedValue(baseJob);

    render(<HiringStageManager job={baseJob} />);

    expect(screen.getByText('Estado Actual del Proceso')).toBeInTheDocument();
    expect(screen.getByText('Progreso del proceso')).toBeInTheDocument();
    expect(screen.getByText('Avanzar a: Revisión')).toBeInTheDocument();
  });

  it('advances to the next stage and refreshes job data', async () => {
    const { advanceStage } = setupHook();
    const onStageChanged = vi.fn();
    const refreshedJob = {
      ...baseJob,
      progress: {
        ...baseJob.progress,
        currentStage: HiringStage.REVIEWING_APPLICATIONS
      }
    };
    mockGetJobById.mockResolvedValue(refreshedJob);

    render(<HiringStageManager job={baseJob} onStageChanged={onStageChanged} />);

    fireEvent.click(screen.getByText('Avanzar a: Revisión'));
    fireEvent.change(screen.getByPlaceholderText(/Agrega notas/i), { target: { value: 'Listos para revisar' } });
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar Avance' }));

    await waitFor(() => {
      expect(advanceStage).toHaveBeenCalledWith(baseJob.id, HiringStage.REVIEWING_APPLICATIONS, 'Listos para revisar');
      expect(mockGetJobById).toHaveBeenCalledWith(baseJob.id);
      expect(onStageChanged).toHaveBeenCalledWith(refreshedJob);
    });
  });

  it('falls back to local update when refreshed job is missing', async () => {
    const onStageChanged = vi.fn();
    setupHook();
    mockGetJobById.mockResolvedValue(null);

    render(<HiringStageManager job={baseJob} onStageChanged={onStageChanged} />);

    fireEvent.click(screen.getByText('Avanzar a: Revisión'));
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar Avance' }));

    await waitFor(() => {
      expect(onStageChanged).toHaveBeenCalled();
      const updatedJob = onStageChanged.mock.calls[0][0];
      expect(updatedJob.progress.currentStage).toBe(HiringStage.REVIEWING_APPLICATIONS);
      expect(updatedJob.progress.stageHistory).toHaveLength(1);
    });
  });

  it('shows error alerts and resets when canceling the modal', () => {
    const { reset } = setupHook({ error: 'No se pudo avanzar' });
    mockGetJobById.mockResolvedValue(baseJob);

    render(<HiringStageManager job={baseJob} />);

    expect(screen.getByText('No se pudo avanzar')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Avanzar a: Revisión'));
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(reset).toHaveBeenCalled();
  });
});
