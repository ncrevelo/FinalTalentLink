'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui';
import { useChat } from '../context/ChatContext';

export const FloatingChatButton: React.FC = () => {
  const pathname = usePathname();
  const { isOpen, openChat, closeChat } = useChat();

  // Only show on specific pages
  // /actor/dashboard (Inicio)
  // /actor/jobs (Empleos)
  // /actor/profile (Perfil)
  // Also allow sub-routes like /actor/jobs/123? Maybe not, user said "pagina de inicio, empleos y perfil".
  // Let's be inclusive of sub-routes for jobs/profile as that's usually expected, but strict if needed.
  // Given the request "pagina de inicio, empleos y perfil", I'll match the prefixes.
  
  const allowedPaths = ['/actor/dashboard', '/actor/jobs', '/actor/profile'];
  const shouldShow = allowedPaths.some(path => pathname?.startsWith(path));

  if (!shouldShow) return null;

  const toggleChat = () => {
    if (isOpen) {
      closeChat();
    } else {
      openChat();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
      {!isOpen && (
        <div className="bg-white px-4 py-2 rounded-lg shadow-md border border-gray-100 animate-fade-in-up hidden md:block">
          <span className="text-sm font-medium text-gray-700">Soy TalentIA, estoy aquí para ayudarte</span>
        </div>
      )}
      <Button
        onClick={toggleChat}
        className="rounded-full w-14 h-14 shadow-lg p-0 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white transition-all duration-300"
        aria-label={isOpen ? "Cerrar chat" : "Abrir chat con TalentIA"}
      >
        {isOpen ? (
          <X className="w-8 h-8" />
        ) : (
          <MessageCircle className="w-8 h-8" />
        )}
      </Button>
    </div>
  );
};
