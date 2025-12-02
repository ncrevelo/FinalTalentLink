# Vista de Procesos

La vista de procesos modela los flujos en tiempo de ejecución. Se destacan tres procesos críticos.

## 1. Inicio de sesión y redirección por rol

```mermaid
sequenceDiagram
  participant Usuario
  participant UI as Next.js App
  participant Auth as Firebase Auth
  participant Profile as UserProfileService

  Usuario->>UI: Envía credenciales / Google OAuth
  UI->>Auth: signInWithEmail / signInWithPopup
  Auth-->>UI: UserCredential
  UI->>Profile: needsOnboarding(uid)
  Profile-->>UI: true/false
  alt Requiere onboarding
    UI->>Usuario: Redirige a /onboarding
  else Perfil completo
    UI->>Profile: getUserProfile(uid)
    Profile-->>UI: Perfil + rol
    UI->>Usuario: Redirige a /actor o /hirer dashboard
  end
```

## 2. Proceso de onboarding

```mermaid
flowchart LR
  Start[Inicio wizard] --> Step1[Seleccionar rol]
  Step1 --> Step2[Completar formulario (Actor/Hirer)]
  Step2 --> Submit[/submitOnboarding/]
  Submit -->|Actor| ServiceActor[completeActorOnboarding]
  Submit -->|Hirer| ServiceHirer[completeHirerOnboarding]
  ServiceActor --> Firestore[(Firestore)]
  ServiceHirer --> Firestore
  Firestore --> Step3[Confirmación]
  Step3 --> Refresh[refreshOnboardingStatus]
  Refresh --> Redirect[Ir al dashboard correspondiente]
```

## 3. Postulación a oferta (actor)

```mermaid
sequenceDiagram
  participant ActorUI as Actor UI
  participant Hook as useActorApplications
  participant Service as ActorJobService
  participant Firestore

  ActorUI->>Hook: click "Postular"
  Hook->>Service: applyToJob(actorUid, jobId, data)
  Service->>Firestore: Verificar postulaciones existentes
  Firestore-->>Service: Resultado
  alt Ya existe
    Service-->>Hook: Error (duplicado)
    Hook-->>ActorUI: Mostrar alerta
  else Nueva postulación
    Service->>Firestore: Crear jobApplication + timeline
    Service->>Firestore: Actualizar contadores/métricas
    Service-->>Hook: Resultado OK
    Hook-->>ActorUI: Estado éxito y refrescar listas
  end
```

## Consideraciones de concurrencia
- Los hooks reutilizan `onSnapshot` para obtener datos en tiempo real y minimizar estados inconsistentes.
- Los servicios utilizan transacciones ligeras (verificación previa en Firestore) para evitar duplicados.
- Cloudinary se usa de manera síncrona dentro de API routes; si falla, la UI informa sin alterar Firestore.

Con estos procesos se garantiza que la aplicación coordina autenticación, captura de perfiles y flujos de postulación de forma consistente.
