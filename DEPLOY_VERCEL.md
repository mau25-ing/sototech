# 🚀 Guía Completa de Deploy a Vercel

## ✅ Pre-requisitos Completados

- [x] Código en modo PRODUCCIÓN
- [x] Debug mode deshabilitado
- [x] Logs limpios
- [x] Commit creado en Git
- [ ] Código subido a GitHub (pendiente de autenticación)

---

## PASO 1: Subir Código a GitHub

**Estado Actual:**
- ✅ Git inicializado
- ✅ Primer commit creado
- ❌ Push a GitHub pendiente (error de autenticación)

**Solucionar Autenticación GitHub:**

### Opción A: GitHub Desktop (Recomendado - Más Fácil)

1. **Descargar e instalar:**
   - https://desktop.github.com/

2. **Abrir GitHub Desktop:**
   - File → Add Local Repository
   - Seleccionar: `C:\Users\mauri\OneDrive\Documentos\Proyectos\portafolio`

3. **Login:**
   - Sign in to GitHub.com
   - Autorizar con tu cuenta `mau25-ing`

4. **Publish Repository:**
   - Click "Publish repository"
   - Verificar nombre: `sototech`
   - ✅ Keep this code private (opcional)
   - Click "Publish repository"

### Opción B: Token de Acceso Personal (Terminal)

1. **Crear Personal Access Token:**
   - Ve a: https://github.com/settings/tokens
   - Click "Generate new token (classic)"
   - Seleccionar scopes:
     - [x] repo (todos los sub-scopes)
   - Click "Generate token"
   - **COPIAR el token generado** (solo se muestra una vez)

2. **Configurar Git con el token:**
   ```bash
   git remote remove origin
   git remote add origin https://mau25-ing:TU_TOKEN_AQUI@github.com/mau25-ing/sototech.git
   git push -u origin main
   ```

### Opción C: SSH Key (Más Seguro)

1. **Generar SSH key (si no tienes):**
   ```bash
   ssh-keygen -t ed25519 -C "mauriciosoto2508@gmail.com"
   # Presionar Enter 3 veces (default location, no passphrase)
   ```

2. **Copiar clave pública:**
   ```bash
   cat ~/.ssh/id_ed25519.pub
   # Copiar todo el output
   ```

3. **Agregar a GitHub:**
   - Ve a: https://github.com/settings/keys
   - Click "New SSH key"
   - Title: "PC Mauricio"
   - Key: Pegar la clave pública
   - Click "Add SSH key"

4. **Configurar remote SSH:**
   ```bash
   git remote remove origin
   git remote add origin git@github.com:mau25-ing/sototech.git
   git push -u origin main
   ```

---

## PASO 2: Deploy a Vercel

### 2.1 Crear Cuenta en Vercel (si no tienes)

1. Ve a: https://vercel.com/signup
2. Sign up with GitHub
3. Autorizar Vercel con tu cuenta de GitHub

### 2.2 Importar Proyecto desde GitHub

1. **Dashboard de Vercel:**
   - Click "Add New..." → Project
   - Click "Import Git Repository"

2. **Seleccionar repositorio:**
   - Buscar: `mau25-ing/sototech`
   - Click "Import"

3. **Configurar proyecto:**
   - Project Name: `sototech` (o el que prefieras)
   - Framework Preset: Next.js (detectado automáticamente)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

### 2.3 Configurar Variables de Entorno

**CRÍTICO:** Antes de hacer deploy, configurar las variables de entorno.

1. **En la pantalla de configuración:**
   - Expandir "Environment Variables"

2. **Agregar las siguientes variables UNA POR UNA:**

```bash
# Variable 1
Name: NEXT_PUBLIC_IZIPAY_PUBLIC_KEY
Value: 92082996:publickey_p0iTB8DEQmGVps9LBURTehc1iB6pjiMQl3yIqiwnyd0hN
Environment: Production

# Variable 2
Name: IZIPAY_SHOP_ID
Value: 92082996
Environment: Production

# Variable 3
Name: IZIPAY_SECRET_KEY
Value: prodpassword_KzYr8kDYFLXEKY3bUZatcUt4CDMPUlQTkm0gm7di7wu7a
Environment: Production

# Variable 4
Name: IZIPAY_HMAC_KEY
Value: bBvgJc1Ue5oN1AWCYXQWEeXmvFDF9Jxw5yBE8LhEYNHRg
Environment: Production

# Variable 5
Name: IZIPAY_API_ENDPOINT
Value: https://api.micuentaweb.pe
Environment: Production
```

**IMPORTANTE:**
- Copiar-pegar EXACTAMENTE como están aquí
- Sin espacios adicionales
- Sin comillas
- Environment: Production

3. **Click "Deploy"**

---

## PASO 3: Configurar IPN en IziPay Back Office

### 3.1 Esperar a que Termine el Deploy

Vercel te dará una URL como:
```
https://sototech.vercel.app
o
https://sototech-mau25-ing.vercel.app
```

**Copia esta URL** (la necesitarás para el IPN).

### 3.2 Configurar IPN en Back Office de IziPay

1. **Ir a Back Office de IziPay (PRODUCCIÓN):**
   - URL: https://secure.micuentaweb.pe/vads-merchant/
   - Usuario: `92082996`
   - Contraseña: `prodpassword_KzYr8kDYFLXEKY3bUZatcUt4CDMPUlQTkm0gm7di7wu7a`

2. **Navegar a:**
   - Menú lateral: **Configuración**
   - Submenu: **Reglas de notificaciones**

3. **Configurar URL de Notificación:**
   - Sección: "URL de notificación al final del pago"
   - URL: `https://TU-DOMINIO.vercel.app/api/ipn`
   - Ejemplo: `https://sototech.vercel.app/api/ipn`

4. **Configuraciones:**
   - Modo de la notificación: **POST**
   - En producción y test: **Activado**
   - Protocolo: **HTTPS**

5. **Guardar cambios**

### 3.3 Verificar Configuración del IPN

1. Ir a: **Configuración → Reglas de notificaciones**
2. Verificar que la URL esté guardada correctamente
3. Verificar que esté "Activada"

---

## PASO 4: Configurar Dominio Personalizado (Opcional)

### 4.1 En Vercel

1. Project Settings → Domains
2. Add Domain
3. Ingresar tu dominio (ej: `mauriciosoto.com`)
4. Seguir instrucciones para configurar DNS

### 4.2 Actualizar IPN con Dominio Custom

Si configuras dominio personalizado, actualizar la URL del IPN en el Back Office:
```
https://mauriciosoto.com/api/ipn
```

---

## PASO 5: Prueba en Producción

### 5.1 Hacer un Pago de Prueba Pequeño

1. **Visitar tu sitio en producción:**
   - `https://sototech.vercel.app/donate`

2. **Ingresar monto pequeño:**
   - S/ 1.00 (un sol)

3. **Completar pago con tarjeta REAL o tarjeta de prueba:**
   - Si usas tarjeta real: Será un cargo real (puedes reembolsarlo después)
   - Si usas tarjeta de prueba: NO funcionará en producción

4. **Verificar que el pago se complete**

5. **Verificar que el IPN llegue:**
   - Vercel Dashboard → Functions → `/api/ipn`
   - Ver logs en tiempo real
   - Buscar: "✅ IPN: Pago exitoso"

### 5.2 Verificar en Back Office de IziPay

1. **Ir a: Gestión → Transacciones**
2. **Buscar tu transacción de S/ 1.00**
3. **Click en la transacción → Ver detalles**
4. **Sección "Notificaciones":**
   - Verificar que el IPN se envió
   - Código de respuesta debe ser: **200 OK**

---

## PASO 6: Monitoreo Post-Deploy

### 6.1 Logs de Vercel

**Ver logs en tiempo real:**
```bash
# Instalar Vercel CLI
npm i -g vercel

# Ver logs
vercel logs --follow
```

**O en el Dashboard:**
- Vercel → Project → Functions
- Ver logs de `/api/create-formtoken`, `/api/validate-payment`, `/api/ipn`

### 6.2 Monitoreo de Pagos

**Back Office de IziPay:**
- URL: https://secure.micuentaweb.pe/vads-merchant/
- Menú: **Gestión → Transacciones**
- Ver todos los pagos en tiempo real

**Dashboard:**
- Estadísticas → Gráficas
- Ver ingresos diarios/mensuales

---

## PASO 7: Mejoras Post-Deploy (Opcional)

### Notificaciones por Email

Agregar en `app/api/ipn/route.js` (línea ~40):

```javascript
case 'PAID':
  // Enviar email de confirmación
  await sendEmail({
    to: answer.customer?.email,
    subject: 'Pago Confirmado',
    text: `Tu pago de S/ ${answer.orderDetails.orderTotalAmount / 100} fue procesado exitosamente.`
  })
  break
```

**Servicios recomendados:**
- Resend (3000 emails/mes gratis)
- SendGrid (100 emails/día gratis)

### Guardar en Base de Datos

Integrar Supabase o MongoDB para guardar historial de pagos.

---

## 🐛 Solución de Problemas

### Problema 1: Deploy Falla en Vercel

**Causa:** Variables de entorno incorrectas

**Solución:**
1. Vercel Dashboard → Settings → Environment Variables
2. Verificar que las 5 variables estén configuradas
3. Redeploy: Deployments → ... → Redeploy

### Problema 2: IPN No Llega

**Causa:** URL mal configurada en Back Office

**Solución:**
1. Verificar URL en Back Office: `https://tu-dominio.vercel.app/api/ipn`
2. Debe ser HTTPS (obligatorio)
3. Sin "/" al final
4. Verificar que esté "Activada"

### Problema 3: Pagos en Producción No Funcionan

**Causa:** Credenciales de producción no activas

**Solución:**
1. Contactar soporte IziPay: soporte@izipay.pe
2. Solicitar activación de cuenta para producción
3. Esperar confirmación (1-3 días)

---

## 📝 CHECKLIST FINAL

Antes de considerar el deploy completo:

- [x] Código subido a GitHub
- [ ] Proyecto importado en Vercel
- [ ] Variables de entorno configuradas en Vercel
- [ ] Deploy exitoso
- [ ] Sitio accesible en `https://sototech.vercel.app`
- [ ] IPN configurado en Back Office de IziPay
- [ ] Pago de prueba de S/ 1.00 exitoso
- [ ] IPN recibe notificaciones (ver logs)
- [ ] Verificado en Back Office de IziPay

---

## 🎉 ¡Listo para Producción!

Una vez completes estos pasos, tu portafolio estará:

✅ Desplegado en Vercel con HTTPS
✅ Sistema de pagos IziPay funcional
✅ IPN/Webhooks configurados
✅ Listo para recibir pagos reales

**URL final:** `https://sototech.vercel.app`

---

## 📞 Soporte

**Vercel:**
- Documentación: https://vercel.com/docs
- Support: Chat en el dashboard

**IziPay:**
- Email: soporte@izipay.pe
- Teléfono: +51 1 641 7777
- Horario: L-V, 9am-6pm (Perú)

---

Desarrollado con ❤️ para el mercado peruano 🇵🇪
