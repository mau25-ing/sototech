import { NextResponse } from 'next/server'
import { parsePaymentResponse } from '@/lib/izipay'

export async function POST(request) {
  try {
    const body = await request.json()
    const krAnswer = body['kr-answer']
    const krHash = body['kr-hash']

    if (!krAnswer || !krHash) {
      return NextResponse.json(
        { error: 'Datos de pago incompletos' },
        { status: 400 }
      )
    }

    // Validar hash y parsear respuesta
    const answer = parsePaymentResponse(krAnswer, krHash)

    // Verificar estado del pago
    if (answer.orderStatus === 'PAID') {
      console.log('✅ Payment validated successfully:', answer.orderId)
      console.log('   Amount:', answer.orderDetails.orderTotalAmount / 100, 'PEN')

      // Aquí puedes:
      // - Guardar en base de datos
      // - Enviar email de confirmación
      // - Actualizar estado del pedido

      return NextResponse.json({
        success: true,
        orderStatus: 'PAID',
        orderId: answer.orderId,
        amount: answer.orderDetails.orderTotalAmount / 100,
        transactionId: answer.transactions?.[0]?.uuid
      })
    } else if (answer.orderStatus === 'UNPAID') {
      console.log('❌ Payment failed:', answer.orderId)
      return NextResponse.json(
        { error: 'El pago no pudo ser procesado' },
        { status: 400 }
      )
    } else {
      console.log('⚠️ Payment pending:', answer.orderId, 'Status:', answer.orderStatus)
      return NextResponse.json(
        { error: 'El pago está pendiente de confirmación' },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error('Payment validation error:', error)
    return NextResponse.json(
      { error: 'Error al validar el pago' },
      { status: 500 }
    )
  }
}
