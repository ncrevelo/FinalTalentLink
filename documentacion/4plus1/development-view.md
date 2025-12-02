# Vista de Desarrollo

La vista de desarrollo describe cómo está organizado el código fuente de TalentLink, qué tecnologías conforman el stack y qué prácticas se siguen para colaborar.

## Stack y dependencias

| Categoría | Herramienta | Uso |
| --- | --- | --- |
| Framework | Next.js 15.4.6 / React 19.1 | App Router, rendering híbrido y Server Components. |
| Lenguaje | TypeScript 5.x | Tipado estricto en todo el proyecto. |
| UI | Tailwind CSS 4, lucide-react | Estilos utilitarios y set de íconos. |
| Backend-as-a-Service | Firebase Auth & Firestore | Autenticación, perfiles, ofertas y mensajes. |
| Media | Cloudinary SDK v2 | Subida de CVs (PDF) e imágenes del portafolio. |

Scripts relevantes (`package.json`):
- `npm run dev` (Next + Turbopack)
- `npm run build`
- `npm run start`
- `npm run lint`

## Estructura del repositorio

```
src/
├── app/                # Páginas App Router y API routes
├── components/         # UI y layout compartido
├── modules/            # Contextos funcionales (auth, actor, onboarding, hirer, etc.)
├── shared/             # Configuración, hooks, constantes, utils y tipos
└── lib/                # Integraciones específicas (p. ej. Cloudinary)
documentacion/          # Guías funcionales y ahora 4+1
```

## Flujos de trabajo de desarrollo

1. **Onboarding del repo**
   - Clonar proyecto, ejecutar `npm install`.
   - Configurar `.env.local` (Firebase + Cloudinary).
   - Aplicar reglas de Firestore según `documentacion/FIRESTORE_SETUP.md`.

2. **Nueva funcionalidad**
   - Crear módulo o extender uno existente en `src/modules/<dominio>` siguiendo la estructura `components/hooks/services/types`.
   - Exportar APIs desde `index.ts` para reducir imports anidados.
   - Añadir rutas en `src/shared/constants` y páginas en `src/app` cuando corresponda.

3. **Estándares de código**
   - Componentes en PascalCase, hooks en camelCase con prefijo `use`.
   - Servicios sin dependencia de UI; manejar Firestore/Auth y devolver datos normalizados.
   - Comentarios solo cuando la lógica no es evidente.
   - Evitar revertir cambios ajenos (entorno compartido).

4. **Revisión y despliegue**
   - Ejecutar `npm run lint` y pruebas manuales clave (login, onboarding, flujos actor/hirer).
   - Crear PR con descripción clara y capturas/links cuando aplique.
   - Despliegue recomendado en Vercel; mantener secrets sincronizados.

## Gestión de configuraciones

- `src/shared/config/firebase.ts` consume variables `NEXT_PUBLIC_*` y expone `auth`, `db`, `googleProvider`.
- `src/lib/cloudinary.ts` soporta tanto `CLOUDINARY_URL` como variables separadas.
- Rules e índices de Firestore viven en la raíz (`firestore.rules`, `firestore.indexes.json`).

Esta vista asegura que cada contribuidor comprenda dónde colocar nuevo código, cómo depende de servicios externos y qué convenciones mantener para preservar la cohesión del proyecto.
