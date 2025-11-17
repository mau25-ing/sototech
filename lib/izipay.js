import crypto from 'crypto'

/**
 * Crear un formToken en IziPay
 * @param {number} amount - Cantidad en soles (PEN)
 * @param {string} orderId - ID único de la orden
 * @param {string} customerEmail - Email del cliente
 * @returns {Promise<{formToken: string, publicKey: string}>}
 */
export const createFormToken = async (amount, orderId, customerEmail) => {
  const shopId = process.env.IZIPAY_SHOP_ID
  const secretKey = process.env.IZIPAY_SECRET_KEY
  const apiEndpoint = process.env.IZIPAY_API_ENDPOINT
  const publicKey = process.env.NEXT_PUBLIC_IZIPAY_PUBLIC_KEY

  if (!shopId || !secretKey || !apiEndpoint) {
    throw new Error('Variables de entorno de IziPay no configuradas correctamente')
  }

  // Autenticación Basic Auth
  const auth = Buffer.from(`${shopId}:${secretKey}`).toString('base64')

  // Convertir a centavos
  const amountInCents = Math.round(amount * 100)

  const requestBody = {
    amount: amountInCents,
    currency: 'PEN',
    orderId: orderId,
    customer: {
      email: customerEmail || 'guest@example.com'
    },
    metadata: {
      type: 'payment',
      timestamp: new Date().toISOString()
    }
  }

  try {
    const response = await fetch(`${apiEndpoint}/api-payment/V4/Charge/CreatePayment`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    })

    const data = await response.json()

    if (data.status === 'SUCCESS') {
      return {
        formToken: data.answer.formToken,
        publicKey: publicKey
      }
    } else {
      console.error('IziPay error:', data.answer?.errorMessage || data.message)
      throw new Error(data.answer?.errorMessage || data.message || 'Error al crear el pago')
    }
  } catch (error) {
    console.error('Error creating form token:', error.message)
    throw error
  }
}

/**
 * Verificar el hash HMAC de una respuesta de IziPay
 * @param {string} krAnswer - Respuesta JSON de IziPay
 * @param {string} krHash - Hash recibido
 * @returns {boolean} - true si el hash es válido
 */
export const verifyPaymentHash = (krAnswer, krHash) => {
  const hmacKey = process.env.IZIPAY_HMAC_KEY

  const calculatedHash = crypto
    .createHmac('sha256', hmacKey)
    .update(krAnswer)
    .digest('hex')

  return calculatedHash === krHash
}

/**
 * Parsear y validar una respuesta de pago de IziPay
 * @param {string} krAnswer - Respuesta JSON de IziPay
 * @param {string} krHash - Hash recibido
 * @returns {Object} - Datos del pago parseados
 */
export const parsePaymentResponse = (krAnswer, krHash) => {
  if (!verifyPaymentHash(krAnswer, krHash)) {
    throw new Error('Invalid payment hash')
  }

  return JSON.parse(krAnswer)
}
