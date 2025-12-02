# Configuración de Email - Contact Form

## Resend Email Service

El formulario de contacto ahora usa **Resend** para enviar emails reales al equipo de soporte.

### Configuración

1. **Crear cuenta en Resend**:
   - Ve a [resend.com](https://resend.com) y crea una cuenta gratuita
   - Verifica tu email

2. **Obtener API Key**:
   - En el dashboard de Resend, ve a "API Keys"
   - Crea una nueva API Key
   - Copia la API Key (empieza con `re_`)

3. **Configurar en el proyecto**:
   - Abre el archivo `.env.local`
   - Reemplaza `tu_api_key_de_resend_aqui` con tu API Key real:
   ```
   RESEND_API_KEY=re_1234567890abcdef
   ```

4. **Configurar dominio remitente** (opcional pero recomendado):
   - En Resend, ve a "Domains"
   - Agrega y verifica tu dominio (ej: `talentlink.com`)
   - Actualiza el `from` en `src/app/api/contact/route.ts`:
   ```typescript
   from: 'TalentLink <contacto@tu-dominio.com>',
   ```

### Funcionamiento

- Los emails se envían a: `soporte@talentlink.com` (cambia esto en el código)
- El email incluye: nombre, email del usuario, asunto y mensaje
- Los usuarios pueden responder directamente al email del remitente
- Si no hay API Key configurada, se simula el envío (solo para desarrollo)

### Testing

Para probar el formulario de contacto:
1. Ve a `http://localhost:3000/contact`
2. Llena el formulario y envíalo
3. Revisa la consola del servidor para logs
4. Si tienes Resend configurado, revisa tu inbox

### Troubleshooting

- **Error "RESEND_API_KEY no configurada"**: Agrega la API Key al `.env.local`
- **Error de envío**: Verifica que la API Key sea válida en Resend
- **Emails no llegan**: Revisa la carpeta de spam y configura SPF/DKIM en Resend</content>
<parameter name="filePath">a:/nata/TalentLinkFinal/documentacion/EMAIL_SETUP.md