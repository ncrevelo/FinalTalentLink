'use client';

import React from 'react';
import { useChat } from '../context/ChatContext';
import { Button } from '@/components/ui';

export const ChatLauncher: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { openChat } = useChat();

  return (
    <div className={`fixed bottom-6 right-6 z-40`}> 
      <div className="flex items-center gap-2">
        {!compact && (
          <div className="bg-white/90 border border-gray-200 rounded-full px-3 py-2 shadow-sm hidden sm:flex items-center">
            <span className="text-sm text-gray-700 font-medium">Soy TalentIA, estoy aquí para ayudarte</span>
          </div>
        )}
        <Button onClick={() => openChat()} className="rounded-full w-14 h-14 flex items-center justify-center" variant="secondary">
          <svg className="w-6 h-6 text-purple-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 12c0 4.97-4.03 9-9 9-1.84 0-3.55-.49-5.03-1.35L3 21l1.39-3.98C3.67 15.22 3 13.66 3 12 3 7.03 7.03 3 12 3s9 4.03 9 9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 12h.01M12 12h.01M16 12h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Button>
      </div>
    </div>
  );
};

export default ChatLauncher;
