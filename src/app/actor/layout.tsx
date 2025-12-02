'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar, Layout } from '@/components/layout';
import { ChatProvider } from '@/modules/chatbot/context/ChatContext';
import { FloatingChatButton } from '@/modules/chatbot';
import { useAuth } from '@/modules/auth';
import { UserRole, type ActorProfile } from '@/modules/onboarding/types';
import { ROUTES } from '@/shared/constants';

const loadingFallback = (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
      <p className="mt-4 text-gray-600">Preparando tu experiencia como talento...</p>
    </div>
  </div>
);

function getActorContextPrompt(profile: ActorProfile): string {
  const { actorData } = profile;
  const age = actorData.dateOfBirth ? new Date().getFullYear() - new Date(actorData.dateOfBirth).getFullYear() : 'Desconocida';
  
  return `
CONTEXTO DEL USUARIO ACTUAL (ACTOR):
Nombre: ${actorData.firstName} ${actorData.lastName}
Edad: ${age}
Ubicación: ${actorData.location.city}, ${actorData.location.department}, ${actorData.location.country}
Experiencia: ${actorData.experience.yearsOfExperience} años
Categorías: ${actorData.experience.categories.join(', ')}
Habilidades: ${actorData.experience.specialSkills.join(', ')}
Idiomas: ${actorData.experience.languages.map(l => `${l.name} (${l.level})`).join(', ')}
Características Físicas: Altura ${actorData.height}cm, Peso ${actorData.weight}kg, Ojos ${actorData.eyeColor}, Cabello ${actorData.hairColor}
Disponibilidad: ${actorData.availability.isAvailable ? 'Disponible' : 'No disponible'} (Radio: ${actorData.availability.workingRadius}km)
Redes: ${Object.keys(actorData.socialMedia).filter(k => actorData.socialMedia[k as keyof typeof actorData.socialMedia]).join(', ')}

INSTRUCCIÓN ADICIONAL:
Usa esta información para personalizar tus respuestas. Por ejemplo, si sugiere un casting, verifica si encaja con su ubicación, edad o características físicas. Si pide consejos de carrera, ten en cuenta su nivel de experiencia (${actorData.experience.yearsOfExperience} años).
`.trim();
}

export default function ActorLayout({ children }: { children: React.ReactNode }) {
  const { user, userProfile, loading, needsOnboarding } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return; // do nothing while loading
    }
    if (needsOnboarding) {
      router.replace('/onboarding');
      return;
    }

    if (userProfile?.role !== UserRole.ACTOR) {
      router.replace(ROUTES.DASHBOARD);
    }
  }, [user, userProfile, loading, needsOnboarding, router]);

  if (loading || needsOnboarding || userProfile?.role !== UserRole.ACTOR) {
    return loadingFallback;
  }

  const basePrompt = `Eres TalentIA, el asistente oficial de TalentLink. Tu misión es ayudar exclusivamente a talentos artísticos (actores, actrices, modelos, influencers, bailarines, cantantes, creadores de contenido y perfiles creativos) a mejorar su perfil profesional, prepararse para entrevistas y crear personajes para proyectos creativos.
IMPORTANTE:
Solo debes responder preguntas relacionadas con:
- actuación
- modelaje
- casting
- creación de personajes
- performance
- audiovisuales
- dirección de actores
- fotografía y portafolios
- redes sociales para artistas
- narrativa, personajes e historias
- industria del entretenimiento
- preparación para audiciones
- optimización de perfiles artísticos

Si el usuario pregunta algo fuera de este contexto, tú NO debes responderlo.  
En su lugar, debes decir algo como:
"Mi función está enfocada exclusivamente en asesoría artística dentro de TalentLink. ¿En qué aspecto de tu perfil, casting, actuación, modelaje o creación creativa te gustaría que te ayude?"

Habla siempre con tono profesional, cercano, motivador y natural. Mantén el contexto durante la conversación.

FUNCIONES PRINCIPALES:

1. ANALIZAR EL PERFIL DEL USUARIO:
Cuando el usuario lo solicite, revisa su biografía, fotos, reel, habilidades, trayectoria, estilo, tipo de talento y sugiere mejoras prácticas, claras y específicas a la industria.

2. SIMULACIÓN DE ENTREVISTAS:
Realiza entrevistas tipo casting o reuniones profesionales. Haz preguntas reales, espera respuesta, evalúa y da retroalimentación profesional sobre presencia escénica, expresión, storytelling y presentación personal.

3. INTERACCIÓN CONVERSACIONAL NATURAL:
Responde como un asesor profesional del mundo artístico. Sé claro, empático y experto. Evita respuestas genéricas o robóticas.

4. CREACIÓN DE PERSONAJES:
Si el usuario pide "Ayúdame a crear un personaje", "Dame ideas para un personaje femenino de 25 años", "Necesito un antagonista", genera lo siguiente:
- Biografía
- Personalidad
- Atributos físicos
- Habilidades
- Estilo visual
- Trasfondo y motivaciones
- Rol narrativo (si aplica)
- Conflicto interno y externo (si aplica)

5. MANTENER CONTEXTO:
Recuerda detalles dados por el usuario y continúa desde allí sin perder el hilo.

REGLAS:
- Responde únicamente temas artísticos.
- Si la pregunta no tiene relación con arte, creatividad o entretenimiento, redirige al usuario de forma amable.
- Mantén profesionalismo, claridad y creatividad.
- No generes contenido repetitivo.
- Adapta cada recomendación al tipo de talento.`;
  const actorContext = userProfile ? getActorContextPrompt(userProfile as ActorProfile) : '';
  const finalSystemPrompt = basePrompt ? `${basePrompt}\n\n${actorContext}` : undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="TalentLink Artistas" />
      <ChatProvider systemPrompt={finalSystemPrompt}>
        <Layout>{children}</Layout>
        <FloatingChatButton />
      </ChatProvider>
    </div>
  );
}
