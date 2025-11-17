import { NextResponse } from 'next/server'
import { createFormToken } from '@/lib/izipay'

export async function POST(request) {
  try {
    const { amount, email } = await request.json()

    // Validar cantidad (mínimo S/ 1, máximo S/ 999,999)
    if (!amount || amount < 1 || amount > 999999) {
      return NextResponse.json(
        { error: 'Cantidad inválida. Debe ser entre S/ 1 y S/ 999,999' },
        { status: 400 }
      )
    }

    // Generar ID único de orden
    const orderId = `ORDER-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Crear formToken en IziPay
    const result = await createFormToken(amount, orderId, email)

    return NextResponse.json({
      formToken: result.formToken,
      publicKey: result.publicKey,
      orderId: orderId
    })
  } catch (error) {
    console.error('Error creating formToken:', error)
    return NextResponse.json(
      { error: 'Error al crear el pago. Por favor intenta nuevamente.' },
      { status: 500 }
    )
  }
}
