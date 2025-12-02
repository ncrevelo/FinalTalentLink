import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import RoleSelection from '../RoleSelection';
import { UserRole } from '../../../types';

const renderComponent = (selectedRole: UserRole | null = null, onRoleSelect = vi.fn()) => {
  render(<RoleSelection onRoleSelect={onRoleSelect} selectedRole={selectedRole} />);
  return { onRoleSelect };
};

describe('RoleSelection', () => {
  it('renders both role options with contextual copy', () => {
    renderComponent();

    expect(screen.getByText('Soy Actor/Talento')).toBeInTheDocument();
    expect(screen.getByText('Busco Talento')).toBeInTheDocument();
    expect(screen.getByText(/¿Cómo planeas usar TalentLink/i)).toBeInTheDocument();
  });

  it('calls onRoleSelect when a card is clicked', () => {
    const { onRoleSelect } = renderComponent();

    fireEvent.click(screen.getByText('Soy Actor/Talento'));
    expect(onRoleSelect).toHaveBeenCalledWith(UserRole.ACTOR);
  });

  it('highlights the selected role and handles button clicks', () => {
    const onRoleSelect = vi.fn();
    renderComponent(UserRole.ACTOR, onRoleSelect);

    expect(screen.getByText('Seleccionado')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Seleccionado' }));
    expect(onRoleSelect).toHaveBeenCalledWith(UserRole.ACTOR);
  });
});
