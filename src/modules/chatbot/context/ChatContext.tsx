'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { ChatWidget } from '../components/ChatWidget';
import { useChatbot } from '../hooks/useChatbot';

interface ChatContextState {
  openChat: ({ initialMessage, focus }?: { initialMessage?: string; focus?: boolean }) => void;
  closeChat: () => void;
  isOpen: boolean;
  messages: any[];
}

const ChatContext = createContext<ChatContextState | null>(null);

export const ChatProvider: React.FC<{ children: React.ReactNode; systemPrompt?: string }> = ({ children, systemPrompt }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [autoMessage, setAutoMessage] = useState<string | undefined>(undefined);

  const { messages, loading, sendMessage, clear } = useChatbot(systemPrompt ?? null);

  const openChat = useCallback(({ initialMessage }: { initialMessage?: string } = {}) => {
    if (initialMessage) {
      setAutoMessage(initialMessage);
    }
    setIsOpen(true);
  }, []);

  const closeChat = useCallback(() => setIsOpen(false), []);

  // if `autoMessage` is set, send it once and unset it
  React.useEffect(() => {
    if (!autoMessage) return;
    (async () => {
      try {
        await sendMessage(autoMessage);
      } catch {
        // ignore
      } finally {
        setAutoMessage(undefined);
      }
    })();
  }, [autoMessage, sendMessage]);

  const value = useMemo(() => ({ openChat, closeChat, isOpen, messages }), [openChat, closeChat, isOpen, messages]);

  return (
    <ChatContext.Provider value={value}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          {/* Adjusted bottom position to make room for the floating button (bottom-24 approx 6rem) */}
          <div className="pointer-events-auto fixed bottom-24 right-6 w-full max-w-md p-4">
            <div className="bg-white border rounded-lg shadow-xl overflow-hidden">
              <ChatWidget systemPrompt={systemPrompt} />
            </div>
          </div>
        </div>
      )}
    </ChatContext.Provider>
  );
};

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within ChatProvider');
  return ctx;
}
