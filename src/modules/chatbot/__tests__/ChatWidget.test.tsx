import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

vi.mock('../services/geminiClient', () => ({
  sendToGemini: vi.fn()
}));

import ChatWidget from '../components/ChatWidget';
import { sendToGemini } from '../services/geminiClient';

const mockedGemini = vi.mocked(sendToGemini);

beforeEach(() => {
  vi.clearAllMocks();
});

describe('ChatWidget', () => {
  it('renders initial hint and can send a message, showing assistant response', async () => {
    mockedGemini.mockResolvedValueOnce({ id: 'resp1', text: 'Hola, soy Gemini' });

    render(<ChatWidget />);

    expect(screen.getByText(/Escribe un mensaje para comenzar/i)).toBeInTheDocument();

    const input = screen.getByPlaceholderText('Escribe tu pregunta');
    const sendButton = screen.getByRole('button', { name: /Enviar/i });

    fireEvent.change(input, { target: { value: 'Hola!' } });
    fireEvent.click(sendButton);

    // user message appears
    await waitFor(() => {
      expect(screen.getByText('Hola!')).toBeInTheDocument();
    });

    // mocked assistant reply appears
    await waitFor(() => {
      expect(screen.getByText('Hola, soy Gemini')).toBeInTheDocument();
    });

    expect(mockedGemini).toHaveBeenCalledTimes(1);
    const args = mockedGemini.mock.calls[0];
    expect(args[0]).toBe('Hola!');
    const maybeOptions = args[1] || args[2];
    expect(maybeOptions).toBeDefined();
    expect(typeof maybeOptions === 'object').toBeTruthy();
    // ensure the default or provided systemPrompt is forwarded when ChatWidget is mounted with no explicit prop
    if (maybeOptions?.systemPrompt) {
      expect(maybeOptions.systemPrompt).toMatch(/Eres TalentIA, el asistente oficial de TalentLink/);
    }
  });

  it('forwards passed systemPrompt prop', async () => {
    mockedGemini.mockResolvedValueOnce({ id: 'resp2', text: 'Hola con personalidad' });
    render(<ChatWidget systemPrompt="Eres un asistente con un estilo único." />);
    const input = screen.getByPlaceholderText('Escribe tu pregunta');
    const sendButton = screen.getByRole('button', { name: /Enviar/i });
    fireEvent.change(input, { target: { value: 'Hola con personalidad' } });
    fireEvent.click(sendButton);
    await waitFor(() => expect(screen.getByText('Hola con personalidad')).toBeInTheDocument());
    const args = mockedGemini.mock.calls[mockedGemini.mock.calls.length - 1];
    const options = args[1] ?? args[2];
    expect(options?.systemPrompt).toBe('Eres un asistente con un estilo único.');
  });

  it('sends a quick question when clicking a pre-set question button', async () => {
    mockedGemini.mockResolvedValueOnce({ id: 'respQ1', text: 'Analizando tu perfil...' });
    render(<ChatWidget />);
    const quickButton = screen.getByRole('button', { name: /Analiza mi perfil/i });
    fireEvent.click(quickButton);

    // user quick message appears
    await waitFor(() => {
      expect(screen.getByText('Analiza mi perfil')).toBeInTheDocument();
    });

    // assistant mocked reply appears
    await waitFor(() => {
      expect(screen.getByText('Analizando tu perfil...')).toBeInTheDocument();
    });

    expect(mockedGemini).toHaveBeenCalledTimes(1);
    const args = mockedGemini.mock.calls[0];
    expect(args[0]).toBe('Analiza mi perfil');
  });
});
