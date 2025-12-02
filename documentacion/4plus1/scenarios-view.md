# Vista de Escenarios (Casos de Uso)

Esta vista valida las decisiones arquitectónicas mediante escenarios clave que ejercitan distintos componentes.

## Escenario 1: Actor completa onboarding y accede a su dashboard

**Objetivo:** Garantizar que los flujos de autenticación, creación de perfil y redirección funcionen sin intervención manual.

1. Usuario crea cuenta con Google.
2. `AuthProvider` detecta sesión y redirige a `/onboarding` porque no existe perfil.
3. Actor selecciona rol, completa datos y adjunta CV/portafolio (subida a Cloudinary).
4. `UserProfileService.completeActorOnboarding` persiste el perfil en `talentlink_users/users/actor/{uid}`.
5. Se invoca `refreshOnboardingStatus`, el contexto obtiene el perfil y navega a `/actor/dashboard`.
6. Dashboard solicita métricas, postulaciones y mensajes; cada hook ejecuta queries filtradas por `uid`.

**Riesgos cubiertos:** integridad de datos, dependencia de Cloudinary, consistencia entre Auth y Firestore.

## Escenario 2: Contratante publica vacante y envía mensaje a actor

1. Contratante inicia sesión y accede a `/hirer/jobs/create`.
2. Completa formulario (FireStore `jobs` collection) y publica oferta.
3. La oferta aparece en `/actor/jobs`; un actor se postula.
4. En el panel del contratante se filtra la postulación y se crea un mensaje en `jobMessages` dirigido al actor.
5. `ActorMessageCenter` escucha `onSnapshot` para ese `actorUid` y muestra el mensaje como no leído.
6. Actor marca el mensaje como leído; el servicio actualiza el flag y decrementa el contador de pendientes.

**Riesgos cubiertos:** permisos cruzados, consistencia entre vistas actor/hirer, actualización de métricas en tiempo real.

## Escenario 3: Error de permisos en Firestore

1. Se despliega la aplicación en nuevo entorno sin reglas actualizadas.
2. Al completar onboarding, Firestore responde `permission-denied`.
3. El servicio captura la excepción y muestra mensaje amigable sugerido en `manual.md`.
4. El desarrollador consulta `documentacion/FIRESTORE_SETUP.md`, aplica reglas y reintenta.

**Riesgos cubiertos:** observabilidad y manejos de fallos en operaciones críticas.

## Escenario 4: Upload fallido en Cloudinary

1. Actor intenta subir imagen >5MB.
2. API route `actor-media/route.ts` valida tamaño y responde HTTP 400 con mensaje “Cada imagen debe pesar máximo 5 MB”.
3. La UI del modal muestra el error e invita a elegir otro archivo sin romper el formulario.

**Riesgos cubiertos:** validación de entradas, experiencia de usuario resiliente.

Estos escenarios demuestran cómo las vistas lógica, de procesos y física trabajan en conjunto para ofrecer una plataforma consistente a usuarios finales y equipos internos.
