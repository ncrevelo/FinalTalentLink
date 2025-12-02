import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card, CardContent, CardHeader, CardTitle } from '../Card';

describe('Card', () => {
  it('renders with configurable padding', () => {
    render(
      <Card padding="lg">
        <CardHeader>
          <CardTitle>Resumen</CardTitle>
        </CardHeader>
        <CardContent>Contenido principal</CardContent>
      </Card>
    );

    const titleContainer = screen.getByText('Resumen').closest('div');
    const cardRoot = titleContainer?.parentElement;
    expect(cardRoot?.className).toContain('p-8');
    expect(screen.getByText('Contenido principal')).toBeInTheDocument();
  });
});
