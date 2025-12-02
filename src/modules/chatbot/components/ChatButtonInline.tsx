'use client';

import React from 'react';
import { useChat } from '../context/ChatContext';
import { Button } from '@/components/ui';

export const ChatButtonInline: React.FC<{ label?: string }> = ({ label = 'Soy TalentIA, estoy aquí para ayudarte' }) => {
  const { openChat } = useChat();
  return (
    <div className="absolute top-3 right-3 z-40">
      <div className="flex items-center gap-2 bg-white/90 border border-gray-200 rounded-full px-3 py-2 shadow-sm">
        <span className="hidden sm:inline text-sm text-gray-700 font-medium">{label}</span>
        <Button onClick={() => openChat()} className="rounded-full w-10 h-10 flex items-center justify-center" variant="secondary">
          <svg className="w-5 h-5 text-purple-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 12c0 4.97-4.03 9-9 9-1.84 0-3.55-.49-5.03-1.35L3 21l1.39-3.98C3.67 15.22 3 13.66 3 12 3 7.03 7.03 3 12 3s9 4.03 9 9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 12h.01M12 12h.01M16 12h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Button>
      </div>
    </div>
  );
};

export default ChatButtonInline;
