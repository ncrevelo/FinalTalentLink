# Manual para Desarrolladores TalentLink

## 1. Resumen técnico
TalentLink es una aplicación Next.js (App Router) escrita en TypeScript que ofrece dos experiencias principales: actores y contratantes. La aplicación consume Firebase (Auth + Firestore) y usa Cloudinary para almacenar CVs/imágenes. Este documento centraliza la información que un nuevo desarrollador necesita para configurar, mantener y extender la plataforma.

## 2. Stack y dependencias clave
| Área | Herramienta | Notas |
| --- | --- | --- |
| UI | Next.js 15.4.6 + React 19 | App Router, componentes cliente/servidor. |
| Lenguaje | TypeScript 5 | `strict` habilitado. |
| Estilos | Tailwind CSS 4 | Configuración en `postcss.config.mjs` y `globals.css`. |
| Autenticación | Firebase Auth 12.2.1 | Soporta email/contraseña y Google.
| Datos | Firestore | Colecciones anidadas bajo `talentlink_users`. |
| Storage | Cloudinary SDK v2 | Uploads de CV (PDF) y portafolio (imágenes). |
| Iconografía | lucide-react | Usado por componentes UI. |

Scripts disponibles (`package.json`):
- `npm run dev`: desarrollo con Turbopack.
- `npm run build`: compilación para producción.
- `npm run start`: servir build.
- `npm run lint`: linting oficial de Next.js.

## 3. Estructura del repositorio
```
src/
├── app/                     # Rutas App Router (Next.js)
│   ├── actor/               # Módulo protegido para talentos
│   ├── hirer/               # Layout y vistas para contratantes
│   ├── onboarding/          # Asistente de registro
│   ├── auth/                # Login / reset password
│   ├── api/uploads/*        # Endpoints Next API para Cloudinary
│   └── dashboard, landing   # Páginas base
├── components/              # UI y layout reutilizable
├── modules/                 # Lógica agrupada por dominio
│   ├── actor/               # Componentes, hooks y servicios del talento
│   ├── auth/                # Contexto y servicios de autenticación
│   ├── onboarding/          # Formularios y servicios de perfil
│   └── ...                  # dashboard, jobs, profile, shared
└── shared/                  # Config, constantes, hooks y utilidades comunes
```
Documentación funcional adicional se encuentra en `documentacion/*.md`.

## 4. Configuración local
1. **Instala dependencias:** `npm install`.
2. **Variables de entorno:** crea `.env.local` en la raíz con:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...
   CLOUDINARY_API_CLOUD_NAME=...
   CLOUDINARY_API_KEY=...
   CLOUDINARY_API_SECRET=...
   # opcional: CLOUDINARY_URL=cloudinary://key:secret@cloud
   ```
3. **Reglas de Firestore:** usa `firestore.rules` incluido o, en desarrollo, aplica las reglas abiertas descritas en `documentacion/FIRESTORE_SETUP.md`.
4. **Índices:** si aparecen advertencias en la consola de Firebase, crea los índices mencionados por la consola para consultas compuestas.
5. **Arranque:** `npm run dev` y abre `http://localhost:3000`.

## 5. Arquitectura funcional
### 5.1 Autenticación y roles
- `src/modules/auth/hooks/useAuth.tsx` envuelve la App con `AuthProvider`.
- Escucha `onAuthStateChanged`, consulta Firestore mediante `UserProfileService` y determina si el usuario necesita onboarding.
- Redirecciona automáticamente según el rol (`ROUTES` en `src/shared/constants`).
- Expone helpers (`signIn`, `signUp`, `signInWithGoogle`, `signOut`, `resetPassword`).

### 5.2 Onboarding y perfiles
- `OnboardingWizard` guía por tres pasos: rol, datos, confirmación.
- `useOnboarding` maneja pasos, errores y persiste datos via `UserProfileService`.
- Firestore guarda perfiles en `talentlink_users/users/{actor|hirer|admin}/{uid}` con `isProfileComplete` y timestamps.
- `refreshOnboardingStatus` fuerza la recarga del perfil después de completar el flujo.

### 5.3 Módulo de actores
- **Servicios:** `ActorJobService` (consultas de ofertas, postulaciones, métricas, mensajes). Normaliza documentos, evita postulaciones duplicadas y usa `increment` para contadores.
- **Hooks:** `useActorDashboardMetrics`, `useActorApplications`, `useActorMessages`, etc., encapsulan estados de carga, paginación y suscripciones `onSnapshot`.
- **Componentes:** `ActorDashboardHeader`, `ActorActiveJobsSection`, `ActorApplicationsList`, `ActorMessageCenter`, `JobApplicationModal`, `ActorJobFilters`.
- **Rutas:** `/actor/layout.tsx` protege el módulo verificando rol `UserRole.ACTOR`. Las vistas (`dashboard`, `jobs`, `applications`, `messages`) son componentes cliente.

### 5.4 Módulo de contratantes
- `src/app/hirer/layout.tsx` integra `ProtectedRoute`, cabecera propia y acciones para regresar al home o cerrar sesión.
- Las vistas de creación/gestión de vacantes están scaffolded en `src/app/hirer/jobs/*` para continuar desarrollo.

### 5.5 Mensajería
- Los mensajes unidireccionales se almacenan en la colección `jobMessages`. Los actores solo leen y marcan como vistos; los contratantes escriben desde su panel.
- `ActorMessageCenter` escucha cambios en tiempo real y muestra badges de no leídos.

### 5.6 Uploads (Cloudinary)
- API routes (`src/app/api/uploads/actor-cv` y `actor-media`) reciben archivos vía `multipart/form-data`, validan tipo/tamaño y usan `getCloudinaryClient()`.
- CV: PDF, 1 KB–10 MB, guardado en `talentlink/actor-cvs` como recurso `raw`.
- Book: imágenes JPG/PNG/WebP <=5 MB transformadas a 2400×2400 máx.
- Los endpoints devuelven `secure_url`, `publicId` y metadatos para persistir en Firestore.

## 6. Flujo de datos
1. **Login:** usuario envía credenciales → Firebase Auth responde → `AuthProvider` detecta sesión.
2. **Perfil:** `UserProfileService.needsOnboarding` consulta Firestore → determina redirecciones.
3. **Actor Dashboard:** hooks llaman a `ActorJobService` → Firestore queries (con filtros por `uid`) → UI actualiza métricas, postulaciones y mensajes.
4. **Postulación:** `ActorJobService.applyToJob` valida duplicados, crea documento en `jobApplications`, actualiza contadores y dispara notificaciones.
5. **Mensajes:** contratante crea registro en `jobMessages` → `ActorMessageCenter` recibe `onSnapshot` y actualiza UI.

## 7. Estándares de desarrollo
- **Convenciones:** documentadas en `documentacion/ARCHITECTURE.md` y `PROJECT_STATUS.md` (nomenclatura, estructura de módulos, principios de separación).
- **Componentes:** preferir composición sobre herencia. Exportar desde `index.ts` en cada módulo.
- **Hooks:** manejar loading/error localmente y exponer funciones `refetch`.
- **Servicios:** sin dependencias de UI; una sola responsabilidad (lectura/escritura Firestore, Cloudinary, etc.).
- **Comentarios:** solo cuando la lógica no sea evidente; evita descripciones triviales.

## 8. Calidad y pruebas
- **Linting:** ejecuta `npm run lint` antes de abrir PRs.
- **Testing:** aún no hay suites implementadas; la estructura sugerida está en `documentacion/ARCHITECTURE.md`. Para nuevos módulos crea `__tests__` siguiendo la estructura propuesta.
- **Verificaciones manuales:**
  1. Login con email y Google.
  2. Onboarding actor/hirer.
  3. Postulación y actualización de métricas.
  4. Upload de CV/imágenes.
  5. Redirecciones por rol.

## 9. Despliegue y operaciones
- **Hosting recomendado:** Vercel (Next.js) + Firebase como backend gestionado.
- **Secretos:** configura variables en el dashboard de Vercel o en el servicio seleccionado.
- **Reglas Firestore:** despliega con `firebase deploy --only firestore:rules` antes de exponer entornos productivos.
- **Monitoreo:** Firebase console para Auth/Firestore. Para la UI, habilita Vercel Analytics o una herramienta externa.

## 10. Roadmap técnico sugerido
1. Completar formularios reales en `/hirer/jobs/*` y conectarlos a Firestore.
2. Añadir listeners en Navbar para mostrar contadores en tiempo real.
3. Implementar notificaciones push o WebSockets (p. ej. Firebase Cloud Messaging) para nuevos mensajes.
4. Crear pruebas unitarias para servicios y hooks críticos.
5. Automatizar despliegues con CI/CD (GitHub Actions) que ejecuten lint + tests + deploy a Vercel/Firebase.

## 11. Soporte y contacto
- **Documentación:** revisa `documentacion/` para contexto histórico.
- **Consultas técnicas:** coordina con el mantenedor del repositorio (`ncrevelo`) o el equipo asignado al módulo.
- **Contribuciones:** crea ramas feature (`feature/<tema>`), abre PR con descripción clara y enlaza manuales correspondientes.

Con este manual deberías poder levantar el entorno local, comprender los flujos principales y extender la plataforma respetando la arquitectura existente.
