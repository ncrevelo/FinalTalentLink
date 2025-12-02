# Vista Física

Modela la infraestructura objetivo para ejecutar TalentLink.

```mermaid
graph LR
  User[Usuarios (Actores / Contratantes)]
  Browser[Browser / Mobile Web]
  Vercel[Vercel (Next.js App)]
  Firebase[(Firebase Project)]
  subgraph Firebase Services
    Auth[Firebase Auth]
    Firestore[Cloud Firestore]
    Storage[Firestore Rules/Indexes]
  end
  Cloudinary[(Cloudinary Account)]
  Analytics[(Observabilidad: Vercel Analytics / Firebase Logging)]

  User --> Browser --> Vercel
  Vercel --> Auth
  Vercel --> Firestore
  Vercel --> Cloudinary
  Firestore --> Analytics
  Vercel --> Analytics
```

## Componentes físicos

| Componente | Descripción | Consideraciones |
| --- | --- | --- |
| Cliente web | Navegador moderno (Chrome, Edge, Safari, Firefox) | Requiere JS habilitado y soporte para Web Crypto (Firebase). |
| Hosting Next.js | Vercel o servidor Node 18+ | Configurar variables de entorno (Firebase + Cloudinary). |
| Firebase Auth | Servicio gestionado | Configurar proveedores Email/Password y Google. |
| Cloud Firestore | Base de datos NoSQL | Importar `firestore.rules` y `firestore.indexes.json`. |
| Cloudinary | Media storage | Garantizar límites de peso y carpetas (`talentlink/actor-*`). |
| Analítica/Logs | Vercel Analytics + Firebase Console | Facilita monitoreo de errores y performance. |

## Redes y seguridad
- Todo el tráfico se cifra vía HTTPS (Vercel y Firebase impiden tráfico plano).
- Reglas de Firestore limitan operaciones a usuarios autenticados; se recomienda endurecer reglas para colecciones específicas (ej. solo contratantes pueden escribir en `jobMessages`).
- Cloudinary usa claves privadas almacenadas como secretos en el entorno de despliegue.
- Para entornos corporativos se sugiere habilitar dominios autorizados en Firebase Auth.
