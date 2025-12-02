import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ActorDashboardHeader } from '../ActorDashboardHeader';
import { ChatProvider } from '@/modules/chatbot/context/ChatContext';
import { ActorDashboardMetrics } from '../../types';

const metrics: ActorDashboardMetrics = {
  totalActiveJobs: 5,
  applicationsSubmitted: 10,
  interviewsScheduled: 3,
  offersReceived: 1,
  unreadMessages: 4,
  nextDeadline: new Date('2025-12-01T12:00:00Z')
};

describe('ActorDashboardHeader', () => {
  it('renders metrics and progress', () => {
    render(
      <ChatProvider systemPrompt={undefined}>
        <ActorDashboardHeader metrics={metrics} />
      </ChatProvider>
    );

    expect(screen.getByText('Postulaciones enviadas')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText(/Próxima fecha límite/i)).toBeInTheDocument();
    expect(screen.getByText(/Panel de talento/i)).toBeInTheDocument();
  });

  it('triggers refresh action via button', () => {
    const onRefresh = vi.fn();
    render(
      <ChatProvider systemPrompt={undefined}>
        <ActorDashboardHeader metrics={metrics} onRefresh={onRefresh} />
      </ChatProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Actualizar/i }));
    expect(onRefresh).toHaveBeenCalled();
  });
});
