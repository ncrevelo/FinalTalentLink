import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';

vi.mock('../services/geminiClient', () => ({
  sendToGemini: vi.fn()
}));

import { sendToGemini } from '../services/geminiClient';
import { useChatbot } from '../hooks/useChatbot';

function HookConsumer() {
  const { messages, sendMessage, clear, loading } = useChatbot();
  return (
    <div>
      <div data-testid="messages">{messages.map(m => `${m.role}:${m.text}`).join('|')}</div>
      <button onClick={() => sendMessage('hi')}>send</button>
      <button onClick={() => clear()}>clear</button>
      <div data-testid="loading">{String(loading)}</div>
    </div>
  );
}

describe('useChatbot session persistence', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // clear storage before each test
    sessionStorage.clear();
  });

  it('persists messages across re-mount in sessionStorage', async () => {
    (sendToGemini as any).mockResolvedValueOnce({ id: 'cid-1', text: 'Hello' });

    const { unmount } = render(<HookConsumer />);

    fireEvent.click(screen.getByText('send'));

    await waitFor(() => expect(screen.getByTestId('messages').textContent).toContain('assistant:Hello'));

    // unmount and re-mount (simulate navigating away and returning in same session)
    unmount();
    render(<HookConsumer />);

    // messages should be restored from sessionStorage
    await waitFor(() => expect(screen.getByTestId('messages').textContent).toContain('assistant:Hello'));
    // session storage should contain conversationId
    expect(sessionStorage.getItem('chatbot.session.conversationId')).toBe('cid-1');
  });

  it('clears sessionStorage when clear is called', async () => {
    (sendToGemini as any).mockResolvedValueOnce({ id: 'cid-2', text: 'Hola' });
    const { unmount } = render(<HookConsumer />);

    fireEvent.click(screen.getByText('send'));
    await waitFor(() => expect(screen.getByTestId('messages').textContent).toContain('assistant:Hola'));

    fireEvent.click(screen.getByText('clear'));
    await waitFor(() => expect(screen.getByTestId('messages').textContent).toBe(''));

    unmount();
    render(<HookConsumer />);
    expect(screen.getByTestId('messages').textContent).toBe('');
  });

  it('sends conversationId to the server on subsequent messages', async () => {
    (sendToGemini as any).mockResolvedValueOnce({ id: 'conv-1', text: 'Hello again' });
    (sendToGemini as any).mockResolvedValueOnce({ id: 'conv-2', text: 'Follow up' });

    const { rerender } = render(<HookConsumer />);
    // first
    fireEvent.click(screen.getByText('send'));
    await waitFor(() => expect(screen.getByTestId('messages').textContent).toContain('assistant:Hello again'));

    // second message after remount - should include conversation id as second arg
    rerender(<HookConsumer />);
    fireEvent.click(screen.getByText('send'));
    await waitFor(() => expect(screen.getByTestId('messages').textContent).toContain('assistant:Follow up'));

    // At least one of the calls should include options with conversationId
    const optionsCalled = (sendToGemini as any).mock.calls.some((c: any[]) => c[1] && c[1].conversationId === 'conv-1' || c[2] && c[2].conversationId === 'conv-1');
    expect(optionsCalled).toBeTruthy();
  });
});
