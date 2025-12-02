# Sistema de Mensajes de Contacto

## Descripción

El sistema de mensajes de contacto permite a los usuarios (tanto autenticados como no autenticados) enviar mensajes al equipo de soporte de TalentLink. Los mensajes se almacenan en Firestore y pueden ser gestionados por administradores.

## Funcionamiento

### Colección en Firestore: `contactMessages`

Cada mensaje se guarda con la siguiente estructura:

```typescript
{
  name: string,           // Nombre del remitente
  email: string,          // Email del remitente
  subject: string,        // Asunto del mensaje
  message: string,        // Contenido del mensaje
  status: string,         // 'unread' | 'read' | 'replied' | 'archived'
  createdAt: Timestamp,   // Fecha de creación
  ipAddress: string,      // IP del remitente (para moderación)
  userAgent: string       // User agent del navegador
}
```

### Reglas de Seguridad

- **Creación**: Permitida sin autenticación (cualquier usuario puede enviar mensajes)
- **Lectura**: Solo administradores autenticados pueden ver los mensajes
- **Actualización**: Solo administradores pueden cambiar el estado (marcar como leído, respondido, etc.)

### API Endpoint

**POST** `/api/contact`

**Request Body:**
```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "subject": "Problema con mi cuenta",
  "message": "No puedo acceder a mi perfil..."
}
```

**Response (éxito):**
```json
{
  "success": true,
  "message": "Mensaje enviado exitosamente",
  "messageId": "abc123..."
}
```

**Response (error):**
```json
{
  "error": "Descripción del error"
}
```

## Gestión de Mensajes

### Para Administradores

Los administradores pueden:

1. **Ver mensajes**: Acceder a todos los mensajes en la colección `contactMessages`
2. **Marcar como leído**: Cambiar `status` de 'unread' a 'read'
3. **Marcar como respondido**: Cambiar `status` a 'replied'
4. **Archivar**: Cambiar `status` a 'archived'

### Dashboard de Administración (Futuro)

Se recomienda crear un dashboard en `/admin/contact` para:

- Listar todos los mensajes ordenados por fecha
- Filtrar por estado (unread, read, replied, archived)
- Buscar por email, nombre o contenido
- Responder directamente desde el dashboard
- Exportar mensajes para respaldo

## Validación

### Validaciones del Frontend

- Nombre: Requerido, no vacío
- Email: Requerido, formato válido
- Asunto: Requerido, no vacío
- Mensaje: Requerido, mínimo 10 caracteres

### Validaciones del Backend

- Todas las validaciones del frontend más:
- Email: Regex de validación
- Sanitización de datos (trim, lowercase para email)

## Logs y Monitoreo

Cada mensaje exitoso se registra en la consola del servidor con:
- ID del documento en Firestore
- Información del remitente
- Timestamp

## Consideraciones de Seguridad

1. **Rate Limiting**: Considera implementar rate limiting para prevenir spam
2. **Captcha**: Agregar reCAPTCHA para usuarios no autenticados
3. **Moderación**: Monitorear IPs sospechosas
4. **Privacidad**: Los datos se almacenan según la política de privacidad

## Próximas Mejoras

- [ ] Sistema de notificaciones por email a administradores
- [ ] Dashboard de administración
- [ ] Categorización automática de mensajes
- [ ] Integración con sistema de tickets
- [ ] Respuestas automáticas para preguntas frecuentes</content>
<parameter name="filePath">a:/nata/TalentLinkFinal/documentacion/CONTACT_SYSTEM.md