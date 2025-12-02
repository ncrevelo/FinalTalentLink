# Integración del Chatbot Gemini (Front-end)

## Resumen
Este documento describe la integración del componente de chat en la parte del usuario (front-end) que interactúa con un endpoint proxy (`/api/gemini/chat`). La implementación evita almacenar claves en el front-end y delega las llamadas a un servidor o función serverless que procese la consulta a Gemini (o cualquier LLM).

## Componentes añadidos
- `src/modules/chatbot/components/ChatWidget.tsx`: Componente UI principal del chat que renderiza los mensajes y el formulario de entrada.
- `src/modules/chatbot/hooks/useChatbot.ts`: Hook para manejar mensajes, estado de carga y llamadas al cliente Gemini.
- `src/modules/chatbot/services/geminiClient.ts`: Cliente HTTP que envía solicitudes a `/api/gemini/chat`.
- `src/modules/chatbot/types/index.ts`: Tipos TS para mensajes y respuestas.
- `src/modules/chatbot/__tests__/ChatWidget.test.tsx`: Prueba unitaria que simula llamadas al cliente y valida la UI.

## Uso
Importar y usar `ChatWidget` en la interfaz del usuario:

```tsx
import { ChatWidget } from '@/modules/chatbot';

export default function Page() {
  return (
    <div className="p-4">
      <ChatWidget />
    </div>
  );
}
```

## Endpoint Back-end Recomendado
Este proyecto incluye un ejemplo de ruta server-side en `src/app/api/gemini/chat/route.ts` (App Router). El endpoint debe ejecutarse en el servidor y usar las variables de entorno para las credenciales.

Variables de entorno sugeridas (no uses `NEXT_PUBLIC_` para la clave):

```
GEMINI_API_KEY=sk-XXXXX
GEMINI_MODEL=gemini-proxy-model
```

En Vercel/Netlify u otros, configura estas variables en el panel de entornos con visibilidad `Production` y `Preview` según corresponda.

## Cómo dar personalidad o prompt inicial al modelo (system prompt)

Puedes pasar un `systemPrompt` (también llamado `initialPrompt` o `system message`) para establecer la personalidad o instrucciones iniciales que el modelo debe seguir. Esto se puede hacer de 3 maneras:

1) Pasar el prompt desde el componente (`ChatWidget`) como propiedad:

```tsx
<ChatWidget systemPrompt="Eres un asistente amable y profesional. Responde en español." />
```

2) Inicializar el hook `useChatbot` con el prompt y el componente lo leerá:

```tsx
const { messages, sendMessage } = useChatbot("Eres un asistente que responde con tono profesional.");
```

3) Enviar `systemPrompt` en payload a la API Proxy: el hook incluirá el `systemPrompt` en la request para que el servidor lo envíe al proveedor de LLM.

El `systemPrompt` permanecerá asociado a la conversación en `sessionStorage` mientras la sesión esté activa, y se reenviará en cada petición cuando la conversación exista. Ejemplo de payload enviado por el proxy:

```json
{
  "prompt": "Pregunta del usuario",
  "systemPrompt": "Eres un asistente amable y breve.",
  "conversationId": "cid-123"
}
```

En `src/app/api/gemini/chat/route.ts` el `systemPrompt` se incluye ahora si el cliente la envía en el body.

Consejos:
- Empieza con un mensaje corto y específico (3–4 frases): describe tono, formato de salida (por ejemplo, "limita respuesta a 100 palabras"), y si necesitas una estructura concreta (JSON, breves puntos).
- Para respuestas en un idioma específico, indícalo en el `systemPrompt` (ej.: "Responde en español").
- Si necesitas contexto persistente, guarda `conversationId` en BD y reenvíalo para mantener el estado entre sesiones, si lo deseas (no lo hacemos por defecto aquí).

## Dónde poner el prompt exacto solicitado

Puedes definir el prompt por defecto en el frontend a través de una variable de entorno pública (no sensible) llamada `NEXT_PUBLIC_GEMINI_SYSTEM_PROMPT`, o pasarlo manualmente al componente `ChatWidget` mediante la prop `systemPrompt`, o al hook como argumento.

Ejemplo en `.env.local`:

```
NEXT_PUBLIC_GEMINI_SYSTEM_PROMPT="Eres TalentIA, el asistente oficial de TalentLink. Tu misión es ayudar exclusivamente a talentos artísticos (actores, actrices, modelos, influencers, bailarines, cantantes, creadores de contenido y perfiles creativos) a mejorar su perfil profesional, prepararse para entrevistas y crear personajes para proyectos creativos.\n\nIMPORTANTE:\nSolo debes responder preguntas relacionadas con:\n- actuación\n- modelaje\n- casting\n- creación de personajes\n- performance\n- audiovisuales\n- dirección de actores\n- fotografía y portafolios\n- redes sociales para artistas\n- narrativa, personajes e historias\n- industria del entretenimiento\n- preparación para audiciones\n- optimización de perfiles artísticos\n\nSi el usuario pregunta algo fuera de este contexto, tú NO debes responderlo.  \nEn su lugar, debes decir algo como:\n“Mi función está enfocada exclusivamente en asesoría artística dentro de TalentLink. ¿En qué aspecto de tu perfil, casting, actuación, modelaje o creación creativa te gustaría que te ayude?”\n\nHabla siempre con tono profesional, cercano, motivador y natural. Mantén el contexto durante la conversación.\n\nFUNCIONES PRINCIPALES:\n\n1. ANALIZAR EL PERFIL DEL USUARIO:\nCuando el usuario lo solicite, revisa su biografía, fotos, reel, habilidades, trayectoria, estilo, tipo de talento y sugiere mejoras prácticas, claras y específicas a la industria.\n\n2. SIMULACIÓN DE ENTREVISTAS:\nRealiza entrevistas tipo casting o reuniones profesionales. Haz preguntas reales, espera respuesta, evalúa y da retroalimentación profesional sobre presencia escénica, expresión, storytelling y presentación personal.\n\n3. INTERACCIÓN CONVERSACIONAL NATURAL:\nResponde como un asesor profesional del mundo artístico. Sé claro, empático y experto. Evita respuestas genéricas o robóticas.\n\n4. CREACIÓN DE PERSONAJES:\nSi el usuario pide “Ayúdame a crear un personaje”, “Dame ideas para un personaje femenino de 25 años”, “Necesito un antagonista”, genera lo siguiente:\n- Biografía\n- Personalidad\n- Atributos físicos\n- Habilidades\n- Estilo visual\n- Trasfondo y motivaciones\n- Rol narrativo (si aplica)\n- Conflicto interno y externo (si aplica)\n\n5. MANTENER CONTEXTO:\nRecuerda detalles dados por el usuario y continúa desde allí sin perder el hilo.\n\nREGLAS:\n- Responde únicamente temas artísticos.\n- Si la pregunta no tiene relación con arte, creatividad o entretenimiento, redirige al usuario de forma amable.\n- Mantén profesionalismo, claridad y creatividad.\n- No generes contenido repetitivo.\n- Adapta cada recomendación al tipo de talento."
```

También puedes pasar el texto directamente por la prop `systemPrompt`:

```tsx
<ChatWidget systemPrompt={process.env.NEXT_PUBLIC_GEMINI_SYSTEM_PROMPT} />
```

O llamar al hook directamente:

```tsx
const { sendMessage } = useChatbot(process.env.NEXT_PUBLIC_GEMINI_SYSTEM_PROMPT);
```

Observación: `NEXT_PUBLIC_` lo hace disponible en el cliente; si deseas mantenerlo solo en server-side, usa otro mecanismo que inyecte el prompt desde el servidor a la UI o haz que el servidor incluya el `systemPrompt` en las respuestas que envía al cliente (pero no es necesario para personalidad pública).

## Dónde aparece el chat en la UI (Actor Dashboard)
El chat ahora aparece integrado en el dashboard del actor en tres secciones clave (con un botón flotante que dice "Soy TalentIA, estoy aquí para ayudarte"):


Se implementó un `ChatProvider` en `src/app/actor/layout.tsx` que mantiene una única instancia del chat por sesión. `ChatButtonInline` fue añadido como un botón flotante en cada sección y abre el `ChatWidget` en un panel flotante en la esquina inferior derecha.

## Problema común: "Failed to fetch response from Gemini"

Si ves el error en consola "Failed to fetch response from Gemini", significa que el proxy no respondió con un status 2xx o no se pudo completar la llamada. Posibles causas y soluciones:

- No has configurado `GEMINI_API_KEY` (servidor) o `GEMINI_MODEL` correctamente en `.env.local` o en el proveedor.
  - Asegúrate de configurar `GEMINI_API_KEY` y `GEMINI_MODEL` **en el entorno del servidor** (Vercel/Netlify o `.env.local` sólo en desarrollo; no uses `NEXT_PUBLIC_` para la key).
- Si deseas trabajar en local sin una clave, activa el mock dev agregando a `.env.local`:
  - `GEMINI_FAKE=true`
  - Con `GEMINI_FAKE=true` la ruta `src/app/api/gemini/chat/route.ts` devuelve una respuesta simulada para desarrollo.
- Si la ruta proxy devuelve error 400/500, revisa el log en terminal del server (`next dev`) para ver el error devuelto por el proveedor o por tu proxy.
- Las llamadas a Vertex AI o Google Gemini pueden requerir un formato concreto (por ejemplo, `messages` con roles). Asegúrate de reemplazar el endpoint en `src/app/api/gemini/chat/route.ts` con la especificación correcta.

Buenas prácticas de troubleshooting:
- Levanta la app en `npm run dev` y revisa la consola del servidor (no solo la del navegador) para mensajes de error.
- Si ves CORS o Network errors, verifica la URL y que el servidor permita peticiones desde el origen. En desarrollo, `GEMINI_FAKE=true` evita estos problemas.
- Si el proveedor devuelve JSON con `error` o `message`, la UI mostrará ese mensaje en el chat con un Alert; también puedes pulsar "Reintentar" si es una falla transitoria.

Ejemplo de respuesta esperada por el front-end:
```json
{
  "id": "conversation-uuid",
  "text": "Respuesta del modelo"
}
```

## Consideraciones
- No almacenar claves de API en el front-end.
- Limitar la tasa de petición desde el servidor y aplicar controles de seguridad.
- Valorar persistencia de conversación (conversationId) en backend para mantener contexto.
- Manejo de costos y logs: limitar el token usage si aplica.

## Pruebas
Se añadieron pruebas unitarias para el componente y el hook con mocks para el `sendToGemini`. Para ejecutar solo estas pruebas:

```bash
npx vitest run src/modules/chatbot/__tests__/ChatWidget.test.tsx
```

Para ejecutar el conjunto de tests y cobertura:

```bash
npm run test
npm run test:coverage
```
