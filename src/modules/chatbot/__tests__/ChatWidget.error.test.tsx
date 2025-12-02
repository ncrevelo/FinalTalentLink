import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

vi.mock('../services/geminiClient', () => ({
  sendToGemini: vi.fn()
}));

import ChatWidget from '../components/ChatWidget';
import { sendToGemini } from '../services/geminiClient';

const mockedGemini = vi.mocked(sendToGemini);



  it('shows error message and allows clearing when API fails', async () => {
    mockedGemini.mockRejectedValueOnce(new Error('Provider failed'));
    mockedGemini.mockResolvedValueOnce({ id: 'resp-ok', text: 'Retry succeeded' });

    render(<ChatWidget />);

    const input = screen.getByPlaceholderText('Escribe tu pregunta');
    const sendButton = screen.getByRole('button', { name: /Enviar/i });
    fireEvent.change(input, { target: { value: 'Hola' } });
    fireEvent.click(sendButton);

    await waitFor(() => expect(screen.getByText(/Provider failed/i)).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /Reintentar/i }));
    await waitFor(() => expect(screen.getByText('Retry succeeded')).toBeInTheDocument());
  });
;
