# Manual de Usuario TalentLink

## 1. Propósito y alcance
TalentLink es una plataforma web que conecta talentos creativos (actores, actrices y perfiles artísticos) con contratantes. Este manual describe los pasos para acceder, completar el onboarding y utilizar las principales funcionalidades disponibles para actores y contratantes.

## 2. Requisitos previos
- **Navegador compatible:** versión reciente de Chrome, Edge, Safari o Firefox.
- **Cuenta registrada en TalentLink:** creada vía correo y contraseña o mediante Google.
- **Conexión estable a internet.**
- **Configuración inicial completada por el equipo técnico:** credenciales Firebase y reglas de seguridad activas.

## 3. Acceso a la plataforma
1. Ingresa a `https://talentlink.local` (o la URL asignada en tu entorno).
2. Si no has iniciado sesión serás redirigido a `/auth/login`.
3. Elige uno de los métodos disponibles:
   - **Correo y contraseña:** completa los campos y haz clic en *Iniciar sesión*.
   - **Continuar con Google:** se abrirá el selector de cuentas de Google.
4. Si olvidaste la contraseña, selecciona *¿Olvidaste tu contraseña?* para recibir un correo de recuperación.
5. Tras autenticarse con éxito, la aplicación verifica si debes completar el onboarding y te redirige automáticamente.

## 4. Onboarding guiado
Después del primer inicio de sesión verás el asistente de onboarding (`/onboarding`). Consta de tres pasos:
1. **Seleccionar rol:** actor o contratante.
2. **Completar perfil:**
   - **Actor:** información artística, experiencia, habilidades, materiales (CV y book fotográfico).
   - **Contratante:** datos de la compañía, proyectos activos y modos de contacto.
3. **Confirmación:** revisa los datos y finaliza. El botón *Ir al dashboard* te lleva a la vista inicial correspondiente.

Si cierras sesión durante el proceso, al volver a entrar retomarás el paso pendiente.

## 5. Navegación general
- **Barra superior:** muestra la marca, acceso a módulos según el rol y opciones de sesión.
- **Layout principal:** organiza la navegación lateral y el contenido central.
- **Protecciones:** las rutas verifican que tengas sesión activa, rol correcto y onboarding completo.

### Rutas principales por rol
| Rol | Ruta | Descripción |
| --- | --- | --- |
| Actor | `/actor/dashboard` | Panel con métricas, próximos hitos y accesos rápidos. |
| Actor | `/actor/jobs` | Catálogo filtrable de oportunidades activas. |
| Actor | `/actor/applications` | Seguimiento de postulaciones activas e historial. |
| Actor | `/actor/messages` | Centro de mensajes (solo recepción) enviados por contratantes. |
| Contratante | `/hirer/dashboard` | Panel inicial con accesos para crear y gestionar vacantes. |
| Contratante | `/hirer/jobs/create` | Inicio de la creación de vacantes (formulario). |
| Contratante | `/hirer/jobs/manage` | Gestión del portafolio de proyectos publicados. |
| Ambos | `/dashboard` | Punto neutro; redirige al módulo propio según el rol. |

## 6. Experiencia para actores
### 6.1 Dashboard del actor
- **Encabezado con métricas:** aplicaciones activas, entrevistas agendadas, ofertas y mensajes sin leer.
- **Acción *Actualizar*:** recalcula métricas y estados en vivo.
- **Bloque “Mis progresos”:** lista de postulaciones con etapa, próximos hitos y avisos.
- **Centro de mensajes:** muestra el inbox y permite marcar mensajes como leídos.

### 6.2 Catálogo de empleos (`/actor/jobs`)
1. Ajusta filtros por departamento, modalidad, experiencia, rango salarial o palabras clave.
2. Explora las tarjetas con descripción, requisitos y llamada a la acción *Postularme*.
3. Abre el **modal de postulación** para completar carta de presentación y adjuntar materiales.
4. Después de enviar, recibirás un mensaje de éxito y la vacante aparecerá en *Mis progresos*.

### 6.3 Mis postulaciones (`/actor/applications`)
- División automática entre **Procesos activos** y **Historial**.
- Cada tarjeta muestra status (Aplicado, En revisión, Entrevista, Oferta, Contratado, Rechazado o Retirado), notas y actividades.
- Usa el botón *Reintentar* si aparece un error al cargar datos.

### 6.4 Mensajes (`/actor/messages`)
- Bandeja de entrada en tiempo real para mensajes enviados por contratantes o por el sistema.
- Puedes marcar mensajes como leídos para limpiar alertas, pero no responder desde la plataforma.

### 6.5 Carga de archivos
| Tipo | Requisito | Dónde se usa |
| --- | --- | --- |
| CV | Formato PDF, mínimo 1 KB y máximo 10 MB. | Modal de postulación y formularios de onboarding. |
| Fotografías/Book | PNG, JPG o WebP hasta 5 MB por archivo. | Portafolio del actor. |

Cuando subas archivos, espera la confirmación antes de cerrar el modal. Los archivos se almacenan en Cloudinary y el sistema guarda la URL en tu perfil.

## 7. Experiencia para contratantes
### 7.1 Dashboard del contratante
- Cabecera propia con accesos directos a *Ir a inicio* y *Cerrar sesión*.
- Dentro del módulo podrás visualizar indicadores básicos, atajos para crear vacantes y enlaces hacia herramientas de gestión.

### 7.2 Gestión de vacantes
1. Navega a `/hirer/jobs/create` para comenzar una publicación.
2. Completa los detalles del proyecto: título, departamento, descripción, rango salarial y requisitos.
3. Guarda el borrador o publícalo para que aparezca en el catálogo del actor.
4. En `/hirer/jobs/manage` puedes editar, pausar o cerrar vacantes.

### 7.3 Mensajería hacia actores
- Desde el panel del contratante puedes enviar mensajes a candidatos desde la colección `jobMessages` (interfaz interna). Los actores los verán en su inbox.
- Respeta el canal unidireccional: los actores no pueden responder dentro de TalentLink.

## 8. Buenas prácticas de uso
- Mantén tu perfil completo; la plataforma bloquea módulos hasta que termines el onboarding.
- Actualiza tus datos regularmente para que el algoritmo de recomendaciones sea preciso.
- Revisa la bandeja de mensajes antes de cada audición para no perder instrucciones.
- Cierra sesión al finalizar si compartes el dispositivo.

## 9. Solución de problemas frecuentes
| Situación | Posible causa | Acción recomendada |
| --- | --- | --- |
| "Missing or insufficient permissions" durante onboarding | Reglas de Firestore sin publicar. | Contacta al equipo técnico para desplegar `firestore.rules` o usar reglas de desarrollo. |
| No puedo subir mi CV | El archivo no es PDF o excede el límite. | Verifica el formato y peso; intenta nuevamente. |
| Sesión expirada | Pasó demasiado tiempo o se cerró en otra pestaña. | Vuelve a iniciar sesión desde `/auth/login`. |
| No veo mi dashboard | Tu perfil aún requiere onboarding. | Completa el asistente; al terminar se habilitarán las rutas. |
| Mensajes no aparecen | Conexión inestable o sin mensajes nuevos. | Recarga la página; si persiste, avisa soporte con la hora del incidente. |

## 10. Contacto y soporte
- **Soporte funcional:** correo interno del proyecto o botón “Contacta soporte” del onboarding.
- **Soporte técnico:** equipo de desarrollo de TalentLink (ver manual de desarrolladores).

Mantén este manual accesible para nuevos usuarios y compártelo antes de sus primeras sesiones guiadas.
