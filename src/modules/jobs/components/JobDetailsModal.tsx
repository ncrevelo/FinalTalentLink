'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/Modal';
import { Job, ExperienceLevel, WorkModality, JobType, HIRING_STAGES } from '../types';

interface JobDetailsModalProps {
  job?: Job | null;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  footerActions?: React.ReactNode;
  extraContent?: React.ReactNode;
  showStats?: boolean;
}

const toTitleCase = (value: string) =>
  value
    .replace(/[-_]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase())
    .join(' ');

const formatSalary = (job: Job) => {
  const formatter = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: job.salaryRange.currency,
    minimumFractionDigits: 0
  });

  if (job.salaryRange.min && job.salaryRange.max) {
    return `${formatter.format(job.salaryRange.min)} - ${formatter.format(job.salaryRange.max)}${job.salaryRange.negotiable ? ' · Negociable' : ''}`;
  }

  if (job.salaryRange.min) {
    return `Desde ${formatter.format(job.salaryRange.min)}`;
  }

  if (job.salaryRange.max) {
    return `Hasta ${formatter.format(job.salaryRange.max)}`;
  }

  return 'Salario a convenir';
};

const formatDate = (value?: Date | null) => {
  if (!value) {
    return 'Sin fecha límite';
  }

  return new Date(value).toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const getWorkModalityLabel = (modality: WorkModality) => {
  switch (modality) {
    case WorkModality.ON_SITE:
      return 'Presencial';
    case WorkModality.REMOTE:
      return 'Remoto';
    case WorkModality.HYBRID:
      return 'Híbrido';
    default:
      return toTitleCase(modality);
  }
};

const getAvailablePositions = (job: Job) => Math.max(job.positionsAvailable - job.positionsFilled, 0);

export const JobDetailsModal: React.FC<JobDetailsModalProps> = ({
  job,
  isOpen,
  onClose,
  title,
  size = 'xl',
  footerActions,
  extraContent,
  showStats = true
}) => {
  const headerTitle = title ?? job?.title ?? 'Detalles del trabajo';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={headerTitle}
      size={size}
    >
      <ModalBody className="space-y-6 max-h-[80vh] overflow-y-auto">
        {job ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Información general</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>
                    <span className="font-medium text-gray-800">Departamento:</span> {job.department}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Tipo:</span> {toTitleCase(job.jobType)}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Modalidad:</span> {getWorkModalityLabel(job.workModality)}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Experiencia:</span> {toTitleCase(job.experienceLevel)}
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Detalles</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>
                    <span className="font-medium text-gray-800">Salario:</span> {formatSalary(job)}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Puestos disponibles:</span> {getAvailablePositions(job)}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Fecha límite:</span> {formatDate(job.deadline)}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Estado:</span> {toTitleCase(job.status)}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Etapa actual:</span>{' '}
                    {HIRING_STAGES[job.progress.currentStage]?.label ?? job.progress.currentStage}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-2">Descripción</h4>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{job.description}</p>
            </div>

            {job.requirements.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Requisitos</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  {job.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      {requirement}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {job.benefits.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Beneficios</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {job.tags.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Etiquetas</h4>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {showStats && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Estadísticas</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="text-center p-3 bg-blue-50 rounded">
                    <div className="font-semibold text-blue-600">{job.progress.applicationsReceived}</div>
                    <div className="text-blue-700">Aplicaciones</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded">
                    <div className="font-semibold text-green-600">{job.progress.applicationsReviewed}</div>
                    <div className="text-green-700">Revisadas</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded">
                    <div className="font-semibold text-purple-600">{job.progress.interviewsScheduled}</div>
                    <div className="text-purple-700">Entrevistas</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded">
                    <div className="font-semibold text-orange-600">{job.progress.hiredCandidates}</div>
                    <div className="text-orange-700">Contratados</div>
                  </div>
                </div>
              </div>
            )}

            {extraContent}
          </>
        ) : (
          <div className="py-12 text-center text-gray-500">
            Cargando detalles...
          </div>
        )}
      </ModalBody>
      <ModalFooter>
        <Button variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
        {footerActions}
      </ModalFooter>
    </Modal>
  );
};
