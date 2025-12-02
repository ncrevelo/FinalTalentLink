# Vista Lógica

La vista lógica organiza los principales módulos de TalentLink y sus relaciones, siguiendo la arquitectura modular descrita en `documentacion/ARCHITECTURE.md`.

## Capas principales

| Capa | Descriptor | Responsabilidad |
| --- | --- | --- |
| Presentación | `src/app`, `src/components` | Páginas de Next.js (App Router), layouts y componentes UI reutilizables. |
| Dominio | `src/modules/*` | Lógica de negocio agrupada por contexto: autenticación, actor, contratante, onboarding, dashboard, etc. |
| Compartidos | `src/shared/*` | Configuración (Firebase), constantes, hooks, utilidades y tipos globales. |
| Integración externa | Firebase Auth/Firestore, Cloudinary | Servicios gestionados consumidos desde los módulos. |

## Relación entre módulos

```mermaid
graph TD
  subgraph Presentation
    AP[App Router Pages]
    UI[UI Components]
    Layout[Layout Components]
  end

  subgraph Domain
    Auth[Auth Module]
    Onboarding[Onboarding Module]
    Actor[Actor Module]
    Hirer[Hirer Module]
    Dashboard[Dashboard Module]
  end

  Shared[Shared Config + Utils]
  Firebase[(Firebase Auth/Firestore)]
  Cloudinary[(Cloudinary Storage)]

  AP --> UI
  AP --> Layout
  AP --> Auth
  AP --> Actor
  AP --> Onboarding
  AP --> Hirer
  AP --> Dashboard

  UI --> Shared
  Layout --> Shared

  Auth --> Shared
  Onboarding --> Shared
  Actor --> Shared
  Hirer --> Shared
  Dashboard --> Shared

  Auth --> Firebase
  Onboarding --> Firebase
  Actor --> Firebase
  Hirer --> Firebase

  Actor --> Cloudinary
  Onboarding --> Cloudinary
```

## Componentes clave

- **AuthProvider (`modules/auth/hooks/useAuth.tsx`)**: expone el contexto de usuario y controla redirecciones por rol.
- **UserProfileService**: encapsula lecturas/escrituras de perfiles y estado de onboarding.
- **ActorJobService**: administra ofertas, postulaciones y mensajes de los talentos.
- **ProtectedRoute**: protege layouts y páginas sensibles.

La separación estricta entre Presentación, Dominio y Recursos Compartidos permite evolucionar cada módulo sin afectar el resto, y facilita el testeo individual de servicios/hocs.
