import { NextResponse } from 'next/server'
import { parsePaymentResponse } from '@/lib/izipay'

/**
 * IPN (Instant Payment Notification) de IziPay
 * Este endpoint recibe notificaciones cuando un pago es completado
 */
export async function POST(request) {
  try {
    const body = await request.json()
    const krAnswer = body['kr-answer']
    const krHash = body['kr-hash']
    const krHashAlgorithm = body['kr-hash-algorithm']

    console.log('📨 IPN recibido de IziPay')
    console.log('   Hash Algorithm:', krHashAlgorithm)

    if (!krAnswer || !krHash) {
      console.error('❌ IPN: Datos incompletos')
      return NextResponse.json(
        { error: 'Datos incompletos' },
        { status: 400 }
      )
    }

    // Validar hash y parsear respuesta
    let answer
    try {
      answer = parsePaymentResponse(krAnswer, krHash)
    } catch (error) {
      console.error('❌ IPN: Hash inválido', error.message)
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      )
    }

    // Procesar según el estado del pago
    switch (answer.orderStatus) {
      case 'PAID':
        console.log('✅ IPN: Pago exitoso')
        console.log('   Order ID:', answer.orderId)
        console.log('   Amount:', answer.orderDetails.orderTotalAmount / 100, 'PEN')
        console.log('   Transaction UUID:', answer.transactions?.[0]?.uuid)
        console.log('   Customer Email:', answer.customer?.email)

        // AQUÍ PUEDES:
        // 1. Guardar en base de datos
        // 2. Enviar email de confirmación al cliente
        // 3. Actualizar estado del pedido
        // 4. Enviar notificación interna
        // 5. Generar factura

        // Ejemplo de estructura para guardar en BD:
        const paymentData = {
          orderId: answer.orderId,
          amount: answer.orderDetails.orderTotalAmount / 100,
          currency: answer.orderDetails.orderCurrency,
          status: answer.orderStatus,
          transactionUuid: answer.transactions?.[0]?.uuid,
          customerEmail: answer.customer?.email,
          paymentMethod: answer.transactions?.[0]?.paymentMethodType,
          createdAt: answer.serverDate,
          metadata: answer.metadata
        }

        console.log('💾 Datos para guardar:', paymentData)
        break

      case 'UNPAID':
        console.log('❌ IPN: Pago fallido')
        console.log('   Order ID:', answer.orderId)
        console.log('   Error:', answer.detailedErrorMessage)
        break

      case 'RUNNING':
        console.log('⏳ IPN: Pago en proceso')
        console.log('   Order ID:', answer.orderId)
        break

      case 'ABANDONED':
        console.log('🚫 IPN: Pago abandonado')
        console.log('   Order ID:', answer.orderId)
        break

      default:
        console.log('⚠️ IPN: Estado desconocido:', answer.orderStatus)
        console.log('   Order ID:', answer.orderId)
    }

    // Siempre responder OK a IziPay para confirmar recepción
    return NextResponse.json({ status: 'OK' }, { status: 200 })
  } catch (error) {
    console.error('❌ Error procesando IPN:', error)

    // Importante: Responder OK incluso si hay error para no reintentar
    return NextResponse.json({ status: 'ERROR' }, { status: 200 })
  }
}
