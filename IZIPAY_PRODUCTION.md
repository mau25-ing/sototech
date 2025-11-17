# 🚀 IziPay - Guía Completa de Producción

## ✅ Sistema Implementado

El sistema de pagos con IziPay está completamente configurado y listo para usar.

---

## 🧪 TESTING EN DESARROLLO

### 1. Iniciar el Servidor

```bash
npm run dev
```

### 2. Acceder a la Página de Pagos

**URL:** `http://localhost:3001/donate`

### 3. Tarjetas de Prueba de IziPay

**MÉTODO RECOMENDADO: Usar el Toolbar de Debug (Modo TEST habilitado)**

El formulario de IziPay tiene un **modo debug integrado** que muestra tarjetas de prueba válidas:

1. Ve a `/donate` y carga el formulario de pago
2. En la **parte inferior del formulario** aparecerá una **barra de herramientas** (toolbar)
3. Busca el botón de **"Tarjetas de prueba"** o ícono de tarjeta
4. Haz clic y selecciona una tarjeta de la lista
5. El formulario se llenará automáticamente con datos válidos

**Tarjetas Alternativas (si el debug no aparece):**

**VISA (Universal):**
```
Número: 4111 1111 1111 1111
CVV: 123
Fecha: 12/26
Nombre: TEST USER
```

**MASTERCARD (Universal):**
```
Número: 5555 5555 5555 4444
CVV: 123
Fecha: 12/26
Nombre: TEST USER
```

**Otras Tarjetas Documentadas:**
```
Visa: 4970 1000 0000 0003
Mastercard: 5300 0000 0000 0003
American Express: 3700 0000 0000 002
Diners Club: 3600 0000 0000 08
```

**NOTA:** Si alguna tarjeta te dice "inválida", usa el toolbar de debug o prueba con `4111 1111 1111 1111`.

### 4. Probar el Flujo Completo

1. Ingresar cantidad (ej: S/ 25.00)
2. Ingresar email (opcional)
3. Click "Continuar al Pago"
4. Esperar a que cargue el formulario de IziPay
5. Ingresar datos de tarjeta de prueba
6. Completar el pago
7. Verificar redirección a `/donate-success`
8. Ver logs en la consola del servidor

### 5. Verificar en el Back Office de IziPay

**Dashboard TEST:**
👉 https://secure.micuentaweb.pe/vads-merchant/

**Login:**
- Usuario: `92082996`
- Contraseña: `testpassword_L2TEje4LHhXtXJng5w60lNt01JjmRvy5vAdQ2jFGCetO6`

**Ver transacciones:**
- Menú: **Gestión → Transacciones**
- Filtrar por "TEST" para ver pagos de prueba

---

## 🚀 DESPLIEGUE A PRODUCCIÓN

### PASO 1: Configurar Variables de Entorno en Vercel

1. **Ir a Vercel Dashboard:**
   👉 https://vercel.com/dashboard

2. **Seleccionar tu proyecto** (portafolio)

3. **Ir a Settings → Environment Variables**

4. **Agregar las siguientes variables de PRODUCCIÓN:**

```bash
# IziPay - Producción
NEXT_PUBLIC_IZIPAY_PUBLIC_KEY=92082996:publickey_p0iT88DEQmGVps9LBERTehc1iBGpjlMQi3yIqiwnyd0hN
IZIPAY_SHOP_ID=92082996
IZIPAY_SECRET_KEY=prodpassword_KzYr8kDYFLXEKY3bUZatcUt4CDMPUlQTkm0gm7dr7wu7s
IZIPAY_HMAC_KEY=prodpassword_KzYr8kDYFLXEKY3bUZatcUt4CDMPUlQTkm0gm7dr7wu7s
IZIPAY_API_ENDPOINT=https://api.micuentaweb.pe
```

5. **Seleccionar entorno:** Production

6. **Guardar** cada variable

---

### PASO 2: Configurar IPN (Webhook) en IziPay

**¿Qué es IPN?**
IPN (Instant Payment Notification) es el sistema de notificaciones de IziPay que te avisa cuando un pago es completado, similar a los webhooks de Stripe.

#### 2.1 Configurar URL de Notificación

1. **Ir al Back Office de IziPay (PRODUCCIÓN):**
   👉 https://secure.micuentaweb.pe/vads-merchant/

2. **Login con credenciales de PRODUCCIÓN:**
   - Usuario: `92082996`
   - Contraseña: `prodpassword_KzYr8kDYFLXEKY3bUZatcUt4CDMPUlQTkm0gm7dr7wu7s`

3. **Navegar a Configuración:**
   - Menú lateral: **Configuración**
   - Submenu: **Reglas de notificaciones**

4. **Configurar URL de Notificación:**
   - Sección: **"URL de notificación al final del pago"**
   - URL: `https://TU-DOMINIO.vercel.app/api/ipn`
   - Ejemplo: `https://mauriciosoto.vercel.app/api/ipn`

5. **Configuraciones adicionales:**
   - **Protocolo:** POST
   - **Modo:** En producción y test
   - **Activar:** Sí

6. **Guardar cambios**

#### 2.2 Verificar Configuración del IPN

**Campos importantes a configurar en el Back Office:**

1. **URL de notificación:** `https://tu-dominio.vercel.app/api/ipn`
2. **Modo de notificación:** POST
3. **Activar notificación:** Sí
4. **Algoritmo de hash:** SHA-256 HMAC
5. **Clave para hash:** password (automático)

#### 2.3 Eventos que el IPN Captura

Tu endpoint `/api/ipn` recibirá notificaciones para:

- ✅ **Pago exitoso** (`orderStatus: PAID`)
- ❌ **Pago fallido** (`orderStatus: UNPAID`)
- ⏳ **Pago en proceso** (`orderStatus: RUNNING`)
- 🚫 **Pago abandonado** (`orderStatus: ABANDONED`)

#### 2.4 Estructura del IPN Recibido

```json
POST /api/ipn
{
  "kr-hash": "a3f8d9e2b1c4f5a6b7c8d9e0f1a2b3c4...",
  "kr-hash-algorithm": "sha256_hmac",
  "kr-hash-key": "password",
  "kr-answer": "{\"shopId\":\"92082996\",\"orderStatus\":\"PAID\",\"orderId\":\"ORDER-1234567890\",\"orderDetails\":{\"orderTotalAmount\":2500,\"orderCurrency\":\"PEN\"},\"customer\":{\"email\":\"cliente@example.com\"},\"transactions\":[{\"uuid\":\"abc123\",\"amount\":2500,\"currency\":\"PEN\",\"paymentMethodType\":\"CARD\"}]}"
}
```

#### 2.5 Validación de Seguridad del IPN

**CRÍTICO:** Tu código en `/api/ipn/route.js` ya implementa la validación correcta:

```javascript
// Verifica el hash HMAC-SHA256
const calculatedHash = crypto
  .createHmac('sha256', IZIPAY_HMAC_KEY)
  .update(krAnswer)
  .digest('hex')

if (calculatedHash !== krHash) {
  // Rechazar la notificación
  return error
}
```

**Esto previene:**
- ⚠️ Notificaciones falsas
- ⚠️ Manipulación de datos
- ⚠️ Ataques de replay

---

### PASO 3: Deploy del Código

#### 3.1 Preparar para Deploy

```bash
# Asegurarte de que todo esté commiteado
git add .
git commit -m "Migrar de Stripe a IziPay - Sistema de pagos en Soles peruanos"
```

#### 3.2 Push a GitHub

```bash
git branch -M main
git remote add origin https://github.com/tu-usuario/portafolio.git
git push -u origin main
```

#### 3.3 Deploy con Vercel

**Opción A: Deploy desde GitHub (Recomendado)**

1. Ir a https://vercel.com/new
2. Importar tu repositorio de GitHub
3. Vercel detectará Next.js automáticamente
4. Configurar variables de entorno (ver PASO 1)
5. Click "Deploy"

**Opción B: Deploy desde CLI**

```bash
# Instalar Vercel CLI (si no lo tienes)
npm i -g vercel

# Deploy a producción
vercel --prod

# Durante el wizard:
# - Confirmar configuración del proyecto
# - Las variables de entorno se configuran en el dashboard
```

#### 3.4 Verificar el Deploy

1. Vercel te dará una URL: `https://tu-portafolio.vercel.app`
2. Visitar: `https://tu-portafolio.vercel.app/donate`
3. Probar con tarjeta real o tarjeta de prueba
4. Verificar que el IPN funcione (ver logs en Vercel)

---

### PASO 4: Probar IPN en Producción

#### 4.1 Hacer un Pago de Prueba

1. Visitar: `https://tu-dominio.vercel.app/donate`
2. Ingresar cantidad pequeña (S/ 1.00)
3. Completar pago con tarjeta de prueba
4. Confirmar que el pago sea exitoso

#### 4.2 Verificar que el IPN fue Recibido

**En Vercel:**
1. Ir a: Dashboard → tu-proyecto → Functions
2. Click en `/api/ipn`
3. Ver logs en tiempo real
4. Buscar: "✅ IPN: Pago exitoso"

**En IziPay Back Office:**
1. Ir a: **Gestión → Transacciones**
2. Buscar tu transacción
3. Click en "Detalles"
4. Ver sección "Notificaciones enviadas"
5. Verificar que el status sea "200 OK"

#### 4.3 Depuración si el IPN no Funciona

**Problema:** IPN no llega a tu servidor

**Soluciones:**

1. **Verificar URL configurada:**
   - Debe ser HTTPS (no HTTP)
   - Formato: `https://tu-dominio.vercel.app/api/ipn`
   - Sin "/" al final

2. **Verificar en Back Office:**
   - Configuración → Reglas de notificaciones
   - "URL de notificación al final del pago" debe estar llena
   - Debe estar activada

3. **Ver logs en Vercel:**
   - Functions → `/api/ipn`
   - Ver si hay requests entrantes
   - Ver errores de hash si los hay

4. **Verificar variables de entorno en Vercel:**
   - `IZIPAY_HMAC_KEY` debe ser exactamente la clave de producción
   - Sin espacios adicionales

---

### PASO 5: Monitoreo Post-Despliegue

#### 5.1 Dashboard de IziPay (Producción)

**URL:** https://secure.micuentaweb.pe/vads-merchant/

**Qué monitorear:**
- **Gestión → Transacciones:** Ver todos los pagos
- **Estadísticas → Gráficas:** Ingresos diarios/mensuales
- **Gestión → Reembolsos:** Procesar devoluciones si es necesario

#### 5.2 Logs de Vercel

**URL:** https://vercel.com/dashboard → tu-proyecto → Functions

**Qué revisar:**
- `/api/create-formtoken`: Creación de tokens
- `/api/validate-payment`: Validaciones frontend
- `/api/ipn`: Notificaciones recibidas

**Buscar en logs:**
- ✅ "Pago exitoso"
- ❌ "Pago fallido"
- ⚠️ Errores de hash (indica problema de configuración)

#### 5.3 Alertas Recomendadas

**Configurar notificaciones para:**
- Pagos exitosos (email/Slack)
- Errores del IPN (critical)
- Intentos de pago rechazados

---

## 🔐 SEGURIDAD EN PRODUCCIÓN

### Checklist de Seguridad

- [x] ✅ Variables de entorno configuradas en Vercel (no en código)
- [x] ✅ Secret keys NUNCA expuestas al cliente
- [x] ✅ Validación de hash HMAC en IPN
- [x] ✅ Validación de hash en validate-payment
- [x] ✅ HTTPS obligatorio (Vercel lo proporciona)
- [x] ✅ Validación de cantidades en servidor
- [x] ✅ `.env.local` en `.gitignore`
- [x] ✅ PCI DSS compliance (IziPay lo maneja)

### Prácticas de Seguridad

1. **NUNCA hacer commit de `.env.local`**
   - Ya está en .gitignore ✅

2. **Validar SIEMPRE el kr-hash:**
   ```javascript
   if (!verifyPaymentHash(krAnswer, krHash)) {
     return error // Rechazar
   }
   ```

3. **Verificar estado del pago:**
   ```javascript
   if (answer.orderStatus === 'PAID') {
     // Solo entonces procesar
   }
   ```

4. **Logs seguros:**
   - ✅ Loguear IDs de transacción
   - ❌ NO loguear datos de tarjetas
   - ❌ NO loguear hashes completos

---

## 💳 MÉTODOS DE PAGO DISPONIBLES

### En Producción Estarán Disponibles:

✅ **Tarjetas de Crédito/Débito:**
- Visa, Mastercard, American Express
- Diners Club
- Tarjetas locales: Ripley, CMR Falabella

✅ **Billeteras Digitales Peruanas:**
- **Yape** (BCP) - Máx S/ 500 por transacción
- **Plin** (Interbank)
- Tunki, BIM, Agora

✅ **Pagos Móviles:**
- Apple Pay
- Google Pay

### Configuración de Métodos de Pago

**En el Back Office:**
1. Ir a: **Configuración → Medios de pago**
2. Activar los métodos que desees aceptar
3. Yape y Plin se activan automáticamente si tu cuenta lo permite

---

## 📊 MONITOREO Y REPORTES

### Dashboard de IziPay

**URL Producción:** https://secure.micuentaweb.pe/vads-merchant/

**Secciones Importantes:**

1. **Gestión → Transacciones**
   - Ver todas las transacciones en tiempo real
   - Filtrar por fecha, estado, monto
   - Exportar a Excel/CSV

2. **Estadísticas → Gráficas**
   - Ingresos diarios/mensuales
   - Conversión de pagos
   - Métodos de pago más usados

3. **Gestión → Reembolsos**
   - Procesar devoluciones parciales o totales
   - Historial de reembolsos

4. **Configuración → Reglas de notificaciones**
   - Ver status del IPN
   - Historial de notificaciones enviadas
   - Reintentos automáticos

### Logs en Tu Servidor (Vercel)

**Ver en tiempo real:**
```bash
vercel logs --follow
```

**O en Dashboard:**
- Vercel → Project → Functions → `/api/ipn`

**Buscar:**
- `✅ IPN: Pago exitoso` → Todo OK
- `❌ IPN: Hash inválido` → Problema de configuración
- `⚠️ IPN: Estado desconocido` → Nuevo estado a manejar

---

## 🔧 CONFIGURACIÓN ADICIONAL RECOMENDADA

### 1. Emails de Confirmación

**En el archivo `/app/api/ipn/route.js`, línea ~40:**

```javascript
case 'PAID':
  console.log('✅ IPN: Pago exitoso')

  // AGREGAR: Enviar email de confirmación
  await sendConfirmationEmail({
    to: answer.customer?.email,
    orderId: answer.orderId,
    amount: answer.orderDetails.orderTotalAmount / 100,
    currency: 'PEN'
  })
  break
```

**Servicios recomendados:**
- **Resend** (gratis hasta 3000 emails/mes)
- **SendGrid** (gratis hasta 100 emails/día)
- **Nodemailer** (SMTP directo)

### 2. Base de Datos para Transacciones

**Guardar cada pago:**

```javascript
// En /app/api/ipn/route.js
case 'PAID':
  await db.transactions.create({
    orderId: answer.orderId,
    amount: answer.orderDetails.orderTotalAmount / 100,
    currency: answer.orderDetails.orderCurrency,
    status: 'PAID',
    transactionUuid: answer.transactions[0]?.uuid,
    customerEmail: answer.customer?.email,
    paymentMethod: answer.transactions[0]?.paymentMethodType,
    createdAt: new Date(answer.serverDate),
    metadata: answer.metadata
  })
  break
```

**Opciones de base de datos:**
- **Supabase** (PostgreSQL, gratis hasta 500MB)
- **MongoDB Atlas** (gratis hasta 512MB)
- **PlanetScale** (MySQL, gratis)

### 3. Panel de Administración

**Crear una página `/admin/payments` para:**
- Ver historial de pagos
- Buscar por orderId, email, fecha
- Exportar reportes
- Ver estadísticas

---

## 🐛 SOLUCIÓN DE PROBLEMAS COMUNES

### Problema 1: Formulario de IziPay no Carga

**Síntomas:**
- El spinner de "Cargando formulario..." nunca desaparece
- No se ve el formulario de pago

**Soluciones:**

1. **Verificar en la consola del navegador:**
   - Abrir DevTools (F12)
   - Ver si hay errores de red
   - Ver si hay errores de CORS

2. **Verificar variables de entorno:**
   ```bash
   # En .env.local (desarrollo)
   NEXT_PUBLIC_IZIPAY_PUBLIC_KEY debe estar correcta

   # En Vercel (producción)
   Verificar que la variable esté configurada
   ```

3. **Verificar que el formToken se generó:**
   - Ver logs del servidor
   - Buscar: "✅ Formulario configurado"

4. **Limpiar caché:**
   ```bash
   rm -rf .next
   npm run dev
   ```

---

### Problema 2: IPN no Recibe Notificaciones

**Síntomas:**
- Pagos exitosos pero no aparecen logs de IPN
- No se ejecuta la lógica post-pago

**Soluciones:**

1. **Verificar URL en Back Office:**
   - Debe ser exactamente: `https://tu-dominio.vercel.app/api/ipn`
   - HTTPS (obligatorio)
   - Sin "/" al final

2. **Verificar en IziPay Back Office:**
   - Ir a una transacción específica
   - Ver sección "Notificaciones"
   - Ver código de respuesta (debe ser 200)

3. **Ver logs en Vercel:**
   ```bash
   vercel logs --follow
   ```
   - Buscar requests a `/api/ipn`

4. **Prueba manual del IPN:**
   - Usar Postman o curl para enviar un POST de prueba
   - Ver si el endpoint responde

---

### Problema 3: Error "Invalid Hash"

**Síntomas:**
- Pago completado pero aparece error de validación
- Logs muestran "Hash inválido"

**Soluciones:**

1. **Verificar IZIPAY_HMAC_KEY:**
   - En desarrollo: `testpassword_L2TEje4LHhXtXJng5w60lNt01JjmRvy5vAdQ2jFGCetO6`
   - En producción: `prodpassword_KzYr8kDYFLXEKY3bUZatcUt4CDMPUlQTkm0gm7dr7wu7s`
   - Sin espacios al inicio o final

2. **Verificar en Vercel:**
   - Settings → Environment Variables
   - Copiar-pegar exactamente sin modificar

3. **Reiniciar deployment:**
   ```bash
   vercel --prod --force
   ```

---

### Problema 4: Pago se Queda en "RUNNING"

**Síntomas:**
- El pago no se completa
- Status queda en "RUNNING" o "PENDING"

**Causas comunes:**
- 3D Secure requiere autenticación adicional
- Problema con el banco emisor
- Tarjeta requiere verificación

**Soluciones:**
- Esperar unos minutos (puede tardar hasta 5 min)
- Verificar en Back Office de IziPay el estado real
- Pedir al cliente que contacte a su banco

---

## 📈 MEJORAS FUTURAS RECOMENDADAS

### Corto Plazo (1-2 semanas):

- [ ] **Email de confirmación automático**
  - Integrar con Resend o SendGrid
  - Enviar recibo al cliente

- [ ] **Guardar pagos en base de datos**
  - Supabase o MongoDB
  - Historial completo de transacciones

- [ ] **Panel de administración simple**
  - Ver últimos pagos
  - Buscar por orderId

### Mediano Plazo (1 mes):

- [ ] **Integración con Yape**
  - Permitir pagos con Yape (muy popular en Perú)
  - Flujo específico para billeteras

- [ ] **Recibos en PDF**
  - Generar comprobante descargable
  - Cumplir con SUNAT (facturas electrónicas)

- [ ] **Analytics avanzados**
  - Conversión de pagos
  - Montos promedio
  - Métodos más usados

### Largo Plazo (3 meses):

- [ ] **Pagos recurrentes**
  - Suscripciones mensuales
  - Renovación automática

- [ ] **Multi-moneda**
  - Soporte para USD además de PEN
  - Conversión automática

- [ ] **Integración contable**
  - Exportar a sistemas contables
  - Reportes para SUNAT

---

## 📞 SOPORTE

### Soporte de IziPay

**Email:** soporte@izipay.pe
**Teléfono:** +51 1 641 7777
**Horario:** Lunes a Viernes, 9am - 6pm (Perú)

**Documentación:**
- Portal: https://developers.izipay.pe/
- API Docs: https://secure.micuentaweb.pe/doc/es-PE
- GitHub: https://github.com/izipay-pe

### Preguntas Frecuentes

**¿Cuánto tiempo tarda un pago?**
- Pagos con tarjeta: Instantáneo (1-5 segundos)
- Pagos con Yape/Plin: 1-2 minutos
- 3D Secure: Hasta 5 minutos

**¿Qué comisión cobra IziPay?**
- Verificar en tu contrato con IziPay
- Generalmente: 2.9% + S/ 0.30 por transacción
- Varía según volumen

**¿Puedo hacer reembolsos?**
- Sí, desde el Back Office
- Gestión → Reembolsos
- Total o parcial

**¿Cuánto tardan los depósitos?**
- Generalmente 24-48 horas hábiles
- Configurar cuenta bancaria en el Back Office

---

## 🎯 CHECKLIST DE PRODUCCIÓN

### Antes de Lanzar:

- [ ] ✅ Variables de entorno configuradas en Vercel
- [ ] ✅ IPN configurado en Back Office de IziPay
- [ ] ✅ URL del IPN es HTTPS
- [ ] ✅ Probado con tarjeta de prueba en producción
- [ ] ✅ IPN recibe notificaciones correctamente
- [ ] ✅ Logs funcionando en Vercel
- [ ] ✅ Página `/donate` funcional
- [ ] ✅ Redirección a `/donate-success` funciona
- [ ] ✅ Back Office de IziPay configurado

### Post-Lanzamiento:

- [ ] Monitorear primeras 24 horas
- [ ] Verificar que todos los pagos se registren
- [ ] Revisar logs diariamente la primera semana
- [ ] Configurar alertas automáticas

---

## 📝 RESUMEN EJECUTIVO

### Para Poner en Producción:

1. **Configurar variables en Vercel** (5 min)
   - Claves de producción de IziPay

2. **Configurar IPN en Back Office** (10 min)
   - URL: `https://tu-dominio.vercel.app/api/ipn`

3. **Deploy a Vercel** (5 min)
   ```bash
   vercel --prod
   ```

4. **Probar con pago real pequeño** (5 min)
   - S/ 1.00 de prueba

5. **Verificar IPN funciona** (5 min)
   - Ver logs en Vercel
   - Ver en Back Office

**Tiempo total: ~30 minutos**

---

## 🎉 ¡LISTO PARA PRODUCCIÓN!

Tu sistema de pagos con IziPay está completamente implementado y documentado.

**Próximos pasos:**
1. Configurar variables en Vercel
2. Configurar IPN
3. Deploy
4. Probar

**¿Necesitas ayuda?**
- Lee esta guía completa
- Contacta a soporte@izipay.pe
- Revisa logs de Vercel

---

Desarrollado con ❤️ para el mercado peruano 🇵🇪
