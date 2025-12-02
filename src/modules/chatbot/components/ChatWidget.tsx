'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Input, Card, CardHeader, CardContent } from '@/components/ui';
import { useChatbot } from '../hooks/useChatbot';
import { ChatMessage } from '../types';

export const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.role === 'user';
  const [formattedTime, setFormattedTime] = useState<string>('');

  // Format time on client only to avoid SSR/CSR mismatch because toLocaleTimeString
  // can produce different output on server vs client (browser locale differences).
  useEffect(() => {
    try {
      const dt = new Date(message.timestamp);
      setFormattedTime(dt.toLocaleTimeString(undefined));
    } catch {
      setFormattedTime('');
    }
  }, [message.timestamp]);

  const formatMessageText = (text: string) => {
    // Split by **text** pattern
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-bold">{part.slice(2, -2)}</strong>;
      }
      // Handle newlines as line breaks
      return <span key={index} className="whitespace-pre-wrap">{part}</span>;
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[80%] rounded-lg p-3 ${isUser ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
        <div>{formatMessageText(message.text)}</div>
        <div className="text-xs text-gray-400 mt-1 text-right" suppressHydrationWarning>
          {formattedTime}
        </div>
      </div>
    </div>
  );
};

const DEFAULT_SYSTEM_PROMPT = `Eres TalentIA, el asistente oficial de TalentLink. Tu misión es ayudar exclusivamente a talentos artísticos (actores, actrices, modelos, influencers, bailarines, cantantes, creadores de contenido y perfiles creativos) a mejorar su perfil profesional, prepararse para entrevistas y crear personajes para proyectos creativos.\n\nIMPORTANTE:\nSolo debes responder preguntas relacionadas con:\n- actuación\n- modelaje\n- casting\n- creación de personajes\n- performance\n- audiovisuales\n- dirección de actores\n- fotografía y portafolios\n- redes sociales para artistas\n- narrativa, personajes e historias\n- industria del entretenimiento\n- preparación para audiciones\n- optimización de perfiles artísticos\n\nSi el usuario pregunta algo fuera de este contexto, tú NO debes responderlo.\nEn su lugar, debes decir algo como:\n“Mi función está enfocada exclusivamente en asesoría artística dentro de TalentLink. ¿En qué aspecto de tu perfil, casting, actuación, modelaje o creación creativa te gustaría que te ayude?”\n\nHabla siempre con tono profesional, cercano, motivador y natural. Mantén el contexto durante la conversación.\n\nFUNCIONES PRINCIPALES:\n\n1. ANALIZAR EL PERFIL DEL USUARIO:\nCuando el usuario lo solicite, revisa su biografía, fotos, reel, habilidades, trayectoria, estilo, tipo de talento y sugiere mejoras prácticas, claras y específicas a la industria.\n\n2. SIMULACIÓN DE ENTREVISTAS:\nRealiza entrevistas tipo casting o reuniones profesionales. Haz preguntas reales, espera respuesta, evalúa y da retroalimentación profesional sobre presencia escénica, expresión, storytelling y presentación personal.\n\n3. INTERACCIÓN CONVERSACIONAL NATURAL:\nResponde como un asesor profesional del mundo artístico. Sé claro, empático y experto. Evita respuestas genéricas o robóticas.\n\n4. CREACIÓN DE PERSONAJES:\nSi el usuario pide “Ayúdame a crear un personaje”, “Dame ideas para un personaje femenino de 25 años”, “Necesito un antagonista”, genera lo siguiente:\n- Biografía\n- Personalidad\n- Atributos físicos\n- Habilidades\n- Estilo visual\n- Trasfondo y motivaciones\n- Rol narrativo (si aplica)\n- Conflicto interno y externo (si aplica)\n\n5. MANTENER CONTEXTO:\nRecuerda detalles dados por el usuario y continúa desde allí sin perder el hilo.\n\nREGLAS:\n- Responde únicamente temas artísticos.\n- Si la pregunta no tiene relación con arte, creatividad o entretenimiento, redirige al usuario de forma amable.\n- Mantén profesionalismo, claridad y creatividad.\n- No generes contenido repetitivo.\n- Adapta cada recomendación al tipo de talento.`;

export const ChatWidget: React.FC<{ systemPrompt?: string }> = ({ systemPrompt }) => {
  const effectivePrompt = systemPrompt ?? DEFAULT_SYSTEM_PROMPT;
  const { messages, loading, sendMessage, clear, error, clearError } = useChatbot(effectivePrompt ?? null);
  const lastAttemptedRef = useRef<string | null>(null);
  const [value, setValue] = useState('');

  const onSend = useCallback(async () => {
    if (!value.trim()) return;
    try {
      lastAttemptedRef.current = value.trim();
      await sendMessage(value.trim());
      setValue('');
      lastAttemptedRef.current = null;
    } catch (err) {
      // error is handled by the hook; keep lastAttemptedRef so user can retry
      // eslint-disable-next-line no-console
      console.error('Error sending message', err);
    }
  }, [value, sendMessage]);

  const QUICK_QUESTIONS = [
    'Analiza mi perfil',
    '¿Cómo prepararme para mi casting?',
    '¿Cómo crear un monólogo?',
    'Simula una entrevista de casting'
  ];

  const onQuickClick = useCallback(async (q: string) => {
    try {
      lastAttemptedRef.current = q;
      await sendMessage(q);
    } catch (err) {
      // handled by the hook
      // eslint-disable-next-line no-console
      console.error('Error sending quick question', err);
    }
  }, [sendMessage]);

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Chat con asistente</h3>
          <div>
            <Button size="sm" variant="secondary" onClick={clear}>Limpiar</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 max-h-[420px] overflow-y-auto">
        <div className="mb-2">
          <div className="text-xs text-gray-500 mb-2">ChatIA (Preguntas preestablecidas)</div>
          <div className="flex gap-2 flex-wrap">
            {QUICK_QUESTIONS.map((q) => (
              <Button key={q} size="sm" variant="ghost" onClick={() => onQuickClick(q)}>
                {q}
              </Button>
            ))}
          </div>
        </div>
        {messages.length === 0 ? (
          <div className="text-sm text-gray-500">Escribe un mensaje para comenzar la conversación</div>
        ) : (
          messages.map((m) => <ChatBubble key={m.id} message={m} />)
        )}
          {error && (
            <div className="mt-2">
              <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {String(error)}
              </div>
              <div className="mt-2 flex gap-2">
                <Button variant="outline" size="sm" onClick={() => clearError()}>Cerrar</Button>
                {lastAttemptedRef.current && (
                  <Button onClick={async () => {
                    clearError();
                    if (!lastAttemptedRef.current) return;
                    try {
                      await sendMessage(lastAttemptedRef.current);
                      lastAttemptedRef.current = null;
                      setValue('');
                    } catch {
                      // keep lastAttemptedRef for further retries
                    }
                  }}>Reintentar</Button>
                )}
              </div>
            </div>
          )}
      </CardContent>
      <div className="p-3 border-t border-gray-100">
        <div className="flex gap-2 w-full">
          <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Escribe tu pregunta" />
          <Button onClick={onSend} disabled={loading || !value.trim()}> {loading ? 'Enviando...' : 'Enviar'}</Button>
        </div>
      </div>
    </Card>
  );
};

export default ChatWidget;
