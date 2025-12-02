import React from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { JobApplicationsManager } from '../JobApplicationsManager';
import { useJobApplications } from '../../hooks';
import { UserProfileService } from '@/modules/onboarding/services/UserProfileService';
import { ApplicationStatus } from '@/modules/actor/types';
import {
  ExperienceLevel,
  HiringStage,
  Job,
  JobStatus,
  JobType,
  WorkModality,
  Department
} from '../../types';
import { ActorCategory, ActorProfile, ProjectType, UserRole } from '@/modules/onboarding/types';
import type { HirerJobApplication } from '../../services/JobApplicationService';

vi.mock('../../hooks', () => ({
  useJobApplications: vi.fn()
}));

vi.mock('@/modules/onboarding/services/UserProfileService', () => ({
  UserProfileService: {
    getUserProfile: vi.fn()
  }
}));

vi.mock('@/modules/profile/components/ActorPortfolioViewer', () => ({
  ActorPortfolioViewer: ({ actorName }: { actorName: string }) => (
    <div data-testid="portfolio-viewer">Portafolio de {actorName}</div>
  )
}));

const mockUseJobApplications = vi.mocked(useJobApplications);
const mockGetUserProfile = vi.mocked(UserProfileService.getUserProfile);

const baseJob: Job = {
  id: 'job-42',
  title: 'Casting protagonista',
  description: 'Buscamos actor principal',
  department: Department.ANTIOQUIA,
  salaryRange: { min: 1000, max: 2000, currency: 'COP', negotiable: true },
  jobType: JobType.CONTRACT,
  workModality: WorkModality.HYBRID,
  deadline: new Date('2025-01-01'),
  positionsAvailable: 2,
  positionsFilled: 0,
  status: JobStatus.ACTIVE,
  progress: {
    applicationsReceived: 3,
    applicationsReviewed: 1,
    interviewsScheduled: 1,
    offersExtended: 0,
    hiredCandidates: 0,
    progressPercentage: 33,
    currentStage: HiringStage.RECEIVING_APPLICATIONS,
    stageHistory: []
  },
  requirements: ['Experiencia en TV'],
  benefits: ['Transporte incluido'],
  experienceLevel: ExperienceLevel.JUNIOR,
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-05'),
  createdBy: 'hirer-1',
  isActive: true,
  isDeleted: false,
  searchTerms: ['casting'],
  tags: ['tv']
};

const createApplication = (overrides: Partial<HirerJobApplication> = {}): HirerJobApplication => ({
  id: overrides.id ?? `app-${Math.random()}`,
  jobId: baseJob.id,
  actorId: overrides.actorId ?? 'actor-1',
  hirerId: 'hirer-1',
  status: overrides.status ?? ApplicationStatus.APPLIED,
  currentStage: overrides.currentStage ?? HiringStage.RECEIVING_APPLICATIONS,
  submittedAt: overrides.submittedAt ?? new Date('2024-01-02'),
  updatedAt: overrides.updatedAt ?? new Date('2024-01-03'),
  coverLetter: overrides.coverLetter ?? 'Gracias por considerar mi perfil',
  attachments: overrides.attachments ?? [],
  portfolioLinks: overrides.portfolioLinks ?? ['https://portfolio.example.com'],
  notes: overrides.notes ?? null,
  timeline: overrides.timeline ?? [],
  actorSnapshot: overrides.actorSnapshot ?? ({
    uid: 'actor-1',
    name: 'Ana Talento',
    location: { city: 'Medellín', department: 'Antioquia' },
    experience: {
      yearsOfExperience: 5,
      categories: [ActorCategory.FILM],
      languages: [],
      specialSkills: []
    },
    availability: {
      isAvailable: true,
      preferredProjects: [ProjectType.FEATURE_FILM],
      canTravel: true,
      workingRadius: 20
    }
  } as any),
  jobSnapshot: overrides.jobSnapshot ?? null,
  rejectionReason: overrides.rejectionReason ?? null,
  rejectionDate: overrides.rejectionDate ?? null,
  lastMessageAt: overrides.lastMessageAt ?? new Date('2024-01-04'),
  unreadMessagesForActor: overrides.unreadMessagesForActor ?? 0
});

const createHookReturn = (overrides: Partial<ReturnType<typeof useJobApplications>> = {}) => {
  const applications = overrides.applications ?? [createApplication()];
  return {
    applications,
    loading: false,
    error: null,
    actionError: null,
    refresh: vi.fn(),
    updateStatus: vi.fn().mockResolvedValue(true),
    rejectApplication: vi.fn().mockResolvedValue(true),
    sendMessage: vi.fn().mockResolvedValue(true),
    clearActionError: vi.fn(),
    ...overrides
  } as unknown as ReturnType<typeof useJobApplications>;
};

describe('JobApplicationsManager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders stats, handles refresh, and filters applications by status', async () => {
    const applications = [
      createApplication({ id: 'app-1', actorSnapshot: { uid: 'actor-1', name: 'Ana Talento' } as any, status: ApplicationStatus.APPLIED }),
      createApplication({ id: 'app-2', actorSnapshot: { uid: 'actor-2', name: 'Beto Actor' } as any, status: ApplicationStatus.IN_REVIEW })
    ];
    const hookReturn = createHookReturn({ applications, actionError: 'No se pudo actualizar' });
    mockUseJobApplications.mockReturnValue(hookReturn);

    render(<JobApplicationsManager job={baseJob} />);

    expect(screen.getByText('Postulaciones recibidas')).toBeInTheDocument();
    expect(screen.getByText('Ana Talento')).toBeInTheDocument();
    expect(screen.getByText('Beto Actor')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Actualizar' }));
    expect(hookReturn.refresh).toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /En revisión \(1\)/ }));
    await waitFor(() => expect(screen.queryByText('Ana Talento')).not.toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: 'Entendido' }));
    expect(hookReturn.clearActionError).toHaveBeenCalled();
  });

  it('updates application status and shows the detail modal', async () => {
    const application = createApplication({ status: ApplicationStatus.APPLIED });
    const hookReturn = createHookReturn({ applications: [application] });
    mockUseJobApplications.mockReturnValue(hookReturn);
    const onDataChanged = vi.fn();

    render(<JobApplicationsManager job={baseJob} onDataChanged={onDataChanged} />);

    fireEvent.click(screen.getAllByRole('button', { name: 'Postulado' })[0]);
    fireEvent.click(screen.getByRole('option', { name: 'En revisión' }));

    await waitFor(() => {
      expect(hookReturn.updateStatus).toHaveBeenCalledWith(application.id, ApplicationStatus.IN_REVIEW);
      expect(onDataChanged).toHaveBeenCalled();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Ver detalle' }));
    expect(await screen.findByText('Información general')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
  });

  it('sends messages, rejects applications, and loads actor profiles', async () => {
    const application = createApplication();
    const hookReturn = createHookReturn({ applications: [application] });
    mockUseJobApplications.mockReturnValue(hookReturn);
    const onDataChanged = vi.fn();

    const profile: ActorProfile = {
      uid: 'actor-1',
      email: 'actor@example.com',
      displayName: 'Ana Talentosa',
      photoURL: '',
      role: UserRole.ACTOR,
      isProfileComplete: true,
      createdAt: new Date('2023-01-01'),
      updatedAt: new Date('2023-06-01'),
      actorData: {
        firstName: 'Ana',
        lastName: 'Talento',
        dateOfBirth: new Date('1995-05-05'),
        gender: 'femenino',
        nationality: 'Colombiana',
        location: { city: 'Medellín', department: 'Antioquia', country: 'Colombia' },
        height: 170,
        weight: 60,
        eyeColor: 'Café',
        hairColor: 'Negro',
        experience: {
          yearsOfExperience: 7,
          categories: [ActorCategory.FILM],
          languages: [{ code: 'es', name: 'Español', level: 'nativo' }],
          specialSkills: ['Canto']
        },
        portfolio: { photos: ['https://cdn.example.com/photo.jpg'], reel: 'https://youtube.com/reel', resume: 'https://cdn.example.com/cv.pdf' },
        availability: {
          isAvailable: true,
          preferredProjects: [ProjectType.FEATURE_FILM],
          workingRadius: 30,
          canTravel: true
        },
        socialMedia: {
          instagram: 'https://instagram.com/ana',
          youtube: '',
          tiktok: '',
          linkedin: ''
        },
        phone: '3001234567',
        hasAgent: false
      }
    };

    mockGetUserProfile.mockResolvedValue(profile);

    render(<JobApplicationsManager job={baseJob} onDataChanged={onDataChanged} />);

    fireEvent.click(screen.getAllByRole('button', { name: 'Enviar mensaje' })[0]);
    fireEvent.change(screen.getByPlaceholderText(/Comparte información/i), { target: { value: 'Hola, coordinemos entrevista' } });
    const messageModal = screen.getByRole('dialog', { name: /Mensaje para/i });
    fireEvent.click(within(messageModal).getByRole('button', { name: 'Enviar mensaje' }));

    await waitFor(() => expect(hookReturn.sendMessage).toHaveBeenCalledWith(application, 'Hola, coordinemos entrevista'));

    fireEvent.click(screen.getAllByRole('button', { name: 'Rechazar' })[0]);
    fireEvent.change(screen.getByPlaceholderText(/Ej\. Perfil/), { target: { value: 'No encaja con el personaje' } });
    const rejectModal = screen.getByRole('dialog', { name: /Rechazar a/i });
    fireEvent.click(within(rejectModal).getByRole('button', { name: 'Rechazar' }));

    await waitFor(() => {
      expect(hookReturn.rejectApplication).toHaveBeenCalledWith(application.id, 'No encaja con el personaje');
      expect(onDataChanged).toHaveBeenCalled();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Revisar perfil' }));
    await waitFor(() => expect(mockGetUserProfile).toHaveBeenCalledWith('actor-1'));
    expect(await screen.findByText('Información personal')).toBeInTheDocument();
  });
});
