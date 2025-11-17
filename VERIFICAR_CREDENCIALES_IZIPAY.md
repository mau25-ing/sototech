# 🔑 GUÍA: Verificar y Obtener Credenciales Correctas de IziPay

## ⚠️ PROBLEMA ACTUAL

Error: `INT_905 - invalid login or private key`

**Esto significa:** Las credenciales que estamos usando están siendo rechazadas por IziPay.

---

## 📋 PASO A PASO: Verificar Credenciales en el Back Office

### 1. Acceder al Panel de IziPay

**Para TESTING (recomendado empezar aquí):**
- URL: https://secure.micuentaweb.pe/vads-merchant/
- O: https://sandbox-panel.izipay.pe/

**Datos de login:**
- Usuario: `92082996`
- Contraseña: **La contraseña que recibiste por email al crear la cuenta**
  - NO uses `testpassword_...` para entrar al panel
  - Usa tu contraseña personal de acceso al panel

---

### 2. Navegar a la Sección de Claves

Una vez dentro del Back Office:

**Ruta:**
```
Menú lateral → Configuración → Tiendas → Pestaña "Claves"
```

O en inglés:
```
Settings → Shops → Tab "Keys"
```

---

### 3. Identificar la Sección Correcta

**IMPORTANTE:** Hay DOS secciones de claves diferentes. Debes usar la correcta:

#### ❌ NO USAR: "Certificados / Claves Estándar" (para Formulario V1/V2)
```
Identificador de la tienda: 92082996
Certificado de test: AH436xH0oWweWWHL
Certificado de producción: g4f6jLPaLQRk5ozB
```
**NO usar estas para la API REST V4.**

#### ✅ SÍ USAR: "Claves de la API REST" (para REST V4)
```
Usuario: 92082996

Contraseña de test: testpassword_XXXXXX...
Contraseña de producción: prodpassword_XXXXXX...

Clave pública de test: 92082996:testpublickey_XXXXXX...
Clave pública de producción: 92082996:publickey_XXXXXX...

HMAC-SHA-256 de test: testpassword_XXXXXX... (igual que contraseña)
HMAC-SHA-256 de producción: prodpassword_XXXXXX... (igual que contraseña)
```

---

### 4. Copiar las Credenciales EXACTAS

**COPIAR DIRECTAMENTE desde el panel (copy-paste) las siguientes:**

#### Para MODO TEST (empezar con esto):

1. **Usuario:** _________________
   - Debería ser: `92082996`

2. **Contraseña de test:** _________________
   - Debería empezar con: `testpassword_`
   - Longitud aproximada: 60-70 caracteres

3. **Clave pública de test:** _________________
   - Debería empezar con: `92082996:testpublickey_`

4. **HMAC-SHA-256 de test:** _________________
   - Debería ser IDÉNTICA a "Contraseña de test"

---

### 5. Verificar Estado de Activación

**Buscar indicadores:**

- [ ] ¿Hay un toggle de "Activo/Inactivo" junto a las claves?
  - Si está "Inactivo", activarlo

- [ ] ¿Hay mensajes de "Pendiente de activación"?
  - Contactar a soporte

- [ ] ¿Hay sección de "Restricciones"?
  - Verificar whitelist de IPs
  - Verificar whitelist de dominios
  - Para testing local, estas deberían estar desactivadas

---

### 6. Verificar Configuraciones Adicionales

**En el Back Office, revisar:**

1. **Estado de la Cuenta:**
   - Dashboard → Verificar que no haya mensajes de "Cuenta pendiente"
   - Verificar que el perfil esté completo

2. **Medios de Pago Habilitados:**
   - Configuración → Medios de pago
   - Verificar que al menos "Tarjeta de crédito" esté activa

3. **Modo de la Cuenta:**
   - Verificar que puedas cambiar entre TEST y PRODUCCIÓN
   - Si solo ves PRODUCCIÓN, tu cuenta TEST podría no estar activa

---

### 7. Compartir las Credenciales Verificadas

**Una vez que tengas las credenciales del Back Office:**

Envíamelas en este formato:

```
✅ CREDENCIALES VERIFICADAS DESDE EL BACK OFFICE:

Usuario: [COPIAR AQUÍ]
Contraseña de test: [COPIAR AQUÍ]
Clave pública de test: [COPIAR AQUÍ]
HMAC-SHA-256 de test: [COPIAR AQUÍ]

Estado: ¿Activo o Inactivo?
Restricciones de IP: ¿Sí o No?
```

Y yo las actualizaré en el `.env.local` correctamente.

---

## 🆘 SI NO PUEDES ACCEDER AL BACK OFFICE

### Opción 1: Recuperar Contraseña

1. Ir a: https://secure.micuentaweb.pe/vads-merchant/
2. Click en "¿Olvidó su contraseña?"
3. Ingresar email asociado a la cuenta
4. Seguir instrucciones

### Opción 2: Contactar Soporte

**Email:** soporte@izipay.pe
**Teléfono:** +51 1 641 7777
**Horario:** Lunes a Viernes, 9am - 6pm

**Mensaje sugerido:**
```
Asunto: No puedo acceder a credenciales - Shop ID 92082996

Hola,

Necesito verificar las credenciales de mi cuenta para integrar la API REST V4.

- Shop ID: 92082996
- Problema: Recibo error INT_905 al usar CreatePayment
- Necesito: Confirmar credenciales de TEST están activas

¿Pueden ayudarme a verificar el estado de mi cuenta?

Gracias,
```

---

## ✅ CHECKLIST ANTES DE CONTINUAR

Marca lo que has verificado:

- [ ] Puedo acceder al Back Office de IziPay
- [ ] Veo la sección "Claves de la API REST"
- [ ] Las claves están marcadas como "Activas"
- [ ] No hay restricciones de IP/dominio
- [ ] Copié las credenciales EXACTAMENTE como aparecen
- [ ] Las credenciales NO tienen espacios al inicio/final

---

## 🎯 SIGUIENTE PASO

**Una vez que verifiques las credenciales en el Back Office:**

Compártelas conmigo y yo:
1. Actualizaré `.env.local` con las credenciales correctas
2. Reiniciaré el servidor
3. Probaremos el flujo completo
4. Verificaremos que funcione correctamente

---

**¿Puedes acceder al Back Office ahora y verificar las credenciales?**

Si tienes problemas para acceder, avísame y te ayudo a contactar al soporte de IziPay.