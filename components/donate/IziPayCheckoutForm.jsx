'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import KRGlue from '@lyracom/embedded-form-glue'

export default function IziPayCheckoutForm({ amount, formToken, publicKey }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isFormReady, setIsFormReady] = useState(false)

  useEffect(() => {
    if (!formToken || !publicKey) return

    const loadPaymentForm = async () => {
      try {
        console.log('🔄 Cargando formulario de IziPay...')

        // Cargar librería de IziPay
        const { KR } = await KRGlue.loadLibrary(
          'https://static.micuentaweb.pe',
          publicKey
        )

        console.log('✅ Librería cargada')

        // Configurar formulario
        await KR.setFormConfig({
          formToken: formToken,
          'kr-language': 'es-ES',
          'kr-placeholder-pan': '0000 0000 0000 0000',
          'kr-placeholder-expiry': 'MM / AA',
          'kr-placeholder-security-code': 'CVV'
        })

        console.log('✅ Formulario configurado')

        // Adjuntar al DOM
        await KR.attachForm('#izipay-form-container')

        // Mostrar formulario
        await KR.showForm(null)

        setIsFormReady(true)
        console.log('✅ Formulario listo')

        // Evento: formulario listo
        KR.onFormReady(() => {
          console.log('✅ IziPay form ready')
          setIsFormReady(true)
        })

        // Evento: error en el formulario
        KR.onError((error) => {
          console.error('❌ IziPay error:', error)
          setErrorMessage('Error en el formulario de pago. Por favor recarga la página.')
        })

        // Interceptar el pago antes de enviarlo
        KR.onSubmit(async (paymentData) => {
          console.log('🔄 Procesando pago...')
          setIsProcessing(true)
          setErrorMessage('')

          try {
            // Validar el pago en nuestro servidor
            const response = await fetch('/api/validate-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                'kr-answer': paymentData.rawClientAnswer,
                'kr-hash': paymentData.hash
              })
            })

            const result = await response.json()

            if (response.ok && result.orderStatus === 'PAID') {
              console.log('✅ Pago exitoso, redirigiendo...')
              // Redirigir a página de éxito
              window.location.href = `/donate-success?payment_id=${result.orderId}&amount=${result.amount}&transaction=${result.transactionId || ''}`
            } else {
              console.error('❌ Pago rechazado:', result.error)
              setErrorMessage(result.error || 'El pago no pudo ser procesado')
              setIsProcessing(false)
            }
          } catch (error) {
            console.error('❌ Error validating payment:', error)
            setErrorMessage('Error al procesar el pago. Por favor intenta nuevamente.')
            setIsProcessing(false)
          }

          // Prevenir POST automático a IziPay
          return false
        })
      } catch (error) {
        console.error('❌ Error loading IziPay form:', error)
        setErrorMessage('Error al cargar el formulario de pago. Por favor recarga la página.')
      }
    }

    loadPaymentForm()
  }, [formToken, publicKey])

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Estilos de IziPay */}
      <link
        rel="stylesheet"
        href="https://static.micuentaweb.pe/static/js/krypton-client/V4.0/ext/classic-reset.css"
      />

      {/* Formulario de IziPay */}
      <div className="p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
        <div id="izipay-form-container">
          <div className="kr-embedded" />
        </div>

        {/* Loading state */}
        {!isFormReady && !errorMessage && (
          <div className="text-center py-12">
            <div className="inline-block">
              <svg
                className="animate-spin h-10 w-10 text-primary mx-auto"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
            </div>
            <p className="text-gray-400 mt-4 text-sm">Cargando formulario de pago seguro...</p>
          </div>
        )}
      </div>

      {/* Mensaje de error */}
      {errorMessage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-300 text-sm"
        >
          <p className="font-semibold mb-1">Error</p>
          <p>{errorMessage}</p>
        </motion.div>
      )}

      {/* Estado de procesamiento */}
      {isProcessing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 bg-blue-500/10 border border-blue-500/50 rounded-lg text-blue-300 text-sm"
        >
          <div className="flex items-center justify-center gap-3">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span className="font-medium">Procesando pago...</span>
          </div>
          <p className="text-center text-xs mt-2 text-blue-200">
            Por favor no cierres esta ventana
          </p>
        </motion.div>
      )}

      {/* Footer informativo */}
      <div className="text-center space-y-2">
        <p className="text-sm text-gray-400">
          🔒 Pago seguro procesado por IziPay
        </p>
        <p className="text-xs text-gray-500">
          Tus datos están protegidos con encriptación de nivel bancario
        </p>
      </div>
    </motion.div>
  )
}
