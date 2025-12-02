import { useCallback, useEffect, useState } from 'react';
import { ChatMessage } from '../types';
import { sendToGemini } from '../services/geminiClient';

export function useChatbot(initialSystemPrompt?: string | null) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const raw = sessionStorage.getItem('chatbot.session.messages');
        if (raw) return JSON.parse(raw) as ChatMessage[];
      }
    } catch (err) {
      // ignore errors while reading storage
    }
    return [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(() => {
    try {
      if (typeof window !== 'undefined') {
        return sessionStorage.getItem('chatbot.session.conversationId');
      }
    } catch {
      return null;
    }
    return null;
  });

  const sendMessage = useCallback(async (text: string) => {
    const userMsg: ChatMessage = {
      id: String(Date.now()) + '-user',
      role: 'user',
      text,
      timestamp: Date.now()
    };

    setMessages((prev) => [...prev, userMsg]);

    setLoading(true);
    try {
      setError(null);
      const response = await sendToGemini(text, { conversationId: conversationId ?? undefined, systemPrompt: initialSystemPrompt ?? undefined });
      const assistantMsg: ChatMessage = {
        id: response.id,
        role: 'assistant',
        text: response.text,
        timestamp: Date.now()
      };
      setMessages((prev) => [...prev, assistantMsg]);
      // set conversationId if the response provides aggregation ID
      if (!conversationId) {
        setConversationId(response.id);
      }
      setLoading(false);
      return assistantMsg;
    } catch (err) {
      setLoading(false);
      const message = err instanceof Error ? err.message : String(err);
      setError(message);
      // rethrow after setting the error so caller can also handle it
      throw err;
    }
  }, [conversationId]);

  const clear = useCallback(() => setMessages([]), []);

  const clearError = useCallback(() => setError(null), []);

  // persist messages and conversationId in sessionStorage for the duration of the browser session
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('chatbot.session.messages', JSON.stringify(messages));
        if (conversationId) {
          sessionStorage.setItem('chatbot.session.conversationId', conversationId);
        } else {
          sessionStorage.removeItem('chatbot.session.conversationId');
        }
      }
    } catch {
      // ignore storage write errors
    }
  }, [messages, conversationId]);

  // clear session storage when clear() is called
  useEffect(() => {
    if (messages.length === 0) {
      try {
        if (typeof window !== 'undefined') {
          sessionStorage.removeItem('chatbot.session.messages');
          sessionStorage.removeItem('chatbot.session.conversationId');
        }
      } catch {
        // ignore errors
      }
    }
  }, [messages]);

  return {
    messages,
    loading,
    sendMessage,
    error,
    clearError,
    clear
  };
}
